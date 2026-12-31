"use client";

import { m } from "motion/react";
import { cn } from "@lib/utils";

export function TextShimmer({ children, className }: { children: string; className?: string }) {
  return (
    <m.span
      animate={{ backgroundPositionX: ["100%", "-100%"] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
      style={{
        backgroundImage:
          "linear-gradient(90deg, color-mix(in srgb, var(--foreground) 45%, transparent) 0%, var(--foreground) 50%, color-mix(in srgb, var(--foreground) 45%, transparent) 100%)",
        backgroundSize: "200% 100%",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
      }}
      className={cn("inline-block text-transparent", className)}
    >
      {children}
    </m.span>
  );
}

export function TypingWave({ className }: { className?: string }) {
  return (
    <div
      className={cn("inline-flex items-center gap-1.5", className)}
      role="status"
      aria-label="Assistant is typing"
    >
      {[0, 1, 2].map((dot) => (
        <m.span
          key={dot}
          animate={{ y: [0, -4, 0], opacity: [0.45, 1, 0.45] }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            delay: dot * 0.14,
            ease: "easeInOut",
          }}
          className="size-1.5 rounded-full bg-current"
        />
      ))}
    </div>
  );
}

export function StreamingCaret({ className }: { className?: string }) {
  return (
    <m.span
      aria-hidden="true"
      animate={{ opacity: [1, 0.15, 1] }}
      transition={{ duration: 0.85, repeat: Infinity, ease: "easeInOut" }}
      className={cn("ml-1 inline-block h-4 w-1.5 rounded-full bg-current align-middle", className)}
    />
  );
}

const WAVE_BAR_SCALES = [
  [0.35, 1, 0.45],
  [0.6, 0.4, 1],
  [0.4, 0.95, 0.3],
  [0.75, 0.35, 0.9],
  [0.45, 0.85, 0.4],
];

export function VoiceWaveform({
  active = true,
  className,
}: {
  active?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn("inline-flex h-5 items-center gap-0.5", className)}
      aria-label={active ? "Listening" : "Voice idle"}
    >
      {WAVE_BAR_SCALES.map((scales, index) => (
        <m.span
          key={index}
          animate={active ? { scaleY: scales } : { scaleY: 0.3 }}
          transition={
            active
              ? {
                  duration: 0.75 + index * 0.08,
                  repeat: Infinity,
                  repeatType: "mirror",
                  ease: "easeInOut",
                }
              : { duration: 0.2 }
          }
          className="h-full w-1 origin-center rounded-full bg-current opacity-85"
        />
      ))}
    </div>
  );
}
