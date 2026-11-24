"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BookOpen,
  ChevronDown,
  Download,
  Droplets,
  FileText,
  Filter,
  GraduationCap,
  HardHat,
  Images,
  Landmark,
  Leaf,
  Mail,
  MapPin,
  Megaphone,
  Newspaper,
  Route,
  Settings,
  Users,
  Vote,
  Waves,
  Zap,
  type LucideIcon,
} from "lucide-react";
import GalleryGrid from "@/components/gallery/GalleryGrid";

/* =====================================================================
   EDIT YOUR CONTENT HERE
   Fill in the company's real figures. Anything left as null is hidden,
   and "To be updated" shows as-is until you replace it.
   ===================================================================== */

// Replace with real project photos, e.g. "/images/hero.webp" in /public
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&q=80&w=2000",
  about: "https://images.unsplash.com/photo-1549424840-7ab3fba0132b?auto=format&fit=crop&q=80&w=1200",
  project: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=1200",
  community: "https://images.unsplash.com/photo-1549424840-7ab3fba0132b?auto=format&fit=crop&q=80&w=1200",
};

type Stat = { label: string; value: string | null; unit: string; note: string };

// Stats with value: null are hidden. Example: value: "18.5"
const keyStats: Stat[] = [
  { label: "Installed Capacity", value: null, unit: "MW", note: "Run-of-river generation" },
  { label: "Annual Generation", value: null, unit: "GWh", note: "Expected yearly energy" },
  { label: "Households Powered", value: null, unit: "+", note: "Equivalent homes supplied" },
  { label: "CO₂ Avoided", value: null, unit: "t/yr", note: "Estimated annual offset" },
];

const projectInfo = {
  name: "Gumu Khola Hydropower Project",
  status: "Under Development", // TODO: confirm (e.g. "Under Construction")
  progress: null as number | null, // e.g. 45 → shows a progress bar
  summary:
    "A run-of-river hydropower project utilizing the perennial flow of the Gumu Khola river in Dolakha District, Nepal.",
  specs: [
    { label: "Installed Capacity", value: "To be updated" },
    { label: "River", value: "Gumu Khola (Perennial)" },
    { label: "Project Type", value: "Run-of-River" },
    { label: "Location", value: "Lamidanda & Sunkhani, Dolakha" },
    { label: "Gross Head", value: "To be updated" },
    { label: "Design Discharge", value: "To be updated" },
    { label: "Grid Connection", value: "132/33 kV Singati Substation" },
    { label: "Expected Completion", value: "To be updated" },
  ],
};

type Notice = {
  title: string;
  date: string;
  category: "AGM" | "Tender" | "Share" | "General";
  href: string;
};

// Add real notices here. Example:
// { title: "Notice of Annual General Meeting", date: "15 Poush, 2083", category: "AGM", href: "/downloads/agm-notice.pdf" },
const notices: Notice[] = [];

type NewsItem = {
  title: string;
  date: string;
  category: string;
  excerpt: string;
  image: string;
  href: string;
};

// Add real news here. Example:
// { title: "Construction Update", date: "10 Mangsir, 2083", category: "Project Update", excerpt: "Short summary...", image: "/images/news-1.webp", href: "/news/construction-update" },
const newsItems: NewsItem[] = [];

