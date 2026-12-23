import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { AICategorySlug } from "@app-types/navigation";
import { AI_CATEGORY_SLUGS, findNavLeafByHref } from "@config/navigation";
import { AIFeature } from "@features/ai/ai-feature";
import { ComponentGridSkeleton } from "@components/ui-skeleton/component-grid-skeleton";

function isAICategory(value: string): value is AICategorySlug {
  return AI_CATEGORY_SLUGS.some((slug) => slug === value);
}

export function generateStaticParams() {
  return AI_CATEGORY_SLUGS.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const leaf = findNavLeafByHref(`/ai/${category}`);
  if (!leaf) return { title: "AI Components" };
  return {
    title: leaf.label,
    description: leaf.description,
  };
}

async function AICategoryContent({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!isAICategory(category)) {
    notFound();
  }
  return <AIFeature category={category} />;
}

export default function AICategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  return (
    <Suspense fallback={<ComponentGridSkeleton cards={4} />}>
      <AICategoryContent params={params} />
    </Suspense>
  );
}
