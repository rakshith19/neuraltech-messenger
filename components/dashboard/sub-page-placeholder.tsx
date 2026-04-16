function titleCase(slug: string) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function SubPagePlaceholder({
  section,
  action,
}: {
  section: string;
  action: string;
}) {
  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-zinc-200/60 bg-white p-8 shadow-[0_20px_50px_-28px_rgba(15,23,42,0.1)]">
      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
        {titleCase(section)}
      </p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900">
        {titleCase(action)}
      </h1>
      <p className="mt-3 text-sm text-zinc-500">
        This screen is a placeholder. Connect your API or forms here when you are
        ready.
      </p>
    </div>
  );
}