const faqs = [
  {
    question: "What is the Gumu Khola Hydropower Project?",
    answer:
      "The Gumu Khola Hydropower Project is a renewable energy project being developed by Gumukhola Bhayakure Hydropower Limited. The project aims to generate clean and sustainable electricity by utilizing the perennial flow of the Gumu Khola River in Dolakha District, Nepal.",
  },
  {
    question: "Where is the project located?",
    answer:
      "The project is located in Dolakha District, Nepal, within the former Lamidanda and Sunkhani VDCs. The powerhouse is approximately 1 km upstream from the confluence of Gumu Khola and Tamakoshi Khola.",
  },
  {
    question: "Who is developing the project?",
    answer:
      "The project is being developed by Gumukhola Bhayakure Hydropower Limited, a public limited company dedicated to developing renewable hydropower projects in Nepal.",
  },
  {
    question: "Is Gumu Khola a seasonal river?",
    answer:
      "No. According to the engineering report, Gumu Khola is a perennial river with reliable water flow throughout the year, supported by numerous natural springs.",
  },
  {
    question: "How can the project site be accessed?",
    answer:
      "The project can be reached by road from Kathmandu to Charikot and then to the project site, with a total travel distance of approximately 165 km.",
  },
  {
    question: "What are the major components of the hydropower project?",
    answer:
      "The project includes a weir, intake, settling basin, water conveyance system, penstock, and powerhouse. These facilities are located on the left bank of Gumu Khola.",
  },
  {
    question: "Does the project support environmental sustainability?",
    answer:
      "The project is located in an area rich in forests, natural vegetation, wildlife, and perennial water resources. The development aims to utilize renewable hydropower resources while contributing to Nepal's clean energy future.",
  },
  {
    question: "How will the electricity generated by the project be transmitted?",
    answer:
      "The generated electricity is planned to be evacuated to Nepal's Integrated National Power System (INPS) through the 132/33 kV Singati Substation, which is under construction.",
  },
  {
    question: "When did the company become a Public Limited Company?",
    answer:
      "Gumukhola Bhayakure Hydropower Limited was officially converted from a Private Limited Company to a Public Limited Company on 22 June 2026.",
  },
  {
    question: "Why is the Gumu Khola Hydropower Project important?",
    answer:
      "The project is expected to contribute to Nepal's renewable energy development by utilizing local water resources to produce clean electricity, strengthen the national power supply, and support sustainable economic growth.",
  },
];

/* =====================================================================
   STATIC SECTION CONTENT
   ===================================================================== */

const approachPoints = [
  {
    icon: Leaf,
    title: "Eco-Responsible Design",
    body: "Run-of-river design with no large reservoir, built to protect river health and the surrounding ecosystem.",
  },
  {
    icon: Settings,
    title: "Engineering Excellence",
    body: "Weir, intake, settling basin, water conveyance, penstock and powerhouse built to sound engineering and safety standards.",
  },
  {
    icon: Users,
    title: "Community First",
    body: "Committed to local employment, skills and shared benefits for the people of Kalinchowk and Dolakha.",
  },
];

const processSteps = [
  {
    icon: Waves,
    title: "Weir & Intake",
    body: "A weir diverts part of the river's flow into the intake, while the rest continues downstream.",
  },
  {
    icon: Filter,
    title: "Settling Basin",
    body: "Sand and sediment settle out of the water to protect the turbines from wear.",
  },
  {
    icon: Route,
    title: "Water Conveyance",
    body: "Water travels along the conveyance system while keeping its height above the powerhouse.",
  },
  {
    icon: Settings,
    title: "Penstock & Powerhouse",
    body: "Water drops through the penstock and spins the turbines, which drive the generators.",
  },
  {
    icon: Zap,
    title: "National Grid",
    body: "Electricity is evacuated to the national grid via the 132/33 kV Singati Substation.",
  },
];

const investorLinks = [
  {
    icon: BookOpen,
    title: "Annual Reports",
    body: "Audited accounts, auditor's reports and the Board of Directors' annual review.",
    href: "/reports",
  },
  {
    icon: Vote,
    title: "AGM Notices & Minutes",
    body: "General meeting schedules, shareholder resolutions and proxy documents.",
    href: "/news",
  },
  {
    icon: BarChart3,
    title: "Financial Statements",
    body: "Periodic financial statements and disclosures for shareholders.",
    href: "/reports",
  },
  {
    icon: Landmark,
    title: "Share Information",
    body: "Share capital structure, allotment updates and shareholder notices.",
    href: "/downloads",
  },
];

