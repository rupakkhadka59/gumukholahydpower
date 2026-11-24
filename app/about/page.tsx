import { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/ui/Hero";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Gumukhola Bhayakure Hydropower Limited operates the 950 kW Gumu Khola run-of-river hydropower project in Kalinchok Rural Municipality, Dolakha, Nepal.",
};

const facts = [
  { label: "Installed capacity", value: "950 kW (0.95 MW)" },
  { label: "Project type", value: "Run-of-river" },
  { label: "River", value: "Gumu Khola" },
  { label: "Location", value: "Kalinchok Rural Municipality, Dolakha" },
  { label: "Expected annual generation", value: "About 5.6 GWh" },
  { label: "Grid connection", value: "33 kV line to NEA Singati Substation" },
];

const milestones = [
  {
    date: "Bhadra 2073 BS",
    title: "Survey licence issued",
    text: "A survey licence was issued for the 0.95 MW Gumu Khola Hydroelectric Project, beginning the study of the river and project site.",
  },
  {
    date: "Shrawan 2083 BS",
    title: "IPO announced",
    text: "The company appointed RBB Merchant Banking Limited as issue and sales manager for an IPO of 500,000 shares for the general public and project-affected local residents.",
  },
  {
    date: "Bhadra 2083 BS",
    title: "Commercial operation",
    text: "The Department of Electricity Development lists the project's commercial operation date as 3 Bhadra 2083 BS.",
  },
];

const focus = [
  {
    title: "Reliable clean energy",
    text: "Operating the Gumu Khola plant safely and efficiently so it delivers steady, renewable electricity to Nepal's national grid.",
  },
  {
    title: "Local ownership",
    text: "Part of our IPO is set aside for people in the project-affected area, so the community living along the river can share in the project's ownership.",
  },
  {
    title: "Accountability",
    text: "As a public limited company, we keep our shareholders informed through regular reports, notices and general meetings.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Replace with a real photo of the Gumu Khola project when available */}
      <Hero
        title="About Gumukhola Bhayakure Hydropower Limited"
        subtitle="A 950 kW run-of-river hydropower project on the Gumu Khola in Dolakha, Nepal."
        imageSrc="https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Who we are + project facts */}
        <section className="grid gap-12 lg:grid-cols-5 lg:gap-16 mb-24">
          <div className="lg:col-span-3">
            <h2 className="text-3xl font-bold text-primary mb-6">Who we are</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Gumukhola Bhayakure Hydropower Limited is a Nepali hydropower company that owns and operates the
                Gumu Khola Hydroelectric Project, a 950 kW run-of-river plant on the Gumu Khola in Kalinchok Rural
                Municipality, Dolakha district.
              </p>
              <p>
                A run-of-river plant diverts part of the river&apos;s flow through a waterway to the turbines and
                returns it to the river downstream, without a large storage reservoir. The project is designed to
                generate about 5.6 GWh of electricity a year, delivered to the national grid through a 33 kV
                transmission line to the Nepal Electricity Authority&apos;s Singati Substation.
              </p>
              <p>
                In 2083 BS, the company announced an initial public offering of 500,000 shares, open to the general
                public and to local residents of the project-affected area.
              </p>
            </div>
          </div>

          <aside className="lg:col-span-2">
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <h2 className="text-lg font-bold text-primary mb-6">Project at a glance</h2>
              <dl className="divide-y divide-border">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-6">
                    <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                    <dd className="text-sm font-semibold text-primary sm:text-right">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </section>

        {/* Journey */}
        <section className="mb-24">
          <h2 className="text-3xl font-bold text-primary mb-10">Our journey</h2>
          <ol className="relative border-l-2 border-border ml-3 space-y-10">
            {milestones.map((item) => (
              <li key={item.title} className="relative pl-8">
                <span
                  className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full bg-secondary ring-4 ring-background"
                  aria-hidden="true"
                />
                <p className="text-sm font-semibold text-secondary">{item.date}</p>
                <h3 className="mt-1 text-xl font-bold text-primary">{item.title}</h3>
                <p className="mt-2 max-w-2xl text-muted-foreground leading-relaxed">{item.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Focus */}
        <section className="mb-24">
          <h2 className="text-3xl font-bold text-primary mb-10">What we focus on</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {focus.map((item) => (
              <div key={item.title} className="rounded-2xl border border-border bg-card p-6">
                <h3 className="text-xl font-bold text-primary mb-3">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Location */}
        <section className="mb-24 grid gap-8 rounded-2xl border border-border bg-card p-6 sm:p-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-3xl font-bold text-primary mb-4">Where we are</h2>
            <p className="text-muted-foreground leading-relaxed">
              The project lies on the Gumu Khola in Kalinchok Rural Municipality, Dolakha district (formerly Ward 7,
              Khare VDC), in the Lamidada and Sunakhani area.
            </p>
          </div>
          <div className="md:text-right">
            <a
              href="https://www.google.com/maps?q=27.7208,86.1271"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
            >
              View project area on Google Maps
            </a>
          </div>
        </section>

        {/* Investors */}
        <section className="text-center">
          <h2 className="text-2xl font-bold text-primary mb-3">Shareholder information</h2>
          <p className="mx-auto mb-6 max-w-xl text-muted-foreground">
            Reports, notices and announcements for shareholders and the public are published on this website.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {/* Check these links match your real page addresses */}
            <Link
              href="/reports"
              className="rounded-xl bg-secondary px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
            >
              View reports
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border border-border px-6 py-3 font-semibold text-primary transition-colors hover:bg-muted"
            >
              Contact us
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}