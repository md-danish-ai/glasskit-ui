"use client";

import { BoldIcon, ItalicIcon, PlusIcon, SparklesIcon, UnderlineIcon } from "lucide-react";
import { Badge } from "@ui/badge";
import { Button } from "@ui/button";
import { ButtonGroup } from "@ui/button-group";
import { Kbd } from "@ui/kbd";
import { Toggle } from "@ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@ui/toggle-group";
import { GlassSectionCard } from "@ui-cards/glass-section-card";
import { CodePreview } from "@components/shared/code-preview";
import { GlassHover, RippleSurface } from "@components/shared/motion-primitives";

const BUTTON_SNIPPET = `import { Button } from "@ui/button";

<Button>Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="destructive">Destructive</Button>`;

export function ActionsSection() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <GlassSectionCard
        title="Buttons & Variants"
        description="Every button inherits live --glass-radius and accessible focus rings."
      >
        <CodePreview code={BUTTON_SNIPPET}>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="link">Link</Button>
            <Button size="icon" variant="outline" aria-label="Add item">
              <PlusIcon className="size-4" />
            </Button>
          </div>
        </CodePreview>
      </GlassSectionCard>

      <GlassSectionCard
        title="Button Group"
        description="Grouped controls with connected borders for toolbars and split actions."
      >
        <div className="flex flex-wrap gap-3">
          <ButtonGroup>
            <Button variant="outline" size="sm">
              Tokens
            </Button>
            <Button variant="outline" size="sm">
              Preview
            </Button>
            <Button variant="outline" size="sm">
              Export
            </Button>
          </ButtonGroup>
          <ButtonGroup>
            <Button size="sm">Save</Button>
            <Button size="sm" variant="secondary">
              Copy
            </Button>
          </ButtonGroup>
        </div>
      </GlassSectionCard>

      <GlassSectionCard title="Badges" description="Status pills and semantic labels.">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary" className="gap-1">
            <SparklesIcon className="size-3" />
            Live Tokens
          </Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Error</Badge>
        </div>
      </GlassSectionCard>

      <GlassSectionCard
        title="Toggle, Toggle Group & Kbd"
        description="Pressable state buttons and keyboard shortcut indicators."
      >
        <div className="flex flex-wrap items-center gap-4">
          <Toggle aria-label="Toggle bold" variant="outline">
            <BoldIcon className="size-4" />
          </Toggle>
          <ToggleGroup type="multiple" variant="outline">
            <ToggleGroupItem value="bold" aria-label="Bold">
              <BoldIcon className="size-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="italic" aria-label="Italic">
              <ItalicIcon className="size-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="underline" aria-label="Underline">
              <UnderlineIcon className="size-4" />
            </ToggleGroupItem>
          </ToggleGroup>
          <div className="flex items-center gap-1.5 text-xs">
            <Kbd>Ctrl</Kbd>
            <span>+</span>
            <Kbd>K</Kbd>
          </div>
        </div>
      </GlassSectionCard>
      <GlassSectionCard
        title="Interactive Ripple & Spring Hover"
        description="Pointer-origin expanding ripple and GPU spring press feedback using motion/react."
        className="md:col-span-2"
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <GlassHover>
            <RippleSurface className="flex h-24 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-sm font-medium cursor-pointer select-none">
              Click anywhere for ripple
            </RippleSurface>
          </GlassHover>
          <GlassHover>
            <RippleSurface className="flex h-24 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-sm font-medium cursor-pointer select-none">
              Hover lift + spring press
            </RippleSurface>
          </GlassHover>
        </div>
      </GlassSectionCard>
    </div>
  );
}
