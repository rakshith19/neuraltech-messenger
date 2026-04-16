"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { DASHBOARD_NAV, type NavGroup } from "@/lib/dashboard-nav";
import { DashboardIcon } from "./dashboard-icons";
import { useSidebarLayout } from "./sidebar-layout-context";

const RAIL_LEFT = 30;
/** Horizontal run from spine to link (inside curved elbow). */
const TREE_ARM = 12;
/** Rounded corner radius for the elbow (matches reference tree curves). */
const TREE_CURVE = 12;

function isGroupActive(pathname: string, group: NavGroup) {
  return pathname === group.prefix || pathname.startsWith(`${group.prefix}/`);
}

function isChildActive(pathname: string, href: string) {
  return pathname === href;
}

function TreeChildList({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mt-1 pl-2">
      {/* Short spine into parent row (connects tree to group trigger). */}
      <span
        className="pointer-events-none absolute w-px bg-[#e0e0e5]"
        style={{ left: RAIL_LEFT, top: -6, height: 6 }}
        aria-hidden
      />
      <ul className="relative space-y-0.5">{children}</ul>
    </div>
  );
}

/** Curved “└” branch: vertical spine + rounded bottom-left elbow into the row. */
function TreeBranch({ isLast }: { isLast: boolean }) {
  return (
    <>
      <span
        className="pointer-events-none absolute w-px bg-[#e0e0e5]"
        style={{
          left: RAIL_LEFT,
          top: 0,
          bottom: isLast ? "50%" : 0,
        }}
        aria-hidden
      />
      <span
        className="pointer-events-none absolute top-1/2 box-border -translate-y-1/2 border-solid border-[#e0e0e5] bg-transparent"
        style={{
          left: RAIL_LEFT,
          width: TREE_ARM + TREE_CURVE,
          height: TREE_CURVE + 6,
          borderLeftWidth: 1,
          borderBottomWidth: 1,
          borderBottomLeftRadius: TREE_CURVE,
        }}
        aria-hidden
      />
    </>
  );
}

const leafActive =
  "bg-white text-zinc-900 shadow-[0_12px_32px_-18px_rgba(15,23,42,0.14)] ring-1 ring-zinc-200/70";
const childActive =
  "bg-white text-zinc-900 shadow-[0_10px_28px_-16px_rgba(15,23,42,0.12)] ring-1 ring-zinc-200/70";

function WithTooltip({
  collapsed,
  label,
  children,
}: {
  collapsed: boolean;
  label: string;
  children: React.ReactNode;
}) {
  if (!collapsed) return <>{children}</>;
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent
        side="right"
        className="border-zinc-200 bg-white text-zinc-900 shadow-lg"
      >
        {label}
      </TooltipContent>
    </Tooltip>
  );
}

