"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  title: string;
  subtitle: string;
  imageSrc: string;
  ctaText?: string;
  ctaLink?: string;
  isMain?: boolean;
}

export default function Hero({
  title,
  subtitle,
  imageSrc,
  ctaText,
  ctaLink,
  isMain = false,
}: HeroProps) {
  return (
    <div
      className={`relative ${
        isMain ? "h-screen min-h-[600px]" : "h-[40vh] min-h-[300px]"
      } flex items-center justify-center overflow-hidden`}
    >
      {/* Background image with Ken Burns slow-zoom */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat hero-bg-kenburns"
        style={{ backgroundImage: `url(${imageSrc})` }}
      />

      {/* Deep navy overlay — credible, not "green-energy cliché" */}
      <div
        className="absolute inset-0 z-0"
        style={{ background: "rgba(11,30,35,0.72)" }}
      />

      {/* Subtle radial vignette for depth */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(11,30,35,0.55) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto mt-16">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className={`font-display text-4xl md:text-5xl ${
            isMain ? "lg:text-7xl" : "lg:text-6xl"
          } font-bold text-white tracking-tight mb-6 leading-tight`}
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18, ease: "easeOut" }}
          className={`text-lg md:text-xl text-slate-200/90 mb-10 max-w-2xl mx-auto leading-relaxed ${
            isMain ? "" : "hidden md:block"
          }`}
        >
          {subtitle}
        </motion.p>

        {ctaText && ctaLink && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36, ease: "easeOut" }}
          >
            <Link
              href={ctaLink}
              className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary-light text-white font-semibold px-7 py-3.5 rounded-lg transition-all duration-200 shadow-lg hover:shadow-secondary/30 hover:-translate-y-0.5"
            >
              {ctaText}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        )}
      </div>

      {/* Bottom fade into page background */}
      <div
        className="absolute bottom-0 inset-x-0 h-28 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, var(--color-background), transparent)",
        }}
      />
    </div>
  );
}
