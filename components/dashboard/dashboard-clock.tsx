"use client";

import { useEffect, useState } from "react";
import { DashboardIcon } from "./dashboard-icons";

export function DashboardClock() {
  const [label, setLabel] = useState("");

  useEffect(() => {
    function tick() {
      setLabel(
        new Intl.DateTimeFormat("en-US", {
          month: "numeric",
          day: "numeric",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(new Date()),
      );
    }
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="flex items-center gap-1.5">
      <DashboardIcon name="schedule" size={16} className="shrink-0 text-white/90" />
      {label}
    </span>
  );
}
