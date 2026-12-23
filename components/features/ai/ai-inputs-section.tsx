"use client";

import * as React from "react";
import { PaperclipIcon, SendHorizontalIcon, SlidersIcon, SparklesIcon } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@ui/badge";
import { Button } from "@ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ui/select";
import { Slider } from "@ui/slider";
import { Textarea } from "@ui/textarea";
import { GlassSectionCard } from "@ui-cards/glass-section-card";
import { AIPromptInput } from "@components/ai/ai-prompt-input";
import { AI_MODELS, AI_PROMPT_SUGGESTIONS } from "@data/ai";

export function AIInputsSection() {
  const [model, setModel] = React.useState<string>(AI_MODELS[0].id);
  const [temperature, setTemperature] = React.useState([0.4]);
  const [composerText, setComposerText] = React.useState("");

  const handleSubmit = (prompt: string) => {
    toast.success(`Dispatched prompt (${model}): "${prompt.slice(0, 48)}"`);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <GlassSectionCard
        title="Standard Prompt Input"
        description="Keyboard-submit prompt bar (Enter sends, Shift+Enter adds newline)."
      >
        <AIPromptInput onSubmit={handleSubmit} />
      </GlassSectionCard>

      <GlassSectionCard
        title="Model & Parameter Composer"
        description="Select model tier, tune temperature, attach files, and dispatch."
      >
        <div className="flex flex-col gap-3 rounded-xl border border-white/25 bg-white/10 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Select value={model} onValueChange={setModel}>
              <SelectTrigger size="sm" className="w-44">
                <SelectValue placeholder="Choose model" />
              </SelectTrigger>
              <SelectContent>
                {AI_MODELS.map((item) => (
                  <SelectItem key={item.id} value={item.id}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex items-center gap-2 text-xs">
              <SlidersIcon className="size-3.5 opacity-70" />
              <span className="font-mono">temp {temperature[0].toFixed(1)}</span>
              <Slider
                className="w-24"
                min={0}
                max={1}
                step={0.1}
                value={temperature}
                onValueChange={setTemperature}
              />
            </div>
          </div>

          <Textarea
            value={composerText}
            onChange={(e) => setComposerText(e.target.value)}
            placeholder="Describe a glass layout or ask for WCAG audit..."
            className="min-h-20 resize-none"
          />

          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="icon-sm"
              type="button"
              aria-label="Attach context file"
              onClick={() => toast.info("Attachment picker triggered")}
            >
              <PaperclipIcon className="size-4" />
            </Button>
            <Button
              size="sm"
              disabled={!composerText.trim()}
              onClick={() => {
                handleSubmit(composerText.trim());
                setComposerText("");
              }}
            >
              <SendHorizontalIcon className="size-3.5" />
              Run Prompt
            </Button>
          </div>
        </div>
      </GlassSectionCard>

      <GlassSectionCard
        title="Suggestion Starter Chips"
        description="One-click starter prompts loaded from @data/ai."
        className="lg:col-span-2"
      >
        <div className="flex flex-wrap gap-2">
          {AI_PROMPT_SUGGESTIONS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => handleSubmit(prompt)}
              className="cursor-pointer"
            >
              <Badge variant="secondary" className="gap-1.5 px-3 py-1.5 hover:bg-white/25">
                <SparklesIcon className="size-3" />
                {prompt}
              </Badge>
            </button>
          ))}
        </div>
      </GlassSectionCard>
    </div>
  );
}
