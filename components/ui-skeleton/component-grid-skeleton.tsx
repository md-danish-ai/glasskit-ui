import { Card, CardContent, CardHeader } from "@ui/card";
import { Skeleton } from "@ui/skeleton";

export function ComponentGridSkeleton({ cards = 6 }: { cards?: number }) {
  return (
    <div className="mx-auto grid w-full max-w-7xl gap-5 md:grid-cols-2">
      {Array.from({ length: cards }).map((_, index) => (
        <Card key={index}>
          <CardHeader>
            <Skeleton className="h-5 w-36" />
            <Skeleton className="h-3 w-56" />
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-24 w-full" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