// TODO: confirm these commitments with the company
const communityPoints = [
  {
    icon: HardHat,
    title: "Local Employment",
    body: "Prioritizing jobs and skills training for residents of Dolakha District.",
  },
  {
    icon: Route,
    title: "Rural Infrastructure",
    body: "Supporting access roads and local infrastructure around the project area.",
  },
  {
    icon: Droplets,
    title: "River Protection",
    body: "Maintaining downstream environmental flow in line with approved environmental studies.",
  },
  {
    icon: GraduationCap,
    title: "Education & Health",
    body: "Supporting local schools and health services in project-affected communities.",
  },
];

const categoryStyles: Record<Notice["category"], string> = {
  AGM: "bg-secondary text-white",
  Tender: "bg-primary-light text-white",
  Share: "bg-accent text-foreground",
  General: "bg-border text-muted-foreground",
};

/* =====================================================================
   SMALL HELPER COMPONENTS
   ===================================================================== */

function SectionReveal({
  children,
  className,
  id,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  delay?: number;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`mb-3 text-xs font-semibold uppercase tracking-[0.2em] ${
        light ? "text-white/80" : "text-secondary"
      }`}
    >
      {children}
    </p>
  );
}

function Contours({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
    >
      <path d="M-100,200 C300,150 600,400 900,280 C1200,160 1400,320 1600,250" />
      <path d="M-100,380 C320,300 550,550 950,420 C1300,280 1450,480 1600,410" />
      <path d="M-100,560 C280,480 620,720 1020,590 C1340,460 1480,640 1600,570" />
      <path d="M-100,740 C350,680 700,890 1100,760 C1380,640 1510,810 1600,750" />
    </svg>
  );
}

function EmptyState({ icon: Icon, text }: { icon: LucideIcon; text: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card px-6 py-12 text-center">
      <Icon className="mb-3 h-8 w-8 text-muted-foreground/60" />
      <p className="text-sm text-muted-foreground">{text}</p>
    </div>
  );
}

