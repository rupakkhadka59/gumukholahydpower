"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Zap, Factory, Leaf, Home } from "lucide-react";
import { Stat } from "@/lib/data";

interface StatsCounterProps {
  stats: Stat[];
}

// Map stat IDs → icons (order matches lib/data.ts: MW, Plants, CO2, Homes)
const STAT_ICONS = [
  { icon: Zap,     bg: "rgba(255,255,255,0.08)" },
  { icon: Factory, bg: "rgba(255,255,255,0.08)" },
  { icon: Leaf,    bg: "rgba(255,255,255,0.08)" },
  { icon: Home,    bg: "rgba(255,255,255,0.08)" },
];

export default function StatsCounter({ stats }: StatsCounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div
      ref={ref}
      className="relative overflow-hidden topo-texture"
      style={{ background: "#0D4F7C" }}
    >
      {/* Extra depth gradient over topo texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, rgba(19,78,94,0.45) 0%, rgba(11,30,35,0.0) 60%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, index) => {
            const { icon: Icon } = STAT_ICONS[index] ?? STAT_ICONS[0];
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 28 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
                transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
                className="relative flex flex-col items-center text-center rounded-2xl border border-white/10 px-4 py-7 backdrop-blur-sm"
                style={{ background: "rgba(255,255,255,0.04)" }}
              >
                {/* Icon badge */}
                <div
                  className="flex items-center justify-center w-11 h-11 rounded-xl mb-4"
                  style={{ background: "rgba(76,175,80,0.15)", border: "1px solid rgba(76,175,80,0.25)" }}
                >
                  <Icon className="w-5 h-5" style={{ color: "#7FA88A" }} />
                </div>

                {/* Animated number */}
                <div className="flex items-baseline justify-center gap-0.5 text-3xl sm:text-4xl md:text-5xl font-bold font-display text-white mb-1.5 whitespace-nowrap">
                  {stat.prefix && <span>{stat.prefix}</span>}
                  <Counter value={stat.value} isInView={isInView} />
                  {stat.suffix && (
                    <span className="text-xl sm:text-2xl md:text-3xl ml-1 text-white/70">
                      {stat.suffix}
                    </span>
                  )}
                </div>

                {/* Label */}
                <div className="text-sm md:text-base font-medium" style={{ color: "rgba(250,250,247,0.55)" }}>
                  {stat.label}
                </div>

                {/* Decorative bottom accent line */}
                <div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-0.5 rounded-full"
                  style={{ background: "linear-gradient(90deg, transparent, #4CAF50, transparent)" }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Counter that animates from 0 → value when scrolled into view
function Counter({ value, isInView }: { value: number; isInView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000; // 2 s
    const increment = value / (duration / 16); // ~60 fps

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value, isInView]);

  return <span>{count}</span>;
}
