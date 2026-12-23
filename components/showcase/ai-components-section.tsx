"use client";

import * as React from "react";
import { BotIcon, SparklesIcon, Wand2Icon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AIMessage } from "@/components/ai/ai-message";
import { AIToolCall } from "@/components/ai/ai-tool-call";
import { AIPromptInput } from "@/components/ai/ai-prompt-input";
import {
  type GlassConfig,
  generateGlassCss,
} from "@/components/customizer/glass-css-generator";

type ChatEntry = {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  toolCall?: {
    name: string;
    status: "complete";
    input: string;
    output: string;
    durationMs: number;
  };
};

export function AIComponentsSection({
  glassConfig,
}: {
  glassConfig: GlassConfig;
}) {
  const [messages, setMessages] = React.useState<ChatEntry[]>([
    {
      id: "m1",
      role: "user",
      content:
        "Inspect my current glassmorphism tokens and summarize how they apply across shadcn surfaces.",
      timestamp: "Just now",
    },
    {
      id: "m2",
      role: "assistant",
      content:
        "I inspected styles/glass-customizer.css and verified that Cards, Sidebar, Sticky Header, Dialogs, Popovers, Inputs, and AI message bubbles all share the same --glass-* CSS custom properties.",
      timestamp: "Just now",
      toolCall: {
        name: "read_glass_tokens",
        status: "complete",
        input: JSON.stringify({ file: "styles/glass-customizer.css" }, null, 2),
        output: JSON.stringify(
          {
            rgb: glassConfig.rgb,
            alpha: glassConfig.alpha,
            blur: `${glassConfig.blur}px`,
            radius: `${glassConfig.radius}px`,
          },
          null,
          2
        ),
        durationMs: 42,
      },
    },
  ]);

  const handlePromptSubmit = (prompt: string) => {
    const userMsg: ChatEntry = {
      id: `u-${Date.now()}`,
      role: "user",
      content: prompt,
      timestamp: "Now",
    };

    const reply: ChatEntry = {
      id: `a-${Date.now() + 1}`,
      role: "assistant",
      content: `Generated live CSS snapshot for "${prompt}". Current theme uses rgba(${glassConfig.rgb}, ${glassConfig.alpha}) with ${glassConfig.blur}px backdrop blur and ${glassConfig.radius}px border radius.`,
      timestamp: "Now",
      toolCall: {
        name: "generate_glass_css",
        status: "complete",
        input: JSON.stringify({ prompt, shadowEnabled: glassConfig.shadowEnabled }, null, 2),
        output: generateGlassCss(glassConfig),
        durationMs: 18,
      },
    };

    setMessages((prev) => [...prev, userMsg, reply]);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2 text-base">
              <BotIcon className="size-4" />
              AI Chat & Streaming Surface
            </CardTitle>
            <CardDescription>
              Glass message bubbles, collapsible tool-call blocks, and interactive prompt bar.
            </CardDescription>
          </div>
          <Badge variant="secondary" className="gap-1">
            <SparklesIcon className="size-3" />
            AI SDK ready
          </Badge>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex max-h-[420px] flex-col gap-4 overflow-y-auto pr-1">
            {messages.map((entry) => (
              <div key={entry.id} className="flex flex-col gap-2">
                <AIMessage
                  role={entry.role}
                  timestamp={entry.timestamp}
                  model="Glass AI"
                >
                  {entry.content}
                </AIMessage>
                {entry.toolCall ? (
                  <div className="pl-11 max-w-[92%]">
                    <AIToolCall {...entry.toolCall} />
                  </div>
                ) : null}
              </div>
            ))}
          </div>
          <AIPromptInput onSubmit={handlePromptSubmit} />
        </CardContent>
      </Card>

      <div className="flex flex-col gap-5">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Wand2Icon className="size-4" />
              Standalone Tool Call Blocks
            </CardTitle>
            <CardDescription>
              Expand to inspect structured JSON payloads and execution timings.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <AIToolCall
              name="sync_shadcn_theme"
              status="complete"
              durationMs={64}
              defaultOpen
              input={JSON.stringify({ target: ":root", syncRadius: true }, null, 2)}
              output={JSON.stringify({ updatedTokens: 9, status: "ok" }, null, 2)}
            />
            <AIToolCall
              name="check_wcag_contrast"
              status="running"
              input={JSON.stringify({ blur: `${glassConfig.blur}px`, alpha: glassConfig.alpha }, null, 2)}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Installed AI Stack</CardTitle>
            <CardDescription>
              Primitives live in <code className="font-mono text-xs">components/ai/</code>
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Badge variant="outline">ai v7</Badge>
            <Badge variant="outline">AIMessage</Badge>
            <Badge variant="outline">AIToolCall</Badge>
            <Badge variant="outline">AIPromptInput</Badge>
            <Badge variant="outline">Lucide Icons</Badge>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
