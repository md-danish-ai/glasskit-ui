"use client";

import * as React from "react";
import { PaperclipIcon, SendHorizontalIcon, SparklesIcon } from "lucide-react";
import { Button } from "@ui/button";
import { Textarea } from "@ui/textarea";
import { Badge } from "@ui/badge";

const SUGGESTIONS = [
  "Generate Aurora glass CSS tokens",
  "Audit contrast for smoked dark mode",
  "Compare blur 12px vs 24px",
];

export function AIPromptInput({
  onSubmit,
  disabled,
}: {
  onSubmit: (prompt: string) => void;
  disabled?: boolean;
}) {
  const [value, setValue] = React.useState("");

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    onSubmit(trimmed);
    setValue("");
  };

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-wrap gap-1.5">
        {SUGGESTIONS.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => send(suggestion)}
            className="cursor-pointer"
          >
            <Badge
              variant="secondary"
              className="hover:bg-white/25 transition-colors font-normal"
            >
              <SparklesIcon className="size-3" />
              {suggestion}
            </Badge>
          </button>
        ))}
      </div>
      <div
        data-glass-surface="true"
        className="flex flex-col gap-2 rounded-xl p-2.5"
      >
        <Textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send(value);
            }
          }}
          placeholder="Ask Glass AI to tune your tokens, inspect components, or generate CSS..."
          className="min-h-16 resize-none border-0 bg-transparent shadow-none focus-visible:ring-0"
        />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Button
              variant="ghost"
              size="icon-sm"
              type="button"
              title="Attach file"
              aria-label="Attach file"
            >
              <PaperclipIcon className="size-4" />
            </Button>
            <span className="text-[11px] opacity-65">
              Press Enter to send · Shift+Enter for newline
            </span>
          </div>
          <Button
            size="sm"
            type="button"
            disabled={!value.trim() || disabled}
            onClick={() => send(value)}
          >
            <SendHorizontalIcon className="size-3.5" />
            Send
          </Button>
        </div>
      </div>
    </div>
  );
}
