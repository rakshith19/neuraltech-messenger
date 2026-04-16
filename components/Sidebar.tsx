"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Aperture,
  BarChart3,
  Bot,
  Brain,
  Calendar,
  ChevronDown,
  ChevronRight,
  Home,
  Menu,
  MessageSquare,
  PanelLeftClose,
  Settings,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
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
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* Nav config                                                                  */
/* -------------------------------------------------------------------------- */

type ChatChild = { label: string; href: string; icon: LucideIcon };

const CHAT_BOTS_CHILDREN: ChatChild[] = [
  { label: "ChatGPT-4", href: "/chat-bots/chatgpt-4", icon: Brain },
  { label: "Poe", href: "/chat-bots/poe", icon: MessageSquare },
  { label: "OpenBot", href: "/chat-bots/openbot", icon: Bot },
  { label: "LuminarAI", href: "/chat-bots/luminarai", icon: Aperture },
];

/**
 * Total fixed width of the sidebar (card + outer padding).
 * Layout: offset main content by this value when the rail is open.
 */
export const SIDEBAR_WIDTHS = { collapsed: 76, expanded: 272 } as const;

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [breakpoint]);

  return isMobile;
}

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/* -------------------------------------------------------------------------- */
/* Logo (metallic-style mark)                                                  */
/* -------------------------------------------------------------------------- */

function BrandMark({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex size-11 shrink-0 items-center justify-center rounded-full shadow-md ring-2 ring-white",
        className,
      )}
      aria-hidden
    >
      <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_180deg_at_50%_50%,#d4d4d8_0deg,#fafafa_90deg,#a1a1aa_180deg,#e4e4e7_270deg,#71717a_360deg)]" />
      <div className="absolute inset-[3px] grid grid-cols-2 grid-rows-2 overflow-hidden rounded-full">
        <span className="bg-gradient-to-br from-zinc-500/90 to-zinc-300/70" />
        <span className="bg-gradient-to-bl from-zinc-400/80 to-zinc-200/60" />
        <span className="bg-gradient-to-tr from-zinc-300/70 to-zinc-100/80" />
        <span className="bg-gradient-to-tl from-zinc-500/85 to-zinc-200/65" />
      </div>
      <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/50 to-transparent opacity-60" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Sidebar                                                                     */
/* -------------------------------------------------------------------------- */

