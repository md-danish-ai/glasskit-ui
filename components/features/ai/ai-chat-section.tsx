"use client";

import * as React from "react";
import { FileCode2Icon, SparklesIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@ui/avatar";
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@ui/attachment";
import { Bubble, BubbleContent, BubbleGroup } from "@ui/bubble";
import { Marker, MarkerContent, MarkerIcon } from "@ui/marker";
import { Message, MessageAvatar, MessageContent, MessageGroup, MessageHeader } from "@ui/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@ui/message-scroller";
import { GlassSectionCard } from "@ui-cards/glass-section-card";
import { AIMessage } from "@components/ai/ai-message";
import { AIPromptInput } from "@components/ai/ai-prompt-input";
import { AIToolCall } from "@components/ai/ai-tool-call";
import { generateGlassCss } from "@components/customizer/glass-css-generator";
import { useGlassTheme } from "@hooks/use-glass-theme";
import { AI_INITIAL_CONVERSATION, type AIChatMessageFixture } from "@data/ai";

export function AIChatSection() {
  const { glassConfig } = useGlassTheme();
  const [messages, setMessages] = React.useState<AIChatMessageFixture[]>(AI_INITIAL_CONVERSATION);

  const handleSend = (prompt: string) => {
    const userMsg: AIChatMessageFixture = {
      id: `u-${Date.now()}`,
      role: "user",
      content: prompt,
      timestamp: "Now",
    };

    const reply: AIChatMessageFixture = {
      id: `a-${Date.now() + 1}`,
      role: "assistant",
      content: `Generated live token snapshot for "${prompt}" using blur ${glassConfig.blur}px and alpha ${glassConfig.alpha.toFixed(2)}.`,
      timestamp: "Now",
      toolCall: {
        name: "generate_glass_css",
        status: "complete",
        durationMs: 18,
        input: JSON.stringify({ prompt, shadowEnabled: glassConfig.shadowEnabled }, null, 2),
        output: generateGlassCss(glassConfig),
      },
    };

    setMessages((prev) => [...prev, userMsg, reply]);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <GlassSectionCard
        title="Interactive Multi-Turn Chat"
        description="Live conversation bubbles with embedded tool-call trace."
      >
        <div className="flex flex-col gap-4">
          <div className="flex max-h-80 flex-col gap-4 overflow-y-auto pr-1">
            {messages.map((entry) => (
              <div key={entry.id} className="flex flex-col gap-2">
                <AIMessage role={entry.role} timestamp={entry.timestamp} model="Glass AI">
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
          <AIPromptInput onSubmit={handleSend} />
        </div>
      </GlassSectionCard>

      <GlassSectionCard
        title="Official shadcn/ui Chat Primitives"
        description="Message, Bubble, Marker, Attachment, and MessageScroller powered by @data/ai."
      >
        <div className="space-y-4">
          <Marker variant="separator">
            <MarkerIcon>
              <SparklesIcon className="size-3.5" />
            </MarkerIcon>
            <MarkerContent>Today</MarkerContent>
          </Marker>

          <MessageScrollerProvider>
            <MessageScroller className="h-80 rounded-xl border border-white/15 bg-black/15 p-3">
              <MessageScrollerViewport>
                <MessageScrollerContent className="gap-4">
                  <MessageScrollerItem>
                    <MessageGroup>
                      {AI_INITIAL_CONVERSATION.map((entry) => (
                        <Message key={entry.id} align={entry.role === "user" ? "end" : "start"}>
                          <MessageAvatar>
                            <Avatar className="size-8">
                              <AvatarFallback>{entry.role === "user" ? "DU" : "AI"}</AvatarFallback>
                            </Avatar>
                          </MessageAvatar>
                          <MessageContent>
                            <MessageHeader>
                              {entry.role === "user" ? "You" : "Assistant"}
                            </MessageHeader>
                            <BubbleGroup>
                              <Bubble
                                align={entry.role === "user" ? "end" : "start"}
                                variant={entry.role === "user" ? "secondary" : "outline"}
                              >
                                <BubbleContent>{entry.content}</BubbleContent>
                              </Bubble>
                            </BubbleGroup>
                            {entry.attachment ? (
                              <AttachmentGroup>
                                <Attachment size="sm">
                                  <AttachmentMedia>
                                    <FileCode2Icon className="size-4" />
                                  </AttachmentMedia>
                                  <AttachmentContent>
                                    <AttachmentTitle>{entry.attachment.title}</AttachmentTitle>
                                    <AttachmentDescription>
                                      {entry.attachment.description}
                                    </AttachmentDescription>
                                  </AttachmentContent>
                                </Attachment>
                              </AttachmentGroup>
                            ) : null}
                          </MessageContent>
                        </Message>
                      ))}
                    </MessageGroup>
                  </MessageScrollerItem>
                </MessageScrollerContent>
              </MessageScrollerViewport>
              <MessageScrollerButton aria-label="Scroll to latest message" />
            </MessageScroller>
          </MessageScrollerProvider>
        </div>
      </GlassSectionCard>
    </div>
  );
}
