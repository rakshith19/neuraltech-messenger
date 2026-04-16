import { notFound } from "next/navigation";
import { DarkModeSettings } from "@/components/dashboard/dark-mode-settings";
import { SendTemplateView } from "@/components/dashboard/send-template-view";
import { SubPagePlaceholder } from "@/components/dashboard/sub-page-placeholder";
import { isValidDashboardRoute } from "@/lib/dashboard-nav";

type PageProps = {
  params: { section: string; action: string };
};

export default function DashboardSectionPage({ params }: PageProps) {
  const { section, action } = params;

  if (!isValidDashboardRoute(section, action)) {
    notFound();
  }

  if (section === "templates" && action === "display") {
    return <SendTemplateView />;
  }

  if (section === "settings" && action === "darkmode") {
    return <DarkModeSettings />;
  }

  return <SubPagePlaceholder section={section} action={action} />;
}
