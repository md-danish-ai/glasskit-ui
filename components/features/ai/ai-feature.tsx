"use client";

import type { AICategorySlug } from "@app-types/navigation";
import { findNavLeafByHref } from "@config/navigation";
import { PageHeader } from "@components/shared/page-header";
import { AIInputsSection } from "./ai-inputs-section";
import { AIChatSection } from "./ai-chat-section";
import { AIToolCallingSection } from "./ai-tool-calling-section";

const AI_SECTION_MAP: Record<AICategorySlug, () => React.ReactNode> = {
  inputs: () => <AIInputsSection />,
  chat: () => <AIChatSection />,
  "tool-calling": () => <AIToolCallingSection />,
};

export function AIFeature({ category }: { category: AICategorySlug }) {
  const leaf = findNavLeafByHref(`/ai/${category}`);
  const renderSection = AI_SECTION_MAP[category];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={leaf?.label ?? category}
        description={leaf?.description ?? "AI UI primitives styled with live glass tokens."}
        badge={leaf ? `${leaf.count} items` : undefined}
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "AI Components" },
          { label: leaf?.label ?? category },
        ]}
      />
      {renderSection()}
    </div>
  );
}