export function DashboardSidebar() {
  const pathname = usePathname();
  const { collapsed, setCollapsed, asideWidth } = useSidebarLayout();
  const [open, setOpen] = useState<Record<string, boolean>>({});

  const setGroupOpen = useCallback((id: string, value: boolean) => {
    setOpen((prev) => ({ ...prev, [id]: value }));
  }, []);

  useEffect(() => {
    const next: Record<string, boolean> = {};
    for (const item of DASHBOARD_NAV) {
      if (item.kind === "group" && isGroupActive(pathname, item)) {
        next[item.id] = true;
      }
    }
    setOpen((prev) => ({ ...prev, ...next }));
  }, [pathname]);

  return (
    <aside
      style={{ width: asideWidth }}
      className={cn(
        "fixed left-0 top-0 z-40 flex h-screen flex-col bg-[#e1e3e8] p-2.5 transition-[width] duration-300 ease-out",
      )}
      aria-label="Main navigation"
    >
      <div
        className={cn(
          "flex min-h-0 flex-1 flex-col overflow-hidden rounded-[1.65rem] bg-white shadow-[0_20px_50px_-28px_rgba(15,23,42,0.12)] ring-1 ring-zinc-200/50",
          collapsed && "rounded-[1.35rem]",
        )}
      >
        <nav
          className={cn(
            "min-h-0 flex-1 space-y-0.5 overflow-y-auto px-2 pb-3 pt-3 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
            !collapsed && "px-3",
          )}
          aria-label="Dashboard sections"
        >
          {DASHBOARD_NAV.map((item) => {
            if (item.kind === "leaf") {
              const active = item.href !== "#" && pathname === item.href;

              if (item.href === "#") {
                const inner = (
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className={cn(
                      "flex w-full items-center rounded-2xl text-zinc-500 transition-all duration-200 hover:bg-zinc-50/90 hover:text-zinc-700",
                      collapsed ? "justify-center p-2.5" : "gap-3 px-3 py-2.5",
                    )}
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center text-zinc-400">
                      <DashboardIcon name={item.icon} size={20} />
                    </span>
                    {!collapsed ? (
                      <>
                        <span className="flex-1 text-left text-[15px] font-medium">
                          {item.label}
                        </span>
                        <span className="rounded-md bg-[#ffdcd1] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#9a3412]">
                          Soon
                        </span>
                      </>
                    ) : null}
                  </a>
                );
                return (
                  <div key={item.label}>
                    <WithTooltip collapsed={collapsed} label={`${item.label} (soon)`}>
                      {inner}
                    </WithTooltip>
                  </div>
                );
              }

              const inner = (
                <Link
                  href={item.href}
                  className={cn(
                    "group flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-[15px] font-medium transition-all duration-200 active:scale-[0.99]",
                    collapsed && "justify-center px-2",
                    active
                      ? leafActive
                      : "text-zinc-600 hover:bg-zinc-50/90 hover:text-zinc-900",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center transition-colors",
                      active ? "text-zinc-900" : "text-zinc-500 group-hover:text-zinc-700",
                    )}
                  >
                    <DashboardIcon name={item.icon} size={20} />
                  </span>
                  {!collapsed ? (
                    <span className="relative z-[1] min-w-0 flex-1 truncate">{item.label}</span>
                  ) : null}
                </Link>
              );

              return (
                <div key={item.href}>
                  <WithTooltip collapsed={collapsed} label={item.label}>
                    {inner}
                  </WithTooltip>
                </div>
              );
            }

            const group = item as NavGroup;
            const groupActive = isGroupActive(pathname, group);
            const expanded = open[group.id] ?? groupActive;

            if (collapsed) {
              return (
                <DropdownMenu key={group.id}>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      title={group.label}
                      className={cn(
                        "flex w-full items-center justify-center rounded-2xl p-2.5 text-zinc-500 outline-none transition-all duration-200 hover:bg-zinc-50 hover:text-zinc-800",
                        groupActive &&
                          "bg-white text-zinc-900 shadow-[0_8px_22px_-14px_rgba(15,23,42,0.35)] ring-1 ring-zinc-100",
                      )}
                      aria-label={group.label}
                      aria-haspopup="menu"
                    >
                      <span className="flex size-9 items-center justify-center">
                        <DashboardIcon name={group.icon} size={20} />
                      </span>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    side="right"
                    align="start"
                    sideOffset={12}
                    className="w-56 rounded-2xl border-zinc-200 bg-white p-1.5 text-zinc-900 shadow-xl shadow-zinc-900/10 backdrop-blur-0"
                  >
                    <div className="px-2.5 py-2 text-[11px] font-semibold uppercase tracking-wide text-zinc-400">
                      {group.label}
                    </div>
                    {group.children.map((child) => {
                      const href = `${group.prefix}/${child.slug}`;
                      const childActive = isChildActive(pathname, href);
                      return (
                        <DropdownMenuItem
                          key={child.slug}
                          asChild
                          className="cursor-pointer rounded-xl focus:bg-zinc-50 data-[highlighted]:bg-zinc-50"
                        >
                          <Link
                            href={href}
                            className={cn(
                              "flex cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm text-zinc-700",
                              childActive && "bg-zinc-50 font-medium text-zinc-900",
                            )}
                          >
                            <DashboardIcon
                              name={child.icon}
                              size={16}
                              className="text-zinc-500"
                            />
                            {child.label}
                          </Link>
                        </DropdownMenuItem>
                      );
                    })}
                  </DropdownMenuContent>
                </DropdownMenu>
              );
            }

            return (
              <Collapsible
                key={group.id}
                open={expanded}
                onOpenChange={(v) => setGroupOpen(group.id, v)}
              >
                <CollapsibleTrigger asChild>
                  <button
                    type="button"
                    className={cn(
                      "group flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-[15px] font-semibold text-zinc-800 outline-none transition-all duration-200 hover:bg-zinc-50/90",
                      groupActive && "text-zinc-900",
                    )}
                    aria-expanded={expanded}
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center text-zinc-500 transition-colors group-hover:text-zinc-700">
                      <DashboardIcon
                        name={group.icon}
                        size={20}
                        filled={group.id === "templates" && groupActive}
                      />
                    </span>
                    <span className="relative z-[1] min-w-0 flex-1 truncate">{group.label}</span>
                    <span className="flex shrink-0 items-center gap-2">
                      <span
                        className="rounded-md bg-[#d4f4e2] px-2 py-0.5 text-[11px] font-semibold tabular-nums text-[#166534]"
                        title="Items in this section"
                      >
                        {group.children.length}
                      </span>
                      <span
                        className={cn(
                          "flex size-8 shrink-0 items-center justify-center rounded-xl border border-zinc-200/90 bg-zinc-50 text-zinc-400 transition-transform duration-200",
                          expanded && "-rotate-180",
                        )}
                      >
                        <DashboardIcon name="chevron_down" size={16} />
                      </span>
                    </span>
                  </button>
                </CollapsibleTrigger>
                <CollapsibleContent className="overflow-hidden transition-[max-height] duration-200 ease-out data-[state=closed]:max-h-0 data-[state=open]:max-h-[min(80vh,1200px)]">
                  <TreeChildList>
                    {group.children.map((child, index, arr) => {
                      const href = `${group.prefix}/${child.slug}`;
                      const cActive = isChildActive(pathname, href);
                      const isLast = index === arr.length - 1;
                      return (
                        <li
                          key={child.slug}
                          className="relative"
                          style={{
                            paddingLeft: RAIL_LEFT + TREE_ARM + TREE_CURVE + 8,
                          }}
                        >
                          <TreeBranch isLast={isLast} />
                          <Link
                            href={href}
                            className={cn(
                              "relative z-[1] flex items-center gap-2 rounded-full px-3 py-2 text-left text-[13px] font-medium transition-all duration-200 active:scale-[0.99]",
                              cActive
                                ? childActive
                                : "text-zinc-500 hover:bg-zinc-50/80 hover:text-zinc-800",
                            )}
                            aria-current={cActive ? "page" : undefined}
                          >
                            <span className="flex size-7 shrink-0 items-center justify-center text-zinc-400">
                              <DashboardIcon name={child.icon} size={15} />
                            </span>
                            <span className="min-w-0 flex-1 leading-snug">{child.label}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </TreeChildList>
                </CollapsibleContent>
              </Collapsible>
            );
          })}
        </nav>

        <div
          className={cn(
            "shrink-0 border-t border-zinc-100 px-2 py-2",
            collapsed ? "flex flex-col items-center gap-2" : "space-y-2",
          )}
        >
          {!collapsed ? (
            <div className="flex items-center gap-2 rounded-2xl bg-zinc-50/90 px-2 py-2 ring-1 ring-zinc-100">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-600 to-zinc-500 text-xs font-bold text-white shadow-sm ring-1 ring-zinc-900/10">
                EA
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-zinc-900">The Living Ledger</p>
                <p className="text-[10px] font-medium text-zinc-500">Enterprise Admin</p>
              </div>
            </div>
          ) : (
            <WithTooltip collapsed={collapsed} label="The Living Ledger">
              <div className="flex size-9 items-center justify-center rounded-xl bg-zinc-100 text-[10px] font-bold text-zinc-700 ring-1 ring-zinc-200/80">
                EA
              </div>
            </WithTooltip>
          )}

          <WithTooltip
            collapsed={collapsed}
            label={collapsed ? "Expand menu" : "Collapse menu"}
          >
            <button
              type="button"
              onClick={() => setCollapsed(!collapsed)}
              className={cn(
                "flex w-full items-center justify-center rounded-2xl border border-zinc-200/80 bg-white p-2 text-zinc-500 shadow-sm transition-all duration-200 hover:bg-zinc-50 hover:text-zinc-900",
              )}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? (
                <DashboardIcon name="chevron_right" size={18} />
              ) : (
                <DashboardIcon name="chevron_left" size={18} />
              )}
            </button>
          </WithTooltip>
        </div>
      </div>
    </aside>
  );
}
