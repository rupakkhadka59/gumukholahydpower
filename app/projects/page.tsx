import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Circle,
  Compass,
  Droplets,
  Filter,
  Mail,
  MapPin,
  Route,
  Settings,
  Waves,
  Zap,
  type LucideIcon,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import { projectData } from "@/lib/projectData";

export const metadata: Metadata = {
  title: {
    absolute: `${projectData.name} | ${projectData.company}`,
  },
  description: `${projectData.name} is a ${projectData.capacity} ${projectData.type.toLowerCase()} hydropower project in ${projectData.shortLocation}, developed by ${projectData.company}.`,
};

const componentIcons: Record<string, LucideIcon> = {
  Weir: Waves,
  Intake: Droplets,
  "Settling Basin": Filter,
  "Water Conveyance": Route,
  Penstock: ArrowRight,
  Powerhouse: Settings,
};

export default function ProjectsPage() {
  const keyFacts = [
    { label: "Installed Capacity", value: projectData.capacity, icon: Zap },
    { label: "Project Type", value: projectData.type, icon: Waves },
    { label: "Location", value: projectData.shortLocation, icon: MapPin },
    { label: "Grid Connection", value: projectData.gridConnection, icon: Route },
    { label: "Annual Energy", value: projectData.annualEnergy, icon: Zap },
    { label: "Expected COD", value: projectData.expectedCOD, icon: Calendar },
  ].filter((item) => Boolean(item.value));

  const technicalSpecs = [
    { label: "Gross Head", value: projectData.grossHead },
    { label: "Design Discharge", value: projectData.designDischarge },
    { label: "Turbine", value: projectData.turbine },
    { label: "Headrace Length", value: projectData.headraceLength },
    { label: "Penstock Length", value: projectData.penstockLength },
    { label: "Transmission Line Length", value: projectData.transmissionLineLength },
    { label: "Annual Energy", value: projectData.annualEnergy },
    { label: "Expected COD", value: projectData.expectedCOD },
  ].filter((row) => Boolean(row.value));

  const mapEmbedUrl = `https://maps.google.com/maps?q=${projectData.coordinates.latitude},${projectData.coordinates.longitude}&z=13&output=embed`;

  return (
    <div className="bg-background">
      {/* ── 1. HERO ─────────────────────────────────────────────── */}
      <PageHero
        title={projectData.name}
        subtitle="950 kW run-of-river hydropower project in Dolakha, Nepal"
        imageSrc="/images/hero/hydropower-intake-weir.jpg"
        imageAlt="Run-of-river hydropower intake weir on a mountain river in Nepal"
        badge={
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary-light opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary-light" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-widest text-white">
              {projectData.status}
            </span>
          </div>
        }
      />

      {/* ── 2. KEY FACTS STRIP ──────────────────────────────────── */}
      <section className="border-b border-border bg-card">
        <div className="container-page py-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {keyFacts.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="flex items-start gap-3.5 rounded-xl border border-border bg-background p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {label}
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-primary">
                    {value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. OVERVIEW ─────────────────────────────────────────── */}
      <section className="py-16 md:py-20">
        <div className="container-page">
          <div className="max-w-3xl">
            <p className="eyebrow mb-2">Project Overview</p>
            <h2 className="mb-6 font-display text-3xl font-bold text-primary md:text-4xl">
              {projectData.name}
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
              {projectData.overview.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. LOCATION & ACCESS ────────────────────────────────── */}
      <section className="bg-muted py-16 md:py-20">
        <div className="container-page">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow mb-2">Site Geography</p>
              <h2 className="mb-4 font-display text-3xl font-bold text-primary">
                Location &amp; Access
              </h2>
              <p className="mb-6 leading-relaxed text-muted-foreground">
                {projectData.locationDescription}
              </p>

              <dl className="space-y-4 rounded-2xl border border-border bg-card p-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Administrative Location
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-primary">
                      {projectData.location}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-border pt-4">
                  <Route className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Site Access
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-primary">
                      {projectData.accessRoad}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-border pt-4">
                  <Compass className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Coordinates
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-primary">
                      {projectData.coordinates.dms}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                <iframe
                  title={`${projectData.name} location map`}
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. PROJECT COMPONENTS ───────────────────────────────── */}
      <section className="py-16 md:py-20">
        <div className="container-page">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow mb-2">Plant Layout</p>
              <h2 className="font-display text-3xl font-bold text-primary">
                Project Components
              </h2>
            </div>
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 font-semibold text-secondary transition-colors hover:text-primary"
            >
              Learn how it works <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {projectData.components.map((component, index) => {
              const Icon = componentIcons[component] ?? Settings;
              return (
                <div
                  key={component}
                  className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-display text-lg font-bold text-secondary/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="font-display text-base font-bold text-primary">
                    {component}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 6. TECHNICAL SPECIFICATIONS ─────────────────────────── */}
      {technicalSpecs.length > 0 && (
        <section className="border-t border-border bg-card py-16 md:py-20">
          <div className="container-page">
            <div className="max-w-3xl">
              <p className="eyebrow mb-2">Engineering Data</p>
              <h2 className="mb-6 font-display text-3xl font-bold text-primary">
                Technical Specifications
              </h2>
              <div className="overflow-hidden rounded-2xl border border-border bg-card">
                <table className="w-full text-left">
                  <tbody className="divide-y divide-border">
                    {technicalSpecs.map((spec) => (
                      <tr key={spec.label}>
                        <th
                          scope="row"
                          className="px-6 py-4 text-sm font-medium text-muted-foreground"
                        >
                          {spec.label}
                        </th>
                        <td className="px-6 py-4 text-right font-display text-sm font-bold text-primary">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 7. MILESTONES ───────────────────────────────────────── */}
      <section className="bg-muted py-16 md:py-20">
        <div className="container-page">
          <div className="mb-10">
            <p className="eyebrow mb-2">Regulatory &amp; Development</p>
            <h2 className="font-display text-3xl font-bold text-primary">
              Project Milestones
            </h2>
          </div>

          {/* Mobile vertical timeline */}
          <ol className="relative ml-3 space-y-6 border-l-2 border-border md:hidden">
            {projectData.milestones.map((milestone) => {
              const isDone = milestone.status === "done";
              return (
                <li key={milestone.title} className="relative pl-7">
                  <span
                    className={`absolute -left-[13px] top-0.5 flex h-6 w-6 items-center justify-center rounded-full ${
                      isDone
                        ? "bg-secondary text-white"
                        : "border-2 border-primary bg-background text-primary"
                    }`}
                    aria-hidden="true"
                  >
                    {isDone ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <Circle className="h-3 w-3" />
                    )}
                  </span>
                  <div className="rounded-xl border border-border bg-card p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-primary">
                        {milestone.title}
                      </h3>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          isDone
                            ? "bg-secondary/10 text-secondary"
                            : "bg-primary/10 text-primary"
                        }`}
                      >
                        {isDone ? "Completed" : "Upcoming"}
                      </span>
                    </div>
                    {milestone.date && (
                      <p className="mt-1 text-xs text-muted-foreground">{milestone.date}</p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Desktop horizontal timeline */}
          <div className="hidden overflow-x-auto pb-2 md:block">
            <ol className="grid min-w-[960px] grid-cols-9 gap-3">
              {projectData.milestones.map((milestone, index) => {
                const isDone = milestone.status === "done";
                return (
                  <li key={milestone.title} className="relative flex flex-col">
                    <div className="relative mb-4 flex items-center">
                      {index > 0 && (
                        <div
                          className={`h-0.5 flex-1 ${
                            isDone ? "bg-secondary" : "bg-border"
                          }`}
                          aria-hidden="true"
                        />
                      )}
                      {index === 0 && <div className="flex-1" />}
                      <span
                        className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                          isDone
                            ? "bg-secondary text-white shadow-sm"
                            : "border-2 border-primary bg-background text-primary"
                        }`}
                        aria-hidden="true"
                      >
                        {isDone ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <Circle className="h-3.5 w-3.5" />
                        )}
                      </span>
                      {index < projectData.milestones.length - 1 ? (
                        <div
                          className={`h-0.5 flex-1 ${
                            projectData.milestones[index + 1]?.status === "done"
                              ? "bg-secondary"
                              : "bg-border"
                          }`}
                          aria-hidden="true"
                        />
                      ) : (
                        <div className="flex-1" />
                      )}
                    </div>

                    <div className="flex flex-1 flex-col rounded-xl border border-border bg-card p-3.5 text-center">
                      <span
                        className={`mx-auto mb-2 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          isDone
                            ? "bg-secondary/10 text-secondary"
                            : "bg-primary/10 text-primary"
                        }`}
                      >
                        {isDone ? "Completed" : "Upcoming"}
                      </span>
                      <h3 className="font-display text-xs font-bold leading-snug text-primary">
                        {milestone.title}
                      </h3>
                      {milestone.date && (
                        <p className="mt-1.5 text-[11px] text-muted-foreground">
                          {milestone.date}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* ── 8. CONSTRUCTION PROGRESS ────────────────────────────── */}
      <section className="py-16 md:py-20">
        <div className="container-page">
          <div className="mb-10">
            <p className="eyebrow mb-2">Site Status</p>
            <h2 className="font-display text-3xl font-bold text-primary">
              Construction Progress
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projectData.progress.map((item) => {
              const isCompleted = item.status === "Completed";
              return (
                <div
                  key={item.component}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-bold text-primary">
                      {item.component}
                    </h3>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                        isCompleted
                          ? "bg-secondary/10 text-secondary"
                          : "bg-warning/15 text-warning"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  {item.note && (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {item.note}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 9. CTA ──────────────────────────────────────────────── */}
      <section className="pb-20 pt-4">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-primary p-8 text-white shadow-xl md:flex-row md:items-center md:p-12">
            <div className="max-w-2xl">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                {projectData.company}
              </p>
              <h2 className="font-display text-2xl font-bold md:text-3xl">
                Want to learn more about the {projectData.name}?
              </h2>
              <p className="mt-2 text-white/80">
                Reach out to our team or review our published investor and project reports.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-secondary px-6 py-3 font-semibold text-white shadow-md transition-colors hover:bg-secondary/90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" /> Contact Us
              </Link>
              <Link
                href="/reports"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3 font-medium text-white transition-colors hover:bg-white/20"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" /> Investor Reports
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
