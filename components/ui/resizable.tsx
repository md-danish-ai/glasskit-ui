"use client";

import * as React from "react";
import { GripVerticalIcon } from "lucide-react";
import {
  Group as ResizableGroup,
  Panel as ResizablePanelPrimitive,
  Separator as ResizableSeparatorPrimitive,
} from "react-resizable-panels";
import { cn } from "@/lib/utils";

function ResizablePanelGroup({
  className,
  ...props
}: React.ComponentProps<typeof ResizableGroup>) {
  return (
    <ResizableGroup
      data-slot="resizable-panel-group"
      className={cn("flex h-full w-full", className)}
      {...props}
    />
  );
}

function ResizablePanel({
  ...props
}: React.ComponentProps<typeof ResizablePanelPrimitive>) {
  return <ResizablePanelPrimitive data-slot="resizable-panel" {...props} />;
}

function ResizableHandle({
  withHandle,
  className,
  ...props
}: React.ComponentProps<typeof ResizableSeparatorPrimitive> & {
  withHandle?: boolean;
}) {
  return (
    <ResizableSeparatorPrimitive
      data-slot="resizable-handle"
      className={cn(
        "bg-border/60 relative flex w-px items-center justify-center focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-hidden cursor-col-resize",
        className
      )}
      {...props}
    >
      {withHandle && (
        <div className="bg-white/25 border-white/30 z-10 flex h-6 w-4 items-center justify-center rounded-sm border backdrop-blur-sm">
          <GripVerticalIcon className="size-3" />
        </div>
      )}
    </ResizableSeparatorPrimitive>
  );
}

export { ResizablePanelGroup, ResizablePanel, ResizableHandle };
