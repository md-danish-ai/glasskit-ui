"use client";

import * as React from "react";
import { m } from "motion/react";
import {
  AlertCircleIcon,
  CheckCircle2Icon,
  ChevronDownIcon,
  Loader2Icon,
  WrenchIcon,
} from "lucide-react";
import { SPRING_SNAPPY } from "@animations/motion-presets";
import { cn } from "@lib/utils";
import { Badge } from "@ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@ui/collapsible";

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
      <m.div
        initial={{ opacity: 0, y: 6 }}
        animate={
          status === "error"
            ? { opacity: 1, y: 0, x: [-3, 3, -2, 0] }
            : { opacity: 1, y: 0, x: 0 }
        }
        transition={status === "error" ? { duration: 0.32 } : SPRING_SNAPPY}
        data-glass-surface="ai-tool-call"
        className="relative overflow-hidden rounded-xl"
      >
        {status === "running" ? (
          <m.span
            aria-hidden="true"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-linear-to-r from-transparent via-white/20 to-transparent"
          />
        ) : null}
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
              <span className="font-mono text-[10px] opacity-65">{durationMs}ms</span>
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
            <div className="text-[10px] uppercase tracking-wider opacity-60 mb-1">Input</div>
            <pre className="overflow-x-auto text-sky-200">{input}</pre>
          </div>
          {output ? (
            <div>
              <div className="text-[10px] uppercase tracking-wider opacity-60 mb-1">Output</div>
              <pre className="overflow-x-auto text-emerald-200">{output}</pre>
            </div>
          ) : null}
        </CollapsibleContent>
      </m.div>
    </Collapsible>
  );
}