function FaqItem({ faq }: { faq: (typeof faqs)[number] }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`overflow-hidden rounded-xl border transition-colors duration-200 ${
        open ? "border-secondary/40 bg-secondary/5" : "border-border bg-card"
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display font-semibold text-primary"
      >
        <span>{faq.question}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.22 }} className="shrink-0">
          <ChevronDown className="h-5 w-5 text-secondary" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 pr-12 leading-relaxed text-muted-foreground">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* =====================================================================
   PAGE
   ===================================================================== */

export default function Home() {
  const visibleStats = keyStats.filter((s) => s.value);

  return (
    <div className="flex min-h-screen flex-col">
      {/* ── 1. HERO ─────────────────────────────────────────────── */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-hero-dark pt-32 pb-20">
        <Image
          src={IMAGES.hero}
          alt="Himalayan river valley in Dolakha, Nepal"
          fill
          priority
          sizes="100vw"
          className="hero-bg-kenburns object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-hero-dark via-hero-dark/85 to-primary/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-hero-dark/90 via-transparent to-hero-dark/40" />
        <Contours className="text-white opacity-10" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary-light opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary-light" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-widest text-white">
              Clean Energy from Dolakha, Nepal
            </span>
          </div>

          <div className="max-w-3xl">
            <h1 className="mb-6 font-display text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
              Powering Nepal with Clean, Renewable Hydropower
            </h1>
            <p className="mb-10 max-w-2xl text-lg leading-relaxed text-white/85">
              Harnessing the perennial flow of the Gumu Khola river in Dolakha — responsibly,
              reliably, and for generations to come.
            </p>
          </div>

          <div className="mb-14 flex flex-wrap items-center gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-secondary px-7 py-3.5 font-semibold text-white shadow-md transition-all hover:bg-secondary/90 hover:shadow-lg"
            >
              Explore Our Project <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/news"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <FileText className="h-4 w-4" /> Latest Notices
            </Link>
          </div>

          <div className="grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { icon: Waves, label: "Project Type", value: "Run-of-River" },
              { icon: MapPin, label: "Location", value: "Kalinchowk, Dolakha" },
              { icon: BadgeCheck, label: "Company", value: "Public Limited" },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur-md"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/70">{label}</div>
                  <div className="font-display text-lg font-semibold text-white">{value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. KEY STATS (hidden until you add values) ──────────── */}
      {visibleStats.length > 0 && (
        <section className="topo-texture relative overflow-hidden bg-primary py-14 text-white">
          <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
            {visibleStats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <div className="mb-1 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-secondary-light" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-white/70">
                    {stat.label}
                  </span>
                </div>
                <span className="font-display text-4xl font-bold tracking-tight">
                  {stat.value}{" "}
                  <span className="text-xl font-semibold text-white/70">{stat.unit}</span>
                </span>
                <p className="mt-1 text-sm text-white/70">{stat.note}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── 3. ABOUT / APPROACH ─────────────────────────────────── */}
      <SectionReveal className="bg-background py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="relative lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-xl">
              <Image
                src={IMAGES.about}
                alt="Gumu Khola project area"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 right-4 max-w-xs rounded-xl bg-card/95 p-5 shadow-xl backdrop-blur-md sm:right-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-white">
                  <BadgeCheck className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-display text-lg font-bold text-primary">Public Limited Company</div>
                  <div className="text-sm text-muted-foreground">Since 22 June 2026</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Eyebrow>Who We Are</Eyebrow>
            <h2 className="mb-6 font-display text-3xl font-bold tracking-tight text-primary md:text-4xl">
              Committed to a Sustainable, Self-Reliant Energy Future
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
              Gumukhola Bhayakure Hydropower Limited is developing the Gumu Khola Hydropower Project in
              Dolakha District. We believe in the harmony between engineering progress and environmental
              care. Our run-of-river design uses the river&apos;s natural flow without a large reservoir,
              while creating long-term value for local communities and shareholders.
            </p>

            <div className="mb-8 space-y-4">
              {approachPoints.map(({ icon: Icon, title, body }) => (
                <div
                  key={title}
                  className="flex items-start gap-4 rounded-xl bg-muted p-4 transition-colors hover:bg-border/60"
                >
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-display text-lg font-semibold text-primary">{title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 font-semibold text-secondary transition-colors hover:text-primary"
            >
              Learn More About Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </SectionReveal>

      {/* ── 4. FLAGSHIP PROJECT ─────────────────────────────────── */}
      <SectionReveal id="flagship-project" className="bg-muted py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <Eyebrow>Our Flagship Project</Eyebrow>
            <h2 className="font-display text-3xl font-bold tracking-tight text-primary md:text-4xl">
              {projectInfo.name}
            </h2>
            <p className="mt-3 text-muted-foreground">{projectInfo.summary}</p>
          </div>

          <div className="rounded-2xl bg-card p-6 shadow-md md:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <Image
                    src={IMAGES.project}
                    alt={projectInfo.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-secondary/90 px-3 py-1 text-xs font-semibold text-white shadow backdrop-blur-md">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                    {projectInfo.status}
                  </span>
                </div>

                {projectInfo.progress !== null && (
                  <div className="rounded-xl bg-muted p-5">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-semibold text-primary">Overall Construction Progress</span>
                      <span className="font-display text-lg font-bold text-secondary">
                        {projectInfo.progress}%
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-border">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${projectInfo.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="h-full rounded-full bg-secondary"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7">
                <h3 className="mb-6 font-display text-2xl font-bold text-primary">Technical Specifications</h3>
                <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {projectInfo.specs.map((spec) => (
                    <div key={spec.label} className="flex flex-col rounded-lg bg-muted p-4">
                      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {spec.label}
                      </span>
                      <span
                        className={`font-display text-lg font-bold ${
                          spec.value === "To be updated" ? "text-muted-foreground/70" : "text-primary"
                        }`}
                      >
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white shadow transition-colors hover:bg-primary-light"
                  >
                    View Project Details <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/downloads"
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-5 py-3 font-medium text-primary transition-colors hover:bg-muted"
                  >
                    <Download className="h-4 w-4" /> Project Documents
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* ── 5. HOW IT WORKS ─────────────────────────────────────── */}
      <SectionReveal className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-muted p-8 md:p-14">
            <div className="mb-12 max-w-2xl">
              <Eyebrow>How It Works</Eyebrow>
              <h2 className="font-display text-3xl font-bold tracking-tight text-primary md:text-4xl">
                How Run-of-River Hydropower Generates Clean Energy
              </h2>
              <p className="mt-3 text-muted-foreground">
                Instead of a large dam and reservoir, a run-of-river project uses the natural flow and drop
                of the river, and returns the water to the river after it passes through the turbines.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-5">
              {processSteps.map(({ icon: Icon, title, body }, index) => (
                <div key={title} className="flex flex-col rounded-2xl bg-card p-6 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-display text-2xl font-bold text-secondary/40">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="mb-2 font-display text-lg font-semibold text-primary">{title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* ── 6. NOTICES & NEWS ───────────────────────────────────── */}
      <SectionReveal id="notices-section" className="bg-background pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between md:flex-row md:items-end">
            <div>
              <Eyebrow>Disclosures & Media</Eyebrow>
              <h2 className="font-display text-3xl font-bold tracking-tight text-primary md:text-4xl">
                Latest Notices & News
              </h2>
            </div>
            <Link
              href="/news"
              className="mt-4 inline-flex items-center gap-1.5 font-semibold text-secondary transition-colors hover:text-primary md:mt-0"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Notices */}
            <div className="rounded-2xl bg-muted p-6 lg:col-span-5">
              <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-bold text-primary">
                <Megaphone className="h-5 w-5 text-secondary" /> Official Notices
              </h3>

              {notices.length === 0 ? (
                <EmptyState icon={Megaphone} text="No notices published yet. Please check back soon." />
              ) : (
                <div className="space-y-3">
                  {notices.map((notice) => (
                    <div
                      key={notice.title}
                      className="flex items-start justify-between gap-3 rounded-xl bg-card p-4 transition-shadow hover:shadow-sm"
                    >
                      <div>
                        <div className="mb-1.5 flex items-center gap-2">
                          <span
                            className={`rounded px-2 py-0.5 text-[11px] font-semibold ${categoryStyles[notice.category]}`}
                          >
                            {notice.category}
                          </span>
                          <span className="text-xs text-muted-foreground">{notice.date}</span>
                        </div>
                        <Link
                          href={notice.href}
                          className="font-semibold leading-snug text-primary hover:text-secondary"
                        >
                          {notice.title}
                        </Link>
                      </div>
                      <a
                        href={notice.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Download PDF"
                        className="p-1 text-muted-foreground hover:text-primary"
                      >
                        <Download className="h-5 w-5" />
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* News */}
            <div className="space-y-5 lg:col-span-7">
              {newsItems.length === 0 ? (
                <EmptyState icon={Newspaper} text="News and updates will appear here." />
              ) : (
                newsItems.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="group grid grid-cols-1 items-center gap-5 rounded-2xl bg-card p-5 shadow-sm transition-shadow hover:shadow-md sm:grid-cols-12"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl sm:col-span-4">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="sm:col-span-8">
                      <span className="mb-1 block text-xs text-muted-foreground">
                        {item.date} • {item.category}
                      </span>
                      <h4 className="mb-2 font-display text-lg font-bold leading-snug text-primary group-hover:text-secondary">
                        {item.title}
                      </h4>
                      <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">{item.excerpt}</p>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-secondary">
                        Read More <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* ── 7. INVESTOR & SHAREHOLDER CORNER ────────────────────── */}
      <SectionReveal className="bg-muted py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Eyebrow>Investor Relations</Eyebrow>
              <h2 className="font-display text-3xl font-bold tracking-tight text-primary md:text-4xl">
                Investor & Shareholder Information
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">
              Reports, disclosures and notices for our shareholders, all in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {investorLinks.map(({ icon: Icon, title, body, href }) => (
              <Link
                key={title}
                href={href}
                className="group flex flex-col justify-between rounded-2xl bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-display text-lg font-bold text-primary">{title}</h3>
                  <p className="mb-6 text-sm leading-relaxed text-muted-foreground">{body}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:text-secondary">
                  View Documents <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* ── 8. COMMUNITY & ENVIRONMENT ──────────────────────────── */}
      <SectionReveal className="bg-background py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="relative lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-xl">
              <Image
                src={IMAGES.community}
                alt="Dolakha valley and local community"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs uppercase tracking-widest text-white/80">Dolakha Valley</span>
                <p className="mt-1 font-display text-xl font-bold">
                  Protecting nature alongside development
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Eyebrow>Community & Environment</Eyebrow>
            <h2 className="mb-4 font-display text-3xl font-bold tracking-tight text-primary md:text-4xl">
              Growing Together with the Dolakha Community
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
              Hydropower should benefit the people who host it. We aim to make sure the community around the
              Gumu Khola project shares in its benefits for generations.
            </p>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {communityPoints.map(({ icon: Icon, title, body }) => (
                <div key={title} className="rounded-xl bg-muted p-5">
                  <div className="mb-2 flex items-center gap-2.5">
                    <Icon className="h-5 w-5 text-secondary" />
                    <h3 className="font-display font-semibold text-primary">{title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionReveal>

      {/* ── 9. GALLERY ──────────────────────────────────────────── */}
      <SectionReveal className="bg-muted py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <Eyebrow>Project Site & Fieldwork</Eyebrow>
            <h2 className="font-display text-3xl font-bold tracking-tight text-primary md:text-4xl">
              Moments from the Ground
            </h2>
            <p className="mt-3 text-muted-foreground">
              A look at our project site, landscapes, and community work.
            </p>
          </div>

          <GalleryGrid limit={6} />

          <div className="mt-10 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-lg bg-card px-6 py-3 font-semibold text-primary shadow-sm transition-colors hover:bg-background"
            >
              <Images className="h-4 w-4" /> View Full Gallery
            </Link>
          </div>
        </div>
      </SectionReveal>

      {/* ── 10. FAQ ─────────────────────────────────────────────── */}
      <SectionReveal className="bg-background py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="flex flex-col justify-between gap-8 lg:col-span-4">
            <div>
              <Eyebrow>FAQ</Eyebrow>
              <h2 className="mb-4 font-display text-3xl font-bold tracking-tight text-primary md:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="text-muted-foreground">
                Learn more about the Gumu Khola Hydropower Project and its role in Nepal&apos;s clean energy
                future.
              </p>
            </div>
            <div className="rounded-2xl bg-muted p-6">
              <h3 className="mb-1 font-display text-lg font-bold text-primary">Still have questions?</h3>
              <p className="mb-4 text-sm text-muted-foreground">Our team is happy to help.</p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-secondary px-5 py-2.5 font-semibold text-white transition-colors hover:bg-secondary/90"
              >
                Contact Us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {faqs.map((faq) => (
              <FaqItem key={faq.question} faq={faq} />
            ))}
          </div>
        </div>
      </SectionReveal>

      {/* ── 11. CALL TO ACTION ──────────────────────────────────── */}
      <SectionReveal className="bg-background pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-primary p-10 text-white shadow-2xl md:p-16">
            <Contours className="text-white opacity-10" />
            <div className="relative z-10 max-w-3xl">
              <Eyebrow light>Clean Energy for Nepal</Eyebrow>
              <h2 className="mb-4 font-display text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                Partner with Us in Building Nepal&apos;s Clean Energy Future
              </h2>
              <p className="mb-8 max-w-2xl text-lg leading-relaxed text-white/80">
                Get in touch with our team, review our reports, and follow our journey toward clean power
                generation in Dolakha.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-secondary px-7 py-3.5 font-semibold text-white shadow-md transition-colors hover:bg-secondary/90"
                >
                  <Mail className="h-4 w-4" /> Contact Us
                </Link>
                <Link
                  href="/downloads"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 font-medium text-white transition-colors hover:bg-white/20"
                >
                  <Download className="h-4 w-4" /> Download Company Profile
                </Link>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>
    </div>
  );
}