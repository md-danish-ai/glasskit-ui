export const ROLE_OPTIONS = [
  { value: "design-engineer", label: "Design Engineer" },
  { value: "frontend-lead", label: "Frontend Lead" },
  { value: "product-designer", label: "Product Designer" },
  { value: "fullstack", label: "Fullstack Developer" },
] as const;

export const FRAMEWORK_OPTIONS = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Tailwind CSS v4",
  "Radix UI",
  "Recharts v3",
] as const;

export const PRIORITY_OPTIONS = [
  { value: "low", label: "Low — Minor visual polish" },
  { value: "medium", label: "Medium — Component enhancement" },
  { value: "high", label: "High — Accessibility or blocker" },
] as const;
