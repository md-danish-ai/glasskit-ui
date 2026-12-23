"use client";

import * as React from "react";
import {
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  RotateCcwIcon,
  SaveIcon,
  SparklesIcon,
} from "lucide-react";
import { toast } from "sonner";
import {
  type BackdropTheme,
  DEFAULT_GLASS_CONFIG,
  type GlassConfig,
  generateFullStylesheetCss,
  generateGlassCss,
  hexToRgbTriplet,
  rgbTripletToHex,
} from "./glass-css-generator";
import { BACKDROP_OPTIONS, GLASS_PRESETS, type GlassPreset } from "./glass-presets";
import { Button } from "@ui/button";
import { Badge } from "@ui/badge";
import { Label } from "@ui/label";
import { Slider } from "@ui/slider";
import { Switch } from "@ui/switch";
import { Separator } from "@ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ui/tabs";

type GlassCustomizerToolProps = {
  config: GlassConfig;
  backdrop: BackdropTheme;
  tone: "light" | "dark";
  onConfigChange: (config: GlassConfig) => void;
  onBackdropChange: (backdrop: BackdropTheme) => void;
  onToneChange: (tone: "light" | "dark") => void;
  onApplyPreset: (preset: GlassPreset) => void;
};

export function GlassCustomizerTool({
  config,
  backdrop,
  tone,
  onConfigChange,
  onBackdropChange,
  onToneChange,
  onApplyPreset,
}: GlassCustomizerToolProps) {
  const [copied, setCopied] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [exportMode, setExportMode] = React.useState<"tokens" | "full">("tokens");
  const copiedTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (copiedTimerRef.current !== null) {
        clearTimeout(copiedTimerRef.current);
      }
    };
  }, []);

  const hexColor = React.useMemo(() => rgbTripletToHex(config.rgb), [config.rgb]);
  const generatedCss = React.useMemo(
    () =>
      exportMode === "tokens"
        ? generateGlassCss(config)
        : generateFullStylesheetCss(config),
    [config, exportMode]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedCss);
      setCopied(true);
      toast.success("Copied glass CSS to clipboard");
      if (copiedTimerRef.current !== null) {
        clearTimeout(copiedTimerRef.current);
      }
      copiedTimerRef.current = setTimeout(() => {
        setCopied(false);
        copiedTimerRef.current = null;
      }, 1800);
    } catch {
      toast.error("Unable to copy CSS automatically");
    }
  };

  const handleDownload = () => {
    const fullCss = generateFullStylesheetCss(config);
    const blob = new Blob([fullCss], { type: "text/css;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "glass-customizer.css";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Downloaded glass-customizer.css");
  };

  const handleSaveToFile = async () => {
    setSaving(true);
    try {
      const fullCss = generateFullStylesheetCss(config);
      const res = await fetch("/api/glass-css", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ css: fullCss }),
      });
      const data: { path?: string; bytes?: number; error?: string } | null = await res
        .json()
        .catch(() => null);
      if (!res.ok) {
        toast.error(data?.error ?? "Could not save stylesheet");
      } else {
        toast.success(
          `Saved to ${data?.path ?? "styles/glass-customizer.css"}${
            typeof data?.bytes === "number" ? ` (${data.bytes} bytes)` : ""
          }`
        );
      }
    } catch {
      toast.error("Failed to reach /api/glass-css");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Live Preview Card */}
      <div
        className="relative overflow-hidden rounded-xl border border-white/25 p-5"
        style={{
          background:
            BACKDROP_OPTIONS.find((b) => b.id === backdrop)?.swatch ??
            "linear-gradient(135deg, #38bdf8, #a855f7, #ec4899)",
        }}
      >
        <div
          className="flex flex-col gap-1 p-4 transition-all"
          style={{
            background: `rgba(${config.rgb}, ${config.alpha})`,
            backdropFilter: `blur(${config.blur}px)`,
            WebkitBackdropFilter: `blur(${config.blur}px)`,
            border: `1px solid rgba(${config.rgb}, ${config.outlineAlpha})`,
            borderRadius: `${config.radius}px`,
            boxShadow: config.shadowEnabled
              ? "0 4px 30px rgba(0, 0, 0, 0.12)"
              : "none",
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-white/90">
              Live Surface Preview
            </span>
            <Badge variant="secondary" className="text-[10px]">
              {config.blur}px blur
            </Badge>
          </div>
          <p className="text-sm font-medium text-white">
            rgba({config.rgb}, {config.alpha.toFixed(2)})
          </p>
          <p className="text-xs text-white/75">
            Radius {config.radius}px · Outline {config.outlineAlpha.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Presets */}
      <div className="grid gap-2">
        <div className="flex items-center justify-between">
          <Label className="text-xs uppercase tracking-wider opacity-75">
            Presets
          </Label>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 gap-1 px-2 text-xs"
            onClick={() => {
              onConfigChange(DEFAULT_GLASS_CONFIG);
              onBackdropChange("mesh");
              onToneChange("dark");
              toast.info("Reset to default frosted glass");
            }}
          >
            <RotateCcwIcon className="size-3" />
            Reset
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {GLASS_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => onApplyPreset(preset)}
              className="group flex flex-col items-start gap-0.5 rounded-lg border border-white/20 bg-white/10 p-2.5 text-left transition-all hover:bg-white/20 cursor-pointer"
            >
              <span className="flex items-center gap-1.5 text-xs font-medium">
                <SparklesIcon className="size-3 opacity-75" />
                {preset.name}
              </span>
              <span className="text-[10px] opacity-65 line-clamp-1">
                {preset.description}
              </span>
            </button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Sliders */}
      <div className="grid gap-4">
        <div className="grid gap-2">
          <div className="flex items-center justify-between text-xs">
            <Label>Transparency (Alpha)</Label>
            <span className="font-mono opacity-80">{config.alpha.toFixed(2)}</span>
          </div>
          <Slider
            min={0}
            max={1}
            step={0.01}
            value={[config.alpha]}
            onValueChange={([val]) =>
              onConfigChange({ ...config, alpha: Number(val.toFixed(2)) })
            }
          />
        </div>

        <div className="grid gap-2">
          <div className="flex items-center justify-between text-xs">
            <Label>Blur</Label>
            <span className="font-mono opacity-80">{config.blur}px</span>
          </div>
          <Slider
            min={0}
            max={40}
            step={1}
            value={[config.blur]}
            onValueChange={([val]) => onConfigChange({ ...config, blur: val })}
          />
        </div>

        <div className="grid gap-2">
          <div className="flex items-center justify-between text-xs">
            <Label>Outline Opacity</Label>
            <span className="font-mono opacity-80">
              {config.outlineAlpha.toFixed(2)}
            </span>
          </div>
          <Slider
            min={0}
            max={1}
            step={0.01}
            value={[config.outlineAlpha]}
            onValueChange={([val]) =>
              onConfigChange({ ...config, outlineAlpha: Number(val.toFixed(2)) })
            }
          />
        </div>

        <div className="grid gap-2">
          <div className="flex items-center justify-between text-xs">
            <Label>Border Radius</Label>
            <span className="font-mono opacity-80">{config.radius}px</span>
          </div>
          <Slider
            min={0}
            max={32}
            step={1}
            value={[config.radius]}
            onValueChange={([val]) => onConfigChange({ ...config, radius: val })}
          />
        </div>

        <div className="flex items-center justify-between gap-3">
          <Label htmlFor="glass-tint-color" className="text-xs">
            Glass Tint Color
          </Label>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs opacity-75">
              rgb({config.rgb})
            </span>
            <input
              id="glass-tint-color"
              type="color"
              value={hexColor}
              onChange={(e) =>
                onConfigChange({
                  ...config,
                  rgb: hexToRgbTriplet(e.target.value),
                })
              }
              className="h-8 w-10 cursor-pointer rounded-md border border-white/30 bg-transparent p-0.5"
            />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="grid gap-0.5">
            <Label htmlFor="glass-shadow-switch" className="text-xs">
              Drop Shadow
            </Label>
            <span className="text-[11px] opacity-65">
              0 4px 30px rgba(0, 0, 0, 0.12)
            </span>
          </div>
          <Switch
            id="glass-shadow-switch"
            checked={config.shadowEnabled}
            onCheckedChange={(checked) =>
              onConfigChange({ ...config, shadowEnabled: checked })
            }
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="grid gap-0.5">
            <Label htmlFor="glass-tone-switch" className="text-xs">
              Dark Ink Text (Light Glass)
            </Label>
            <span className="text-[11px] opacity-65">
              Switch foreground contrast for daylight glass
            </span>
          </div>
          <Switch
            id="glass-tone-switch"
            checked={tone === "light"}
            onCheckedChange={(checked) =>
              onToneChange(checked ? "light" : "dark")
            }
          />
        </div>
      </div>

      <Separator />

      {/* Backdrop Switcher */}
      <div className="grid gap-2">
        <Label className="text-xs uppercase tracking-wider opacity-75">
          Backdrop Scene
        </Label>
        <div className="flex flex-wrap gap-2">
          {BACKDROP_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => onBackdropChange(option.id)}
              className={`flex items-center gap-2 rounded-full border px-3 py-1 text-xs transition-all cursor-pointer ${
                backdrop === option.id
                  ? "border-white/80 bg-white/25 font-medium"
                  : "border-white/20 bg-white/10 hover:bg-white/20"
              }`}
            >
              <span
                className="size-3 rounded-full border border-white/40"
                style={{ background: option.swatch }}
              />
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      {/* CSS Export */}
      <div className="grid gap-2.5">
        <div className="flex items-center justify-between">
          <Label className="text-xs uppercase tracking-wider opacity-75">
            Generated CSS
          </Label>
          <Tabs
            value={exportMode}
            onValueChange={(v) => {
              if (v === "tokens" || v === "full") {
                setExportMode(v);
              }
            }}
          >
            <TabsList className="h-7">
              <TabsTrigger value="tokens" className="px-2 py-0.5 text-[11px]">
                Tokens
              </TabsTrigger>
              <TabsTrigger value="full" className="px-2 py-0.5 text-[11px]">
                Full File
              </TabsTrigger>
            </TabsList>
            <TabsContent value="tokens" className="hidden" />
            <TabsContent value="full" className="hidden" />
          </Tabs>
        </div>
        <pre className="max-h-48 overflow-auto rounded-lg border border-white/20 bg-black/45 p-3 font-mono text-[11px] leading-relaxed text-sky-100">
          {generatedCss}
        </pre>

        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" size="sm" onClick={handleCopy}>
            {copied ? (
              <CheckIcon className="size-3.5 text-emerald-400" />
            ) : (
              <CopyIcon className="size-3.5" />
            )}
            {copied ? "Copied!" : "Copy CSS"}
          </Button>
          <Button variant="outline" size="sm" onClick={handleDownload}>
            <DownloadIcon className="size-3.5" />
            Download .css
          </Button>
        </div>

        <Button size="sm" disabled={saving} onClick={handleSaveToFile}>
          <SaveIcon className="size-3.5" />
          {saving ? "Saving..." : "Save to styles/glass-customizer.css (Dev)"}
        </Button>
      </div>
    </div>
  );
}
