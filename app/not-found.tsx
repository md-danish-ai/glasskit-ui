"use client";

import Link from "next/link";
import { ArrowLeftIcon, CompassIcon, HomeIcon } from "lucide-react";
import { Button } from "@ui/button";
import { Card, CardContent } from "@ui/card";
import { useGlassTheme } from "@hooks/use-glass-theme";

export default function NotFound() {
  const { backdrop } = useGlassTheme();

  return (
    <div className="fixed inset-0 z-50 flex min-h-screen w-full items-center justify-center px-4 py-12">
      <div
        className="glass-backdrop pointer-events-none"
        data-theme={backdrop}
        aria-hidden="true"
      />
      <Card className="relative z-10 w-full max-w-lg overflow-hidden p-2 text-center">
        <div
          aria-hidden="true"
          className="glass-gradient-flow absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-sky-400 via-indigo-400 to-cyan-300"
        />
        <CardContent className="flex flex-col items-center gap-4 py-10">
          <div className="flex size-12 items-center justify-center rounded-2xl border border-white/25 bg-white/15 shadow-sm">
            <CompassIcon className="size-5" />
          </div>
          <div className="space-y-1.5">
            <h1 className="glass-gradient-flow bg-linear-to-r from-sky-300 via-indigo-300 to-cyan-200 bg-clip-text text-6xl font-bold tracking-tight text-transparent">
              404
            </h1>
            <h2 className="text-xl font-semibold tracking-tight">Page not found</h2>
            <p className="mx-auto max-w-sm text-sm opacity-75">
              The route you requested does not exist or may have been moved in glasskit-ui.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            <Button asChild>
              <Link href="/dashboard">
                <HomeIcon className="size-4" />
                Back to Dashboard
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/">
                <ArrowLeftIcon className="size-4" />
                Sign In
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
