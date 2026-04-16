import type { Metadata } from "next";
import { DashboardHomeView } from "@/components/dashboard/dashboard-home-view";

export const metadata: Metadata = {
  title: "Dashboard — Bot Services",
  description: "Bot Services control center",
};

export default function DashboardIndexPage() {
  return <DashboardHomeView />;
}
