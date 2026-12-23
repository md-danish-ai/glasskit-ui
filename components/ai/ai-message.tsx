"use client";

import * as React from "react";
import { m } from "motion/react";
import { BotIcon, UserIcon } from "lucide-react";
import { SPRING_SNAPPY } from "@animations/motion-presets";
import { cn } from "@lib/utils";
import { Avatar, AvatarFallback } from "@ui/avatar";

export function AIMessage({
  role,
  children,
  timestamp,
  model,
  className,
}: {
  role: "user" | "assistant";
  children: React.ReactNode;
  timestamp?: string;
  model?: string;
  className?: string;
}) {
  const isUser = role === "user";

  return (
    <m.div
      initial={{ opacity: 0, y: 10, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={SPRING_SNAPPY}
      className={cn("flex items-start gap-3", isUser ? "flex-row-reverse" : "flex-row", className)}
    >
      <Avatar className="size-8 shrink-0">
        <AvatarFallback className={isUser ? "bg-sky-500/30" : "bg-violet-500/30"}>
          {isUser ? <UserIcon className="size-4" /> : <BotIcon className="size-4" />}
        </AvatarFallback>
      </Avatar>
      <div className={cn("flex max-w-[85%] flex-col gap-1", isUser ? "items-end" : "items-start")}>
        <div className="flex items-center gap-2 text-[11px] opacity-70 px-1">
          <span className="font-medium">{isUser ? "You" : (model ?? "Glass AI")}</span>
          {timestamp ? <span>{timestamp}</span> : null}
        </div>
        <div
          data-glass-surface={isUser ? "ai-message-user" : "ai-message-assistant"}
          className="px-4 py-3 text-sm leading-relaxed"
        >
          {children}
        </div>
      </div>
    </m.div>
  );
}
