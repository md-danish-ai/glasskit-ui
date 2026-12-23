"use client";

import { AlertCircleIcon } from "lucide-react";
import { Button } from "@ui/button";
import { EmptyStateCard } from "@ui-cards/empty-state-card";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <EmptyStateCard
      icon={<AlertCircleIcon className="size-5" />}
      title="Something went wrong"
      description="An unexpected error occurred while rendering this view."
      action={<Button onClick={reset}>Try Again</Button>}
    />
  );
}
