"use client";

import * as React from "react";
import {
  AlertCircleIcon,
  CheckCircle2Icon,
  ChevronDownIcon,
  Loader2Icon,
  WrenchIcon,
} from "lucide-react";
import { cn } from "@lib/utils";
import { Badge } from "@ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@ui/collapsible";

export function AIToolCall({
  name,
  status,
  input,
  output,
  durationMs,
  defaultOpen = false,
}: {
  name: string;
  status: "running" | "complete" | "error";
  input: string;
  output?: string;
  durationMs?: number;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = React.useState(defaultOpen);

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <div
        data-glass-surface="ai-tool-call"
        className="overflow-hidden rounded-xl"
      >
        <CollapsibleTrigger className="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left text-xs hover:bg-white/10 transition-colors cursor-pointer">
          <div className="flex items-center gap-2 min-w-0">
            <WrenchIcon className="size-3.5 shrink-0 opacity-75" />
            <span className="font-mono font-medium truncate">{name}</span>
            <Badge
              variant={status === "error" ? "destructive" : "secondary"}
              className="gap-1 text-[10px]"
            >
              {status === "running" ? (
                <Loader2Icon className="size-3 animate-spin" />
              ) : status === "error" ? (
                <AlertCircleIcon className="size-3" />
              ) : (
                <CheckCircle2Icon className="size-3 text-emerald-400" />
              )}
              {status}
            </Badge>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {durationMs !== undefined ? (
              <span className="font-mono text-[10px] opacity-65">
                {durationMs}ms
              </span>
            ) : null}
            <ChevronDownIcon
              className={cn(
                "size-3.5 opacity-70 transition-transform duration-200",
                open && "rotate-180"
              )}
            />
          </div>
        </CollapsibleTrigger>
        <CollapsibleContent className="border-t border-white/15 px-3.5 py-3 text-[11px] font-mono space-y-2 bg-black/25">
          <div>
            <div className="text-[10px] uppercase tracking-wider opacity-60 mb-1">
              Input
            </div>
            <pre className="overflow-x-auto text-sky-200">{input}</pre>
          </div>
          {output ? (
            <div>
              <div className="text-[10px] uppercase tracking-wider opacity-60 mb-1">
                Output
              </div>
              <pre className="overflow-x-auto text-emerald-200">{output}</pre>
            </div>
          ) : null}
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}
