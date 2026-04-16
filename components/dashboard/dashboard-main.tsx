"use client";

import { useEffect, useState } from "react";
import { useSidebarLayout } from "./sidebar-layout-context";

export function DashboardMain({
  children,
  selectedLabel,
}: {
  children: React.ReactNode;
  selectedLabel: string;
}) {
  const { asideWidth } = useSidebarLayout();
  const [isMdUp, setIsMdUp] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const updateBreakpoint = () => setIsMdUp(mediaQuery.matches);

    updateBreakpoint();
    mediaQuery.addEventListener("change", updateBreakpoint);

    return () => mediaQuery.removeEventListener("change", updateBreakpoint);
  }, []);

  const sectionOffset = 10;

  return (
    <main
      className="flex h-screen min-w-0 flex-1 flex-col overflow-hidden bg-[#e1e3e8] px-2.5 pb-2.5 pt-2.5 transition-[margin] duration-300 ease-out md:px-2.5 md:pb-2.5 md:pt-2.5"
      style={{ marginLeft: asideWidth }}
    >
      <div
        className="fixed top-4 z-40 inline-flex h-16 items-center truncate rounded-2xl bg-white px-6 text-base font-semibold tracking-tight text-zinc-800"
        style={{
          left: asideWidth + sectionOffset,
          right: isMdUp ? "calc(50vw + 30px)" : sectionOffset,
        }}
        aria-label="Current section"
      >
        {selectedLabel}
      </div>

      <div className="min-h-0 flex-1">
        <div className="h-full overflow-y-auto rounded-[1.65rem] bg-white p-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:p-6">
          {children}
        </div>
      </div>
    </main>
  );
}
