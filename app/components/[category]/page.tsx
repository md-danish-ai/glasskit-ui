import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentCategorySlug } from "@app-types/navigation";
import { COMPONENT_CATEGORY_SLUGS, findNavLeafByHref } from "@config/navigation";
import { ComponentsFeature } from "@features/components-showcase/components-feature";
import { ComponentGridSkeleton } from "@components/ui-skeleton/component-grid-skeleton";

function isComponentCategory(value: string): value is ComponentCategorySlug {
  return COMPONENT_CATEGORY_SLUGS.some((slug) => slug === value);
}

export function generateStaticParams() {
  return COMPONENT_CATEGORY_SLUGS.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const leaf = findNavLeafByHref(`/components/${category}`);
  if (!leaf) return { title: "Components" };
  return {
    title: leaf.label,
    description: leaf.description,
  };
}

async function ComponentCategoryContent({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!isComponentCategory(category)) {
    notFound();
  }
  return <ComponentsFeature category={category} />;
}

export default function ComponentCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  return (
    <Suspense fallback={<ComponentGridSkeleton cards={6} />}>
      <ComponentCategoryContent params={params} />
    </Suspense>
  );
}
