import type { ReactNode } from "react";
import Image from "next/image";

export interface PageHeroProps {
  title: string;
  subtitle?: string;
  imageSrc: string;
  imageAlt: string;
  badge?: ReactNode;
  children?: ReactNode;
}

export default function PageHero({
  title,
  subtitle,
  imageSrc,
  imageAlt,
  badge,
  children,
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[50vh] md:min-h-[60vh] w-full items-center justify-center bg-[#0C3D5C] py-14 sm:py-16 md:py-20">
      {/* Background image + navy overlay (clipped separately so text is never clipped) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          preload
          sizes="100vw"
          quality={70}
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{ backgroundColor: "rgba(12, 61, 92, 0.72)" }}
        />
      </div>

      {/* Centered content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        {badge && <div className="mb-6">{badge}</div>}

        <h1
          className="max-w-[900px] font-display font-bold tracking-tight text-white [text-wrap:balance]"
          style={{ fontSize: "clamp(2rem, 5vw, 3.75rem)", lineHeight: 1.15 }}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            className="mt-4 max-w-[700px] leading-relaxed text-white/90"
            style={{ fontSize: "clamp(1rem, 2vw, 1.25rem)" }}
          >
            {subtitle}
          </p>
        )}

        {children && <div className="mt-8 w-full">{children}</div>}
      </div>
    </section>
  );
}
