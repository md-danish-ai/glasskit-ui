export const GLASS_MOTION = {
  pageEnterClass: "glass-animate-in",
  shimmerClass: "glass-loader-bar",
  pulseDotClass: "glass-pulse-dot",
  durationFastMs: 140,
  durationBaseMs: 280,
} as const;

export const EASE_GLASS = [0.22, 1, 0.36, 1] as const;

export const SPRING_SNAPPY = {
  type: "spring",
  stiffness: 420,
  damping: 32,
  mass: 0.7,
} as const;

export const SPRING_GENTLE = {
  type: "spring",
  stiffness: 260,
  damping: 28,
  mass: 0.85,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.12,
} as const;

export const MOTION_TIMING = {
  fast: 0.16,
  base: 0.28,
  slow: 0.42,
  stagger: 0.045,
} as const;
