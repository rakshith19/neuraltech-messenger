"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DASHBOARD_NAV } from "@/lib/dashboard-nav";
import { DashboardClock } from "./dashboard-clock";
import { DashboardIcon } from "./dashboard-icons";
import { DashboardMain } from "./dashboard-main";
import { DashboardSidebar } from "./dashboard-sidebar";
import { SidebarLayoutProvider } from "./sidebar-layout-context";

function selectedNavLabel(pathname: string) {
  for (const item of DASHBOARD_NAV) {
    if (item.kind === "leaf" && item.href !== "#" && pathname === item.href) {
      return item.label;
    }
    if (item.kind === "group") {
      for (const child of item.children) {
        const href = `${item.prefix}/${child.slug}`;
        if (pathname === href) return `${item.label} / ${child.label}`;
      }
      if (pathname === item.prefix || pathname.startsWith(`${item.prefix}/`)) {
        return item.label;
      }
    }
  }
  return "Dashboard";
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "/dashboard";
  const currentLabel = selectedNavLabel(pathname);

  return (
    <div className="min-h-screen bg-[#f3f3f5] text-zinc-900 antialiased">
      <header className="fixed right-2.5 top-4 z-50 flex h-16 w-[calc(100%-1.25rem)] items-center justify-between rounded-2xl bg-gradient-to-r from-[#006d2f] via-[#0c8a43] to-[#25d366] px-4 text-white shadow-[0_16px_36px_-18px_rgba(0,109,47,0.55)] md:right-2.5 md:w-[50vw] md:px-6">
        <div className="flex min-w-0 items-center gap-3 md:gap-5">
          <span className="truncate text-base font-semibold tracking-tight text-white md:text-lg">
            Bot Services
          </span>
          <div className="hidden items-center gap-3 text-sm font-medium tracking-tight text-white/85 lg:flex">
            <span className="flex items-center gap-1.5">
              <DashboardIcon
                name="lan"
                size={16}
                className="shrink-0 text-white/90"
              />
              49.37.234.228
            </span>
            <span className="text-white/45">|</span>
            <DashboardClock />
            <span className="text-white/45">|</span>
            <span className="flex items-center gap-1.5 text-white">
              <DashboardIcon
                name="wallet"
                size={16}
                className="shrink-0 text-[#d4f4e2]"
              />
              Credits:{" "}
              <span className="font-semibold tabular-nums text-white">1.9</span>
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="rounded-xl border border-white/30 bg-white/15 px-4 py-1.5 text-sm font-semibold text-white shadow-sm backdrop-blur transition-colors hover:bg-white/25"
          >
            Logout
          </Link>
        </div>
      </header>

      <SidebarLayoutProvider>
        <TooltipProvider delayDuration={250}>
          <DashboardSidebar />
          <DashboardMain selectedLabel={currentLabel}>{children}</DashboardMain>
        </TooltipProvider>
      </SidebarLayoutProvider>
    </div>
  );
}
