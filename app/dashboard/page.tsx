import type { Metadata } from "next";
import { DashboardFeature } from "@features/dashboard/dashboard-feature";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "KPI cards and 14 Recharts visualizations themed live with glasskit-ui glassmorphism tokens.",
};

export default function DashboardPage() {
  return <DashboardFeature />;
}
