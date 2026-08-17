import { anthropic } from "@ai-sdk/anthropic";
import {
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  streamText,
  type UIMessage,
} from "ai";
import { ANSWER_PROMPT, DASHBOARD_PROMPT } from "@/genui/prompt";
import { pace, scriptedAnswer, scriptedDashboardPatch } from "@/genui/scripted";

/**
 * One route, two grammars.
 *
 * The only difference between generating a screen and rearranging a dashboard
 * is which library the system prompt was generated from. That is the argument
 * this section is making, and it is worth noticing that it shows up here as an
 * if statement over a constant rather than as two different pieces of
 * software.
 */

export const maxDuration = 60;

/**
 * Thinking stays on at low effort rather than off.
 *
 * Off is the obvious choice for a latency sensitive stage demo and it is the
 * wrong one: with thinking disabled the model occasionally leaks a <thinking>
 * tag into its output, and here the output is a program that gets parsed.
 * Low effort costs a few hundred milliseconds and removes the failure mode.
 */
const MODEL = process.env.GENUI_MODEL ?? "claude-opus-5";

type Body = { messages?: UIMessage[]; mode?: "answer" | "dashboard" };

/** Last thing the person typed. The scripted path matches against this. */
function lastUserText(messages: UIMessage[]): string {
  const last = [...messages].reverse().find((m) => m.role === "user");
  return (
    last?.parts
      ?.filter((part) => part.type === "text")
      .map((part) => part.text)
      .join(" ") ?? ""
  );
}

function scriptedResponse(prompt: string, mode: "answer" | "dashboard") {
  const text =
    mode === "dashboard"
      ? scriptedDashboardPatch(prompt)
      : scriptedAnswer(prompt);

  const stream = createUIMessageStream({
    execute: async ({ writer }) => {
      const id = "scripted";
      writer.write({ id, type: "text-start" });
      for await (const chunk of pace(text)) {
        writer.write({ delta: chunk, id, type: "text-delta" });
      }
      writer.write({ id, type: "text-end" });
    },
  });

  return createUIMessageStreamResponse({
    // Read by the client to show the "scripted" marker in the thread. The
    // demo says out loud when it is not talking to a model.
    headers: { "x-genui-source": "scripted" },
    stream,
  });
}

export async function POST(request: Request) {
  const url = new URL(request.url);
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return Response.json({ error: "Malformed body" }, { status: 400 });
  }

  const messages = body.messages ?? [];
  const mode = body.mode === "dashboard" ? "dashboard" : "answer";

  const forced = url.searchParams.get("mode") === "script";
  if (forced || !process.env.ANTHROPIC_API_KEY) {
    return scriptedResponse(lastUserText(messages), mode);
  }

  const result = streamText({
    messages: await convertToModelMessages(messages),
    model: anthropic(MODEL),
    providerOptions: {
      anthropic: { effort: "low", thinking: { type: "adaptive" } },
    },
    system: mode === "dashboard" ? DASHBOARD_PROMPT : ANSWER_PROMPT,
  });

  return result.toUIMessageStreamResponse({
    headers: { "x-genui-source": "live" },
  });
}