export type SidebarProps = {
  className?: string;
};

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname() ?? "/";
  const isMobile = useIsMobile();
  const [expanded, setExpanded] = React.useState(true);
  const [chatOpen, setChatOpen] = React.useState(() =>
    CHAT_BOTS_CHILDREN.some((c) => isActivePath(pathname, c.href)),
  );

  React.useEffect(() => {
    if (isMobile) setExpanded(false);
  }, [isMobile]);

  React.useEffect(() => {
    if (CHAT_BOTS_CHILDREN.some((c) => isActivePath(pathname, c.href))) {
      setChatOpen(true);
    }
  }, [pathname]);

  const rail = expanded ? SIDEBAR_WIDTHS.expanded : SIDEBAR_WIDTHS.collapsed;

  return (
    <TooltipProvider delayDuration={180}>
      {isMobile && expanded ? (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-zinc-900/20 backdrop-blur-[2px] transition-opacity duration-200 md:hidden"
          aria-label="Close sidebar"
          onClick={() => setExpanded(false)}
        />
      ) : null}

      <aside
        style={{ width: rail }}
        className={cn(
          "fixed left-0 top-0 z-40 flex h-screen flex-col bg-zinc-100/90 p-2.5 transition-[width] duration-200 ease-out",
          className,
        )}
        aria-label="Application sidebar"
      >
        <div
          className={cn(
            "flex min-h-0 flex-1 flex-col overflow-hidden rounded-[1.65rem] bg-white shadow-[0_18px_50px_-24px_rgba(15,23,42,0.18)] ring-1 ring-zinc-200/60",
            !expanded && "rounded-[1.35rem]",
          )}
        >
          {/* Header */}
          <div
            className={cn(
              "flex shrink-0 items-center gap-3 px-4 pb-2 pt-5",
              !expanded && "flex-col px-2 pt-4",
            )}
          >
            <BrandMark className={cn(!expanded && "size-10")} />
            {expanded ? (
              <div className="min-w-0 flex-1">
                <p className="truncate text-[15px] font-semibold tracking-tight text-zinc-900">
                  Acme
                </p>
                <p className="truncate text-xs font-medium text-zinc-400">Workspace</p>
              </div>
            ) : null}
          </div>

          <nav
            className={cn(
              "flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-2 pb-3 pt-1",
              expanded ? "px-3" : "px-2",
            )}
          >
            <NavLink
              href="/"
              label="Home"
              icon={Home}
              pathname={pathname}
              expanded={expanded}
            />
            <NavLink
              href="/insights"
              label="Insights"
              icon={BarChart3}
              pathname={pathname}
              expanded={expanded}
            />

            {expanded ? (
              <Collapsible open={chatOpen} onOpenChange={setChatOpen}>
                <CollapsibleTrigger asChild>
                  <button
                    type="button"
                    className={cn(
                      "group flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-[15px] font-semibold text-zinc-800 outline-none transition-all duration-200",
                      "hover:bg-zinc-50/90",
                      CHAT_BOTS_CHILDREN.some((c) => isActivePath(pathname, c.href)) &&
                        "text-zinc-900",
                    )}
                    aria-expanded={chatOpen}
                    aria-controls="sidebar-chat-bots-panel"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center text-zinc-500 transition-colors group-hover:text-zinc-700">
                      <Bot className="size-[20px] stroke-[1.5]" strokeWidth={1.75} aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1 truncate">Chat Bots</span>
                    <span className="flex shrink-0 items-center gap-2">
                      <span
                        className="rounded-md bg-emerald-100/90 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-emerald-800"
                        title="Connected bots"
                      >
                        {CHAT_BOTS_CHILDREN.length}
                      </span>
                      <ChevronDown
                        className={cn(
                          "size-4 shrink-0 text-zinc-400 transition-transform duration-200",
                          chatOpen && "-rotate-180",
                        )}
                        aria-hidden
                      />
                    </span>
                  </button>
                </CollapsibleTrigger>
                <CollapsibleContent
                  id="sidebar-chat-bots-panel"
                  className="overflow-hidden transition-[max-height] duration-200 ease-out data-[state=closed]:max-h-0 data-[state=open]:max-h-80"
                >
                  <TreeChildList>
                    {CHAT_BOTS_CHILDREN.map((item) => (
                      <li key={item.href} className="relative">
                        <TreeConnector />
                        <SubNavLink href={item.href} label={item.label} pathname={pathname} />
                      </li>
                    ))}
                  </TreeChildList>
                </CollapsibleContent>
              </Collapsible>
            ) : (
              <ChatBotsCollapsedMenu pathname={pathname} />
            )}

            <NavLink
              href="/schedule"
              label="Schedule"
              icon={Calendar}
              pathname={pathname}
              expanded={expanded}
            />
            <NavLink
              href="/nfts"
              label="NFTs"
              icon={Sparkles}
              pathname={pathname}
              expanded={expanded}
            />
            <NavLink
              href="/settings"
              label="Settings"
              icon={Settings}
              pathname={pathname}
              expanded={expanded}
            />
          </nav>

          <div className="shrink-0 border-t border-zinc-100 px-2 py-2">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="w-full rounded-xl text-zinc-400 hover:bg-zinc-50 hover:text-zinc-800"
              onClick={() => setExpanded((e) => !e)}
              aria-label={expanded ? "Collapse sidebar" : "Expand sidebar"}
              aria-expanded={expanded}
            >
              {expanded ? (
                <PanelLeftClose className="size-4" />
              ) : (
                <ChevronRight className="size-4" />
              )}
            </Button>
          </div>
        </div>
      </aside>

      {isMobile && !expanded ? (
        <Button
          type="button"
          size="icon"
          variant="outline"
          className="fixed bottom-4 left-3 z-50 h-11 w-11 rounded-full border-zinc-200 bg-white text-zinc-900 shadow-lg shadow-zinc-900/10 ring-1 ring-zinc-100 md:hidden"
          onClick={() => setExpanded(true)}
          aria-label="Open sidebar"
        >
          <Menu className="size-5" />
        </Button>
      ) : null}
    </TooltipProvider>
  );
}

/* -------------------------------------------------------------------------- */
/* Tree layout (rail + elbow)                                                  */
/* -------------------------------------------------------------------------- */

function TreeChildList({ children }: { children: React.ReactNode }) {
  const railLeft = 30;
  return (
    <div className="relative mt-1 pl-2">
      <div
        className="absolute bottom-2 top-0 w-px bg-zinc-200"
        style={{ left: railLeft }}
        aria-hidden
      />
      <ul className="relative space-y-0.5">{children}</ul>
    </div>
  );
}

