import { Metadata } from "next";
import InfoPage from "@/components/ui/InfoPage";
import GalleryGrid from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Explore project and landscape highlights from Gumukhola Bhayakure Hydropower Limited.",
};

export default function GalleryPage() {
  return (
    <InfoPage
      title="Gallery"
      subtitle="A closer look at our projects, places, and people."
      imageSrc="/images/hero/himalayan-river-valley.jpg"
      imageAlt="Himalayan river valley and snow-capped peaks in Dolakha"
    >
      <GalleryGrid />
    </InfoPage>
  );
}
