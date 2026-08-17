"use client";

import { useChat } from "@ai-sdk/react";
import { Renderer } from "@openuidev/react-lang";
import { DefaultChatTransport } from "ai";
import { ArrowUp, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { answerLibrary } from "@/genui/answer-library";
import { toolProvider } from "@/genui/tools";

const SUGGESTIONS = [
  "What's the weather in Kigali?",
  "Everything by Denis Villeneuve",
  "Tell me about Parasite",
  "It's raining tonight. What should I watch?",
];

// #region genui-render
/** The whole of the rendering layer. The model's text goes in, your
 *  components come out, and nothing in between gets a vote on the CSS. */
function Answer({ code, streaming }: { code: string; streaming: boolean }) {
  return (
    <Renderer
      isStreaming={streaming}
      library={answerLibrary}
      response={code}
      toolProvider={toolProvider}
    />
  );
}
// #endregion genui-render

export function GeneratedAnswer() {
  const [draft, setDraft] = useState("");

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/generate" }),
  });

  const streaming = status === "submitted" || status === "streaming";
  const answer = [...messages].reverse().find((m) => m.role === "assistant");
  // Only one answer is ever on screen. This is a demo of a screen being
  // generated, not a transcript of screens that were.
  const code =
    answer?.parts
      ?.filter((part) => part.type === "text")
      .map((part) => part.text)
      .join("") ?? "";

  function submit(text: string) {
    const trimmed = text.trim();
    if (!trimmed || streaming) return;
    setDraft("");
    sendMessage({ text: trimmed });
  }

  return (
    <div className="flex w-full flex-1 flex-col gap-6">
      <form
        className="flex flex-col gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          submit(draft);
        }}
      >
        <div className="flex items-center gap-2 rounded-xl border bg-card p-2 shadow-xs">
          <Sparkles className="ml-1.5 size-4 shrink-0 text-muted-foreground" />
          <Input
            aria-label="Ask for a screen"
            className="border-0 bg-transparent shadow-none focus-visible:ring-0"
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Ask about a film, or the weather somewhere"
            value={draft}
          />
          <Button
            aria-label="Send"
            disabled={!draft.trim() || streaming}
            size="icon"
            type="submit"
          >
            <ArrowUp />
          </Button>
        </div>

        {/* Suggestions, not placeholders. A generated interface has no
            affordances of its own, so the only way anyone learns what it can
            do is to be shown four things that work. */}
        <div className="flex flex-wrap gap-2">
          {SUGGESTIONS.map((suggestion) => (
            <button
              className="rounded-full border bg-card px-3 py-1 text-muted-foreground text-xs transition-colors hover:bg-accent hover:text-foreground disabled:opacity-50"
              disabled={streaming}
              key={suggestion}
              onClick={() => submit(suggestion)}
              type="button"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </form>

      <div className="min-h-64">
        <AnimatePresence mode="wait">
          {code ? (
            <motion.div
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              initial={{ opacity: 0 }}
              key={answer?.id}
              transition={{ duration: 0.15, ease: [0, 0, 0.2, 1] }}
            >
              <Answer code={code} streaming={streaming} />
            </motion.div>
          ) : (
            <motion.p
              animate={{ opacity: 1 }}
              className="text-muted-foreground text-sm"
              exit={{ opacity: 0 }}
              initial={{ opacity: 0 }}
              key="empty"
            >
              {streaming
                ? "Building the screen."
                : "Nothing generated yet. Pick one above, or ask for something."}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {code ? (
        // The program, on screen, next to what it produced. The point of the
        // section lands faster when the room can see that four lines of text
        // is the entire answer.
        <details className="rounded-xl border bg-card">
          <summary className="cursor-pointer list-none px-4 py-2.5 text-muted-foreground text-xs hover:text-foreground">
            <span className="inline-flex items-center gap-2">
              What the model actually wrote
              <Badge size="sm" variant="secondary">
                {code.trim().split("\n").length} lines
              </Badge>
            </span>
          </summary>
          <pre className="overflow-x-auto border-t px-4 py-3 text-xs leading-relaxed">
            <code>{code.trim()}</code>
          </pre>
        </details>
      ) : null}
    </div>
  );
}
