"use client";

import * as React from "react";
import { AnimatePresence, m } from "motion/react";
import {
  EASE_GLASS,
  MOTION_TIMING,
  SPRING_SNAPPY,
  VIEWPORT_ONCE,
} from "@animations/motion-presets";
import { cn } from "@lib/utils";

export function ScrollReveal({
  children,
  className,
  delay = 0,
  offsetY = 16,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  offsetY?: number;
}) {
  return (
    <m.div
      initial={{ opacity: 0, y: offsetY }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: MOTION_TIMING.base,
        delay,
        ease: EASE_GLASS,
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function StaggerGrid({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: MOTION_TIMING.stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <m.div
      variants={{
        hidden: { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: MOTION_TIMING.base,
            ease: EASE_GLASS,
          },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function GlassHover({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <m.div
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.985 }}
      transition={SPRING_SNAPPY}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function PageMotion({
  children,
  routeKey,
  className,
}: {
  children: React.ReactNode;
  routeKey: string;
  className?: string;
}) {
  return (
    <m.div
      key={routeKey}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: MOTION_TIMING.base, ease: EASE_GLASS }}
      className={className}
    >
      {children}
    </m.div>
  );
}

type RippleItem = {
  id: number;
  x: number;
  y: number;
  size: number;
};

export function RippleSurface({
  children,
  className,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}) {
  const [ripples, setRipples] = React.useState<RippleItem[]>([]);
  const nextIdRef = React.useRef(0);

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.4;
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    const id = ++nextIdRef.current;

    setRipples((prev) => [...prev.slice(-2), { id, x, y, size }]);
    onClick?.(event);
  };

  const removeRipple = (id: number) => {
    setRipples((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div
      onClick={handleClick}
      className={cn("relative overflow-hidden", className)}
    >
      {children}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <m.span
            key={ripple.id}
            aria-hidden="true"
            initial={{ scale: 0, opacity: 0.45 }}
            animate={{ scale: 1, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: EASE_GLASS }}
            onAnimationComplete={() => removeRipple(ripple.id)}
            style={{
              left: ripple.x,
              top: ripple.y,
              width: ripple.size,
              height: ripple.size,
            }}
            className="pointer-events-none absolute rounded-full bg-current"
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
