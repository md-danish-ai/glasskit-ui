import Link from "next/link";
import { CompassIcon } from "lucide-react";
import { Button } from "@ui/button";
import { EmptyStateCard } from "@ui-cards/empty-state-card";

export default function NotFound() {
  return (
    <EmptyStateCard
      icon={<CompassIcon className="size-5" />}
      title="Page not found"
      description="The route you requested does not exist in this glasskit-ui template."
      action={
        <Button asChild>
          <Link href="/dashboard">Back to Dashboard</Link>
        </Button>
      }
    />
  );
}
