import type { Metadata } from "next";
import "./globals.css";
import "../styles/glass-customizer.css";
import { Toaster } from "@ui/sonner";

export const metadata: Metadata = {
  title: "glasskit-ui - Live Glassmorphism Component Workbench",
  description:
    "Next.js App Router showcase and live css.glass theming workbench for shadcn/ui and AI UI components.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased glass-tone-light">
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}
