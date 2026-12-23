"use client";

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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@ui/card";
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

export function AIPrimitivesSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Official shadcn/ui Chat & AI Primitives</CardTitle>
        <CardDescription>
          Live preview of Message, Bubble, Marker, Attachment, and MessageScroller.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Marker variant="separator">
          <MarkerIcon>
            <SparklesIcon className="size-3.5" />
          </MarkerIcon>
          <MarkerContent>Today</MarkerContent>
        </Marker>

        <MessageScrollerProvider>
          <MessageScroller className="h-56 rounded-xl border border-white/15 bg-black/15 p-3">
            <MessageScrollerViewport>
              <MessageScrollerContent className="gap-4">
                <MessageScrollerItem>
                  <MessageGroup>
                    <Message align="end">
                      <MessageAvatar>
                        <Avatar className="size-8">
                          <AvatarFallback>DU</AvatarFallback>
                        </Avatar>
                      </MessageAvatar>
                      <MessageContent>
                        <MessageHeader>You</MessageHeader>
                        <BubbleGroup>
                          <Bubble align="end" variant="secondary">
                            <BubbleContent>
                              Attach the generated glass stylesheet tokens.
                            </BubbleContent>
                          </Bubble>
                        </BubbleGroup>
                      </MessageContent>
                    </Message>

                    <Message align="start">
                      <MessageAvatar>
                        <Avatar className="size-8">
                          <AvatarFallback>AI</AvatarFallback>
                        </Avatar>
                      </MessageAvatar>
                      <MessageContent>
                        <MessageHeader>Assistant</MessageHeader>
                        <BubbleGroup>
                          <Bubble variant="outline">
                            <BubbleContent>
                              All 61 official registry UI components are installed and synced.
                            </BubbleContent>
                          </Bubble>
                        </BubbleGroup>
                        <AttachmentGroup>
                          <Attachment size="sm">
                            <AttachmentMedia>
                              <FileCode2Icon className="size-4" />
                            </AttachmentMedia>
                            <AttachmentContent>
                              <AttachmentTitle>glass-customizer.css</AttachmentTitle>
                              <AttachmentDescription>CSS · single theme file</AttachmentDescription>
                            </AttachmentContent>
                          </Attachment>
                        </AttachmentGroup>
                      </MessageContent>
                    </Message>
                  </MessageGroup>
                </MessageScrollerItem>
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton aria-label="Scroll to latest message" />
          </MessageScroller>
        </MessageScrollerProvider>
      </CardContent>
    </Card>
  );
}