function TreeConnector() {
  const railLeft = 30;
  const arm = 14;
  return (
    <span
      className="pointer-events-none absolute top-1/2 h-px -translate-y-1/2 bg-zinc-200"
      style={{ left: railLeft, width: arm }}
      aria-hidden
    />
  );
}

/* -------------------------------------------------------------------------- */
/* NavLink — top-level                                                         */
/* -------------------------------------------------------------------------- */

function NavLink({
  href,
  label,
  icon: Icon,
  pathname,
  expanded,
}: {
  href: string;
  label: string;
  icon: LucideIcon;
  pathname: string;
  expanded: boolean;
}) {
  const active = isActivePath(pathname, href);

  const inner = (
    <Link
      href={href}
      className={cn(
        "group flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-[15px] font-medium transition-all duration-200",
        active
          ? "bg-white text-zinc-900 shadow-[0_10px_28px_-16px_rgba(15,23,42,0.35)] ring-1 ring-zinc-100"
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
        <Icon className="size-[20px] stroke-[1.5]" strokeWidth={1.75} aria-hidden />
      </span>
      {expanded ? <span className="min-w-0 flex-1 truncate">{label}</span> : null}
    </Link>
  );

  if (!expanded) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>{inner}</TooltipTrigger>
        <TooltipContent
          side="right"
          className="border-zinc-200 bg-white text-zinc-900 shadow-lg"
        >
          {label}
        </TooltipContent>
      </Tooltip>
    );
  }

  return inner;
}

/* -------------------------------------------------------------------------- */
/* SubNavLink — child row (pill active)                                       */
/* -------------------------------------------------------------------------- */

function SubNavLink({
  href,
  label,
  pathname,
}: {
  href: string;
  label: string;
  pathname: string;
}) {
  const active = isActivePath(pathname, href);
  return (
    <Link
      href={href}
      className={cn(
        "relative z-[1] ml-[44px] block rounded-full px-3 py-2 text-[13px] font-medium transition-all duration-200",
        active
          ? "bg-white text-zinc-900 shadow-[0_8px_22px_-14px_rgba(15,23,42,0.4)] ring-1 ring-zinc-100"
          : "text-zinc-500 hover:bg-zinc-50/80 hover:text-zinc-800",
      )}
      aria-current={active ? "page" : undefined}
    >
      <span className="block truncate">{label}</span>
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/* Chat Bots — collapsed rail                                                  */
/* -------------------------------------------------------------------------- */

function ChatBotsCollapsedMenu({ pathname }: { pathname: string }) {
  const groupActive = CHAT_BOTS_CHILDREN.some((c) => isActivePath(pathname, c.href));

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          title="Chat Bots"
          className={cn(
            "flex w-full items-center justify-center rounded-2xl p-2.5 text-zinc-500 outline-none transition-all duration-200 hover:bg-zinc-50 hover:text-zinc-800",
            groupActive &&
              "bg-white text-zinc-900 shadow-[0_8px_22px_-14px_rgba(15,23,42,0.35)] ring-1 ring-zinc-100",
          )}
          aria-label="Chat Bots menu"
          aria-haspopup="menu"
        >
          <Bot className="size-[20px] stroke-[1.5]" strokeWidth={1.75} aria-hidden />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="right"
        align="start"
        sideOffset={12}
        className="w-52 rounded-2xl border-zinc-200 bg-white p-1.5 text-zinc-900 shadow-xl shadow-zinc-900/10 backdrop-blur-0"
      >
        <div className="px-2.5 py-2 text-[11px] font-semibold uppercase tracking-wide text-zinc-400">
          Chat Bots
        </div>
        {CHAT_BOTS_CHILDREN.map((item) => {
          const Icon = item.icon;
          const active = isActivePath(pathname, item.href);
          return (
            <DropdownMenuItem
              key={item.href}
              asChild
              className="cursor-pointer rounded-xl focus:bg-zinc-50 data-[highlighted]:bg-zinc-50"
            >
              <Link
                href={item.href}
                className={cn(
                  "flex cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm text-zinc-700",
                  active && "bg-zinc-50 font-medium text-zinc-900",
                )}
              >
                <Icon className="size-4 text-zinc-500" strokeWidth={1.75} />
                {item.label}
              </Link>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
