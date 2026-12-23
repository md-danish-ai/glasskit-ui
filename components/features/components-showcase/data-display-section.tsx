"use client";

import * as React from "react";
import { ChevronDownIcon, ChevronRightIcon, LayersIcon, SparklesIcon } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@ui/accordion";
import { AspectRatio } from "@ui/aspect-ratio";
import { Avatar, AvatarFallback } from "@ui/avatar";
import { Button } from "@ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@ui/carousel";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@ui/collapsible";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@ui/item";
import { ScrollArea } from "@ui/scroll-area";
import { FeatureCard } from "@ui-cards/feature-card";
import { GlassSectionCard } from "@ui-cards/glass-section-card";
import { StatusCard } from "@ui-cards/status-card";
import { GLASS_PRESETS } from "@components/customizer/glass-presets";
import { DataTableCard } from "./data-table-card";
import { TypographyCard } from "./typography-card";
import { UsageTableCard } from "@features/dashboard/usage-table-card";

export function DataDisplaySection() {
  const [collapsibleOpen, setCollapsibleOpen] = React.useState(false);

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-5 md:grid-cols-3">
        <FeatureCard
          icon={<SparklesIcon className="size-4" />}
          title="Reusable @ui-cards"
          description="KPI, Chart, Feature, Status, Section, and EmptyState glass cards shared across routes."
        />
        <FeatureCard
          icon={<LayersIcon className="size-4" />}
          title="20 Backdrop Scenes"
          description="Single source of truth powered by GLASS_PRESETS with Daylight Paper at #1."
        />
        <StatusCard
          title="Theme Pipeline"
          description="Master CSS synced with generator"
          status="SYNCED"
        >
          <p className="text-xs opacity-75 font-mono">styles/glass-customizer.css</p>
        </StatusCard>
      </div>

      <DataTableCard />

      <TypographyCard />

      <UsageTableCard />

      <div className="grid gap-5 lg:grid-cols-2">
        <GlassSectionCard
          title="Accordion & Collapsible"
          description="Expandable frosted disclosure sections."
        >
          <div className="space-y-4">
            <Accordion type="single" collapsible>
              <AccordionItem value="item-1">
                <AccordionTrigger>How does global glass theming work?</AccordionTrigger>
                <AccordionContent>
                  Every shadcn/ui component binds via data-slot inside styles/glass-customizer.css.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Where do reusable custom cards live?</AccordionTrigger>
                <AccordionContent>
                  Inside components/ui-cards/ and imported strictly via @ui-cards/*.
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Collapsible open={collapsibleOpen} onOpenChange={setCollapsibleOpen}>
              <CollapsibleTrigger asChild>
                <Button variant="outline" size="sm" className="w-full justify-between">
                  <span>Collapsible Architecture Notes</span>
                  <ChevronDownIcon className="size-4" />
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="pt-2 text-xs opacity-80">
                SEO routes stay thin under app/ while complete feature code lives in features/*.
              </CollapsibleContent>
            </Collapsible>
          </div>
        </GlassSectionCard>

        <GlassSectionCard
          title="Avatar, Aspect Ratio & Item"
          description="Media containers and structured list rows."
        >
          <div className="space-y-4">
            <div className="flex items-center -space-x-2">
              {["GK", "SH", "AI", "UI", "+9"].map((initials) => (
                <Avatar key={initials}>
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
              ))}
            </div>
            <AspectRatio
              ratio={16 / 9}
              className="flex items-center justify-center overflow-hidden rounded-lg border border-white/25 bg-linear-to-br from-sky-400/40 via-purple-400/35 to-pink-400/40 text-xs font-medium"
            >
              16:9 Glass Media Container
            </AspectRatio>
            <ItemGroup>
              <Item variant="outline">
                <ItemMedia variant="icon">
                  <SparklesIcon className="size-4" />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>Master Glass Stylesheet</ItemTitle>
                  <ItemDescription>styles/glass-customizer.css</ItemDescription>
                </ItemContent>
                <ItemActions>
                  <Button size="icon-sm" variant="ghost" aria-label="Open stylesheet">
                    <ChevronRightIcon className="size-4" />
                  </Button>
                </ItemActions>
              </Item>
            </ItemGroup>
          </div>
        </GlassSectionCard>

        <GlassSectionCard title="Carousel" description="Swipe through top curated glass presets.">
          <div className="px-10">
            <Carousel opts={{ align: "start" }}>
              <CarouselContent>
                {GLASS_PRESETS.slice(0, 6).map((preset) => (
                  <CarouselItem key={preset.id} className="sm:basis-1/2">
                    <div className="rounded-lg border border-white/25 bg-white/10 p-3 text-xs">
                      <div className="font-semibold">{preset.name}</div>
                      <p className="mt-1 opacity-70">{preset.description}</p>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </GlassSectionCard>

        <GlassSectionCard
          title="Scroll Area"
          description="Compact scrollable list of all 20 backdrops."
        >
          <ScrollArea className="h-36 rounded-lg border border-white/20 bg-white/5 p-3">
            <div className="space-y-2 text-xs">
              {GLASS_PRESETS.map((preset) => (
                <div
                  key={preset.id}
                  className="flex items-center justify-between border-b border-white/10 pb-1.5 last:border-0"
                >
                  <span className="font-medium">{preset.name}</span>
                  <span className="font-mono opacity-70">{preset.config.blur}px</span>
                </div>
              ))}
            </div>
          </ScrollArea>
        </GlassSectionCard>
      </div>
    </div>
  );
}
