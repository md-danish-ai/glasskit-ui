import type { Metadata } from "next";
import "./globals.css";
import "../styles/glass-transitions.css";
import "../styles/glass-customizer.css";
import { SITE_CONFIG } from "@config/site";
import { AppProviders } from "@providers/app-providers";
import { ThemeShell } from "@components/shared/theme-shell";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: SITE_CONFIG.title,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [...SITE_CONFIG.keywords],
  openGraph: {
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className="h-full antialiased glass-tone-light"
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <AppProviders>
          <ThemeShell>{children}</ThemeShell>
        </AppProviders>
      </body>
    </html>
  );
}
