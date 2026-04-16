/** Valid /dashboard/[section]/[action] pairs + flat hrefs for nav. */

export type NavChild = { label: string; slug: string; icon: string };

export type NavGroup = {
  kind: "group";
  id: string;
  label: string;
  icon: string;
  prefix: `/${string}`;
  children: NavChild[];
};

export type NavLeaf = {
  kind: "leaf";
  label: string;
  icon: string;
  href: string;
};

export const DASHBOARD_NAV: Array<NavGroup | NavLeaf> = [
  {
    kind: "leaf",
    label: "Dashboard",
    icon: "dashboard",
    href: "/dashboard",
  },
  {
    kind: "group",
    id: "templates",
    label: "Templates",
    icon: "description",
    prefix: "/dashboard/templates",
    children: [
      { label: "Display", slug: "display", icon: "eye" },
      { label: "Create", slug: "create", icon: "add" },
      { label: "Edit", slug: "edit", icon: "edit" },
      { label: "Delete", slug: "delete", icon: "delete" },
    ],
  },
  {
    kind: "group",
    id: "campaign",
    label: "Campaign",
    icon: "campaign",
    prefix: "/dashboard/campaign",
    children: [{ label: "Create", slug: "create", icon: "add" }],
  },
  {
    kind: "group",
    id: "report",
    label: "Report",
    icon: "assessment",
    prefix: "/dashboard/report",
    children: [
      { label: "Summary", slug: "summary", icon: "assessment" },
      { label: "Detailed download", slug: "detailed-download", icon: "download" },
      { label: "Number search", slug: "number-search", icon: "search" },
      { label: "Payments", slug: "payments", icon: "wallet" },
    ],
  },
  { kind: "leaf", label: "Messages", icon: "forum", href: "#" },
  { kind: "leaf", label: "Live Chat", icon: "chat", href: "#" },
  {
    kind: "group",
    id: "schedule",
    label: "Schedule",
    icon: "event",
    prefix: "/dashboard/schedule",
    children: [
      { label: "Display", slug: "display", icon: "eye" },
      { label: "Create", slug: "create", icon: "add" },
      { label: "Delete", slug: "delete", icon: "delete" },
    ],
  },
  {
    kind: "group",
    id: "mis",
    label: "MIS",
    icon: "analytics",
    prefix: "/dashboard/mis",
    children: [
      { label: "WaBa Signal", slug: "waba-signal", icon: "signal" },
      { label: "Logs", slug: "logs", icon: "list" },
      { label: "Recharge", slug: "recharge", icon: "wallet" },
      { label: "Daycount", slug: "daycount", icon: "event" },
    ],
  },
  {
    kind: "group",
    id: "blacklist",
    label: "Black List",
    icon: "block",
    prefix: "/dashboard/blacklist",
    children: [
      { label: "Display", slug: "display", icon: "eye" },
      { label: "Add", slug: "add", icon: "add" },
      { label: "Remove", slug: "remove", icon: "delete" },
    ],
  },
  {
    kind: "group",
    id: "api",
    label: "API",
    icon: "api",
    prefix: "/dashboard/api",
    children: [
      { label: "View", slug: "view", icon: "eye" },
      { label: "Request", slug: "request", icon: "send" },
      { label: "Remove", slug: "remove", icon: "delete" },
    ],
  },
  {
    kind: "group",
    id: "settings",
    label: "Settings",
    icon: "settings",
    prefix: "/dashboard/settings",
    children: [
      { label: "Dark mode", slug: "darkmode", icon: "moon" },
      { label: "Help", slug: "help", icon: "help" },
    ],
  },
];

const SECTION_ACTIONS: Record<string, string[]> = {};
for (const item of DASHBOARD_NAV) {
  if (item.kind === "group") {
    SECTION_ACTIONS[item.prefix.replace("/dashboard/", "")] = item.children.map(
      (c) => c.slug,
    );
  }
}

/** section without leading path, e.g. "templates" */
export function isValidDashboardRoute(section: string, action: string) {
  const actions = SECTION_ACTIONS[section];
  return Boolean(actions?.includes(action));
}

export function allDashboardHrefs(): string[] {
  const hrefs: string[] = [];
  for (const item of DASHBOARD_NAV) {
    if (item.kind === "leaf") {
      if (item.href !== "#") hrefs.push(item.href);
    } else {
      for (const c of item.children) {
        hrefs.push(`${item.prefix}/${c.slug}`);
      }
    }
  }
  return hrefs;
}
