import { Card, CardContent, CardHeader } from "@ui/card";
import { Skeleton } from "@ui/skeleton";

export function AuthSkeleton({ fields = 2 }: { fields?: number }) {
  return (
    <div className="flex min-h-screen w-full items-center justify-center px-4 py-10">
      <Card className="relative w-full max-w-md overflow-hidden">
        <div
          aria-hidden="true"
          className="glass-gradient-flow absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-sky-400 via-indigo-400 to-cyan-300"
        />
        <CardHeader className="items-center space-y-2 text-center">
          <Skeleton className="size-11 rounded-xl" />
          <Skeleton className="h-6 w-44" />
          <Skeleton className="h-3.5 w-60" />
        </CardHeader>
        <CardContent className="space-y-4">
          {Array.from({ length: fields }).map((_, index) => (
            <div key={index} className="flex flex-col gap-1.5">
              <Skeleton className="h-3.5 w-20" />
              <Skeleton className="h-9 w-full" />
            </div>
          ))}
          <Skeleton className="h-10 w-full" />
          <Skeleton className="mx-auto h-3.5 w-40" />
        </CardContent>
      </Card>
    </div>
  );
}
