import { Metadata } from "next";
import PageHero from "@/components/PageHero";
import NewsList from "@/components/news/NewsList";

export const metadata: Metadata = {
  title: "News & Updates",
  description: "Latest news, press releases, and updates from Gumukhola Bhayakure Hydropower Limited.",
};

export default function NewsPage() {
  return (
    <div>
      <PageHero
        title="News & Updates"
        subtitle="Stay informed about our latest projects, milestones, and company news."
        imageSrc="/images/hero/hydro-powerhouse-valley.jpg"
        imageAlt="Run-of-river hydropower station and transmission line in the Himalayas"
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <NewsList />
      </div>
    </div>
  );
}
