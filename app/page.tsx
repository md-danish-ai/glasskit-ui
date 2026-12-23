import type { Metadata } from "next";
import { DashboardFeature } from "@features/dashboard/dashboard-feature";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Live glassmorphism dashboard showcasing KPI cards and 14 Recharts visualizations synced to styles/glass-customizer.css.",
};

export default function HomePage() {
  return <DashboardFeature />;
}
