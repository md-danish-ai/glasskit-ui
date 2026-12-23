"use client";

import { CheckIcon, CopyIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ui/tabs";
import { useClipboard } from "@hooks/use-clipboard";

export function CodePreview({ code, children }: { code: string; children: React.ReactNode }) {
  const { copied, copy } = useClipboard();

  const handleCopy = async () => {
    const ok = await copy(code);
    if (ok) {
      toast.success("Copied snippet to clipboard");
    } else {
      toast.error("Unable to copy automatically");
    }
  };

  return (
    <Tabs defaultValue="preview" className="w-full">
      <div className="flex items-center justify-between gap-2 mb-3">
        <TabsList className="h-8">
          <TabsTrigger value="preview" className="px-3 text-xs">
            Preview
          </TabsTrigger>
          <TabsTrigger value="code" className="px-3 text-xs">
            Code
          </TabsTrigger>
        </TabsList>
        <Button
          variant="outline"
          size="sm"
          className="h-8 gap-1.5 text-xs"
          onClick={handleCopy}
          aria-label="Copy code snippet"
        >
          {copied ? (
            <CheckIcon className="size-3.5 text-emerald-500" />
          ) : (
            <CopyIcon className="size-3.5" />
          )}
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
      <TabsContent value="preview" className="mt-0">
        {children}
      </TabsContent>
      <TabsContent value="code" className="mt-0">
        <pre className="max-h-64 overflow-auto rounded-lg border border-white/20 bg-black/70 p-3 font-mono text-xs leading-relaxed text-sky-100">
          {code}
        </pre>
      </TabsContent>
    </Tabs>
  );
}
