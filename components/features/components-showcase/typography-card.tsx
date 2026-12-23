import { GlassSectionCard } from "@ui-cards/glass-section-card";

export function TypographyCard() {
  return (
    <GlassSectionCard
      title="Typography"
      description="Complete Tailwind CSS heading, body, code, blockquote, and list scale tuned for glass readability."
    >
      <div className="space-y-4">
        <h1 className="scroll-m-20 text-3xl font-extrabold tracking-tight lg:text-4xl">
          Heading H1 — Glassmorphism Design System
        </h1>
        <h2 className="scroll-m-20 border-b border-white/20 pb-2 text-2xl font-semibold tracking-tight">
          Heading H2 — Single Master Token File
        </h2>
        <h3 className="scroll-m-20 text-xl font-semibold tracking-tight">
          Heading H3 — Live Backdrop Refraction
        </h3>
        <h4 className="scroll-m-20 text-lg font-semibold tracking-tight">
          Heading H4 — Consistent Surface Hierarchy
        </h4>
        <p className="text-base leading-7 opacity-85">
          Lead paragraph: Every surface reads live custom properties from{" "}
          <code className="relative rounded border border-white/20 bg-white/10 px-1.5 py-0.5 font-mono text-sm">
            styles/glass-customizer.css
          </code>{" "}
          and adapts ink contrast across both light and dark backdrop themes.
        </p>
        <blockquote className="border-l-2 border-white/40 pl-4 italic text-sm opacity-80">
          &ldquo;Clarity and contrast matter more than blur strength — frosted UI should feel calm,
          not noisy.&rdquo;
        </blockquote>
        <ul className="list-disc space-y-1 pl-6 text-sm opacity-85">
          <li>
            Large: <span className="text-base font-semibold">High-emphasis card metric title</span>
          </li>
          <li>
            Small:{" "}
            <span className="text-xs font-medium leading-none">Form label &amp; toolbar text</span>
          </li>
          <li>
            Muted: <span className="text-xs opacity-60">Helper descriptions &amp; timestamps</span>
          </li>
        </ul>
      </div>
    </GlassSectionCard>
  );
}
