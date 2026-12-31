"use client";

import * as React from "react";
import { m, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { SPRING_SNAPPY } from "@animations/motion-presets";
import { cn } from "@lib/utils";

export function SpotlightSurface({
  children,
  className,
  style,
  onMouseMove,
  ...props
}: React.ComponentProps<"div">) {
  const handleMouseMove = React.useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
      onMouseMove?.(event);
    },
    [onMouseMove]
  );

  return (
    <div
      onMouseMove={handleMouseMove}
      className={cn("glass-spotlight", className)}
      style={style}
      {...props}
    >
      {children}
    </div>
  );
}

export function TiltCard({
  children,
  className,
  disabled = false,
  maxTilt = 4,
}: {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  maxTilt?: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 260, damping: 24, mass: 0.6 });
  const springY = useSpring(rotateY, { stiffness: 260, damping: 24, mass: 0.6 });

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || shouldReduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * maxTilt * 2);
    rotateX.set(-py * maxTilt * 2);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div style={{ perspective: 900 }} className={className}>
      <m.div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          rotateX: springX,
          rotateY: springY,
          transformStyle: "preserve-3d",
        }}
        className="h-full w-full"
      >
        {children}
      </m.div>
    </div>
  );
}

export function CountUpNumber({
  value,
  durationMs = 700,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
}: {
  value: number;
  durationMs?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = React.useState(0);

  React.useEffect(() => {
    if (shouldReduceMotion) return;

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(value * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [value, durationMs, shouldReduceMotion]);

  const shownValue = shouldReduceMotion ? value : displayValue;

  const formatted = shownValue.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span className={cn("tabular-nums", className)}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export function MagneticButton({
  children,
  className,
  strength = 0.22,
  disabled = false,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  disabled?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING_SNAPPY);
  const springY = useSpring(y, SPRING_SNAPPY);

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || shouldReduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <m.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={cn("inline-flex", className)}
    >
      {children}
    </m.div>
  );
}
