"use client";

import type { ComponentCategorySlug } from "@app-types/navigation";
import { findNavLeafByHref } from "@config/navigation";
import { PageHeader } from "@components/shared/page-header";
import { ActionsSection } from "./actions-section";
import { FormsSection } from "./forms-section";
import { NavigationSection } from "./navigation-section";
import { OverlaysSection } from "./overlays-section";
import { FeedbackSection } from "./feedback-section";
import { DataDisplaySection } from "./data-display-section";

const SECTION_MAP: Record<ComponentCategorySlug, () => React.ReactNode> = {
  actions: () => <ActionsSection />,
  forms: () => <FormsSection />,
  navigation: () => <NavigationSection />,
  overlays: () => <OverlaysSection />,
  feedback: () => <FeedbackSection />,
  "data-display": () => <DataDisplaySection />,
};

export function ComponentsFeature({ category }: { category: ComponentCategorySlug }) {
  const leaf = findNavLeafByHref(`/components/${category}`);
  const renderSection = SECTION_MAP[category];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={leaf?.label ?? category}
        description={leaf?.description ?? "Live glassmorphism UI component showcase."}
        badge={leaf ? `${leaf.count} items` : undefined}
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Components" },
          { label: leaf?.label ?? category },
        ]}
      />
      {renderSection()}
    </div>
  );
}
