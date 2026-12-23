"use client";

import * as React from "react";
import { ShieldCheckIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@ui/button";
import { GlassSectionCard } from "@ui-cards/glass-section-card";
import { AIToolCall } from "@components/ai/ai-tool-call";
import { AI_TOOL_TRACE_FIXTURES } from "@data/ai";

export function AIToolCallingSection() {
  const [approvalState, setApprovalState] = React.useState<"pending" | "approved" | "denied">(
    "pending"
  );

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <GlassSectionCard
        title="Tool Execution Trace States"
        description="Running, complete, and error traces sourced from @data/ai."
      >
        <div className="flex flex-col gap-3">
          {AI_TOOL_TRACE_FIXTURES.map((trace) => (
            <AIToolCall
              key={trace.id}
              name={trace.name}
              status={trace.status}
              durationMs={trace.durationMs}
              defaultOpen={trace.defaultOpen}
              input={trace.input}
              output={trace.output}
            />
          ))}
        </div>
      </GlassSectionCard>

      <GlassSectionCard
        title="Human-in-the-Loop Tool Approval"
        description="Require explicit approval before applying token updates."
      >
        <div className="space-y-4">
          <div className="rounded-xl border border-white/25 bg-white/10 p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-medium">
              <ShieldCheckIcon className="size-4" />
              <span>Pending Tool Call: apply_preset_tokens</span>
            </div>
            <pre className="overflow-x-auto rounded-lg bg-black/35 p-3 font-mono text-[11px] text-sky-100">
              {`{
  "preset": "Daylight Paper",
  "target": "styles/glass-customizer.css",
  "preserveWebkitOrder": true
}`}
            </pre>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                size="sm"
                disabled={approvalState !== "pending"}
                onClick={() => {
                  setApprovalState("approved");
                  toast.success("Tool call approved");
                }}
              >
                Approve
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={approvalState !== "pending"}
                onClick={() => {
                  setApprovalState("denied");
                  toast.info("Tool call denied");
                }}
              >
                Deny
              </Button>
              {approvalState !== "pending" ? (
                <Button size="sm" variant="ghost" onClick={() => setApprovalState("pending")}>
                  Reset
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </GlassSectionCard>
    </div>
  );
}
