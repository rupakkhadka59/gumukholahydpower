import { Metadata } from "next";
import InfoPage from "@/components/ui/InfoPage";
import ReportsList from "@/components/reports/ReportsList";

export const metadata: Metadata = {
  title: "Reports",
  description: "Read reports and publications from Gumukhola Bhayakure Hydropower Limited.",
};

export default function ReportsPage() {
  return (
    <InfoPage
      title="Reports"
      subtitle="Publications that share our progress, performance, and commitments."
      imageSrc="/images/hero/hydro-powerhouse-valley.jpg"
      imageAlt="Hydropower powerhouse facility and river valley"
    >
      <ReportsList />
    </InfoPage>
  );
}
