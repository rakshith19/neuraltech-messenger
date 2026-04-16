import Link from "next/link";
import { DashboardIcon } from "./dashboard-icons";

const quickLinks = [
  {
    title: "Send template",
    desc: "Broadcast WhatsApp templates",
    href: "/dashboard/templates/display",
    icon: "description" as const,
  },
  {
    title: "Campaign",
    desc: "Create a new campaign",
    href: "/dashboard/campaign/create",
    icon: "campaign" as const,
  },
  {
    title: "Reports",
    desc: "Summary & downloads",
    href: "/dashboard/report/summary",
    icon: "assessment" as const,
  },
  {
    title: "Settings",
    desc: "Dark mode & help",
    href: "/dashboard/settings/darkmode",
    icon: "settings" as const,
  },
];

export function DashboardHomeView() {
  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
          Dashboard
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-zinc-500 md:text-base">
          Welcome back. Pick a quick action below or use the sidebar to open any
          section of Bot Services.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Credits", value: "1.9", hint: "Wallet balance" },
          { label: "Templates sent", value: "2,450", hint: "Last 30 days" },
          { label: "Active chats", value: "12", hint: "Live now" },
          { label: "Queue", value: "3", hint: "Pending approval" },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-3xl border border-zinc-200/60 bg-white p-5 shadow-[0_20px_50px_-28px_rgba(15,23,42,0.1)]"
          >
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              {card.label}
            </p>
            <p className="mt-2 text-2xl font-bold tabular-nums tracking-tight text-zinc-900">
              {card.value}
            </p>
            <p className="mt-1 text-xs text-zinc-500">{card.hint}</p>
          </div>
        ))}
      </div>

      <div>
        <h2 className="text-lg font-semibold text-zinc-900">Quick actions</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {quickLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-4 rounded-3xl border border-zinc-200/60 bg-white p-4 shadow-[0_12px_36px_-22px_rgba(15,23,42,0.1)] transition hover:border-zinc-300/90 hover:shadow-[0_16px_40px_-22px_rgba(15,23,42,0.12)]"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-zinc-50 to-white text-zinc-600 ring-1 ring-zinc-200/80 transition group-hover:bg-zinc-100 group-hover:text-zinc-900">
                <DashboardIcon name={item.icon} size={24} />
              </span>
              <div className="min-w-0">
                <p className="font-semibold text-zinc-900">{item.title}</p>
                <p className="text-sm text-zinc-500">{item.desc}</p>
              </div>
              <span className="ml-auto text-zinc-300 transition group-hover:text-zinc-500">
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
