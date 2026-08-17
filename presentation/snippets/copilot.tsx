"use client";

import { useChat } from "@ai-sdk/react";
import { mergeStatements, Renderer } from "@openuidev/react-lang";
import { DefaultChatTransport, type UIMessage } from "ai";
import { ArrowUp, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Bubble, BubbleContent } from "@/components/dash/bubble";
import { Button } from "@/components/dash/button";
import { Input } from "@/components/dash/input";
import { Marker, MarkerContent } from "@/components/dash/marker";
import { Message, MessageContent } from "@/components/dash/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/dash/message-scroller";
import {
  dashboardLibrary,
  INITIAL_DASHBOARD,
} from "@/genui/dashboard-library";
import { MotionProvider } from "@/genui/parts/dashboard";
import { useSearchParam } from "@/lib/use-search-param";
import { cn } from "@/lib/utils";

const PROMPTS = [
  "Put the table above the chart",
  "Hide the chart",
  "Show me the last 7 days",
  "Only the documents still in process",
];

// #region genui-patch
/** Prose for the person, program for the screen. The model writes both in one
 *  response and the fence is the seam. Split mid-stream so the layout starts
 *  moving while the sentence is still arriving. */
function split(text: string): { prose: string; code: string } {
  const open = text.indexOf("```");
  if (open === -1) return { code: "", prose: text.trim() };
  const body = text.slice(open).replace(/^```[\w-]*\n?/, "");
  const close = body.indexOf("```");
  return {
    code: (close === -1 ? body : body.slice(0, close)).trim(),
    prose: text.slice(0, open).trim(),
  };
}
// #endregion genui-patch

function textOf(message: UIMessage): string {
  return (
    message.parts
      ?.filter((part) => part.type === "text")
      .map((part) => part.text)
      .join("") ?? ""
  );
}

export function DashboardCopilot() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [program, setProgram] = useState(INITIAL_DASHBOARD);

  // ?motion=off strips the layout animation without touching anything else,
  // which is the entire before-and-after for this section in one query string.
  const animate = useSearchParam("motion") !== "off";

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/generate",
      body: { mode: "dashboard" },
    }),
  });

  const streaming = status === "submitted" || status === "streaming";

  const last = messages.at(-1);
  const reply = last?.role === "assistant" ? split(textOf(last)) : null;

  /**
   * The layout the current patch is being merged into.
   *
   * A patch arrives a line at a time, and each new line has to be merged into
   * what the dashboard looked like *before* this turn, not into the result of
   * merging the line before it. Merging forward compounds: a half-written
   * `root` line lands, the next chunk lands on top of that, and the panels
   * shuffle through states the model never asked for.
   */
  const baseline = useRef(INITIAL_DASHBOARD);

  useEffect(() => {
    const code = reply?.code;
    if (!code) return;
    try {
      setProgram(mergeStatements(baseline.current, code, "root"));
    } catch {
      // Half a statement is not a parse error worth showing anyone. Keep the
      // last layout that did parse; the next chunk is milliseconds away.
    }
  }, [reply?.code]);

  function submit(text: string) {
    const trimmed = text.trim();
    if (!trimmed || streaming) return;
    baseline.current = program;
    setDraft("");
    sendMessage({ text: trimmed });
  }

  return (
    <>
      <MotionProvider value={animate}>
        <Renderer
          isStreaming={false}
          library={dashboardLibrary}
          response={program}
        />
      </MotionProvider>

      {/* Bottom right, above everything, and the only new affordance on the
          page. A copilot that rearranges the dashboard should not also
          rearrange where you look for it. */}
      <div className="fixed right-6 bottom-6 z-50 flex flex-col items-end gap-3">
        <AnimatePresence>
          {open ? (
            <motion.div
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="flex h-[26rem] w-[22rem] flex-col overflow-hidden rounded-2xl border bg-popover shadow-lg"
              exit={{ opacity: 0, scale: 0.98, y: 8 }}
              initial={{ opacity: 0, scale: 0.98, y: 8 }}
              // Scales from 0.98, not from 0. A panel that grows out of
              // nothing is a magic trick; a panel that settles the last two
              // per cent is a panel that was already there.
              transition={{ duration: 0.18, ease: [0, 0, 0.2, 1] }}
            >
              <header className="flex items-center justify-between border-b px-4 py-3">
                <p className="font-medium text-sm">Layout copilot</p>
                <Button
                  aria-label="Close"
                  onClick={() => setOpen(false)}
                  size="icon-sm"
                  variant="ghost"
                >
                  <X />
                </Button>
              </header>

              <MessageScrollerProvider>
                <MessageScroller className="flex-1">
                  <MessageScrollerViewport className="px-4 py-3">
                    <MessageScrollerContent className="gap-4">
                      {messages.length === 0 ? (
                        <Marker variant="separator">
                          <MarkerContent>
                            Ask it to move something
                          </MarkerContent>
                        </Marker>
                      ) : null}

                      {messages.map((message) => {
                        const content =
                          message.role === "assistant"
                            ? split(textOf(message)).prose
                            : textOf(message);
                        if (!content) return null;
                        return (
                          <MessageScrollerItem
                            key={message.id}
                            messageId={message.id}
                          >
                            <Message
                              align={message.role === "user" ? "end" : "start"}
                            >
                              <MessageContent>
                                <Bubble
                                  variant={
                                    message.role === "user"
                                      ? "default"
                                      : "muted"
                                  }
                                >
                                  <BubbleContent>{content}</BubbleContent>
                                </Bubble>
                              </MessageContent>
                            </Message>
                          </MessageScrollerItem>
                        );
                      })}

                      {streaming && !reply?.prose ? (
                        <Marker>
                          <MarkerContent className="shimmer">
                            Rearranging
                          </MarkerContent>
                        </Marker>
                      ) : null}
                    </MessageScrollerContent>
                  </MessageScrollerViewport>
                  <MessageScrollerButton />
                </MessageScroller>
              </MessageScrollerProvider>

              {messages.length === 0 ? (
                <div className="flex flex-wrap gap-1.5 px-4 pb-3">
                  {PROMPTS.map((prompt) => (
                    <button
                      className="rounded-full border px-2.5 py-1 text-muted-foreground text-xs transition-colors hover:bg-muted hover:text-foreground"
                      key={prompt}
                      onClick={() => submit(prompt)}
                      type="button"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              ) : null}

              <form
                className="flex items-center gap-2 border-t p-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  submit(draft);
                }}
              >
                <Input
                  aria-label="Ask for a layout change"
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Move something"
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
              </form>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <Button
          aria-expanded={open}
          aria-label={open ? "Close layout copilot" : "Open layout copilot"}
          className={cn("size-12 rounded-full shadow-lg", open && "opacity-0")}
          onClick={() => setOpen((value) => !value)}
          size="icon"
        >
          <Sparkles className="size-5" />
        </Button>
      </div>
    </>
  );
}
