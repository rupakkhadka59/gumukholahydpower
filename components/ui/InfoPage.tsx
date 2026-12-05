import { ReactNode } from "react";
import PageHero from "@/components/PageHero";

interface InfoPageProps {
  title: string;
  subtitle?: string;
  imageSrc: string;
  imageAlt: string;
  children: ReactNode;
}

export default function InfoPage({ title, subtitle, imageSrc, imageAlt, children }: InfoPageProps) {
  return (
    <div>
      <PageHero title={title} subtitle={subtitle} imageSrc={imageSrc} imageAlt={imageAlt} />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {children}
      </div>
    </div>
  );
}
