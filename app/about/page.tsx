import { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { projectData } from "@/lib/projectData";

export const metadata: Metadata = {
  title: "About Us",
  description: `Feasibility study and overview of the ${projectData.capacity} ${projectData.name} in ${projectData.shortLocation}, developed by ${projectData.company}.`,
};

const facts = [
  { label: "Installed capacity", value: "950 kW" },
  { label: "Scheme", value: "Run-of-river" },
  { label: "River", value: "Gumu Khola" },
  { label: "Gross head", value: "171 m" },
  { label: "Net rated head", value: "167.22 m" },
  { label: "Annual energy", value: "5.60 GWh" },
  { label: "Design discharge", value: "0.67 m³/s" },
  { label: "Grid connection", value: projectData.gridConnection },
];

const specifications: { title: string; items: { label: string; value: string }[] }[] = [
  {
    title: "Project location",
    items: [
      { label: "Province", value: "Bagmati Province" },
      { label: "District", value: "Dolakha" },
      { label: "Municipality", value: "Kalinchowk Rural Municipality" },
      { label: "Intake site", value: "Kalinchowk Rural Municipality, Dolakha" },
      { label: "Powerhouse site", value: "Kalinchowk Rural Municipality, Dolakha" },
      { label: "Latitude", value: "27°42'55\" to 27°43'35\" North" },
      { label: "Longitude", value: "86°07'00\" to 86°08'15\" East" },
    ],
  },
  {
    title: "General",
    items: [
      { label: "Name of river", value: "Gumu Khola" },
      { label: "Nearest town", value: "Singati, Dolakha" },
      { label: "Type of scheme", value: "Run-of-river" },
      { label: "Gross head", value: "171 m" },
      { label: "Net rated head", value: "167.22 m" },
      { label: "Installed capacity", value: "950 kW" },
      { label: "Average annual energy after outage", value: "5.60 GWh" },
    ],
  },
  {
    title: "Hydrology",
    items: [
      { label: "Catchment area", value: "24 km²" },
      { label: "Mean annual discharge", value: "1.036 m³/s" },
      { label: "Design discharge (at 40% PoE)", value: "0.67 m³/s" },
      { label: "Riparian release", value: "0.017 m³/s" },
      { label: "Design flood discharge", value: "150 m³/s" },
      { label: "Average annual precipitation", value: "1,876 mm" },
    ],
  },
  {
    title: "Diversion weir",
    items: [
      { label: "Type of weir", value: "Boulder lined free overflow" },
      { label: "Length of weir", value: "10.68 m" },
      { label: "Crest elevation", value: "1,178 amsl" },
      { label: "Spillway type", value: "Free overflow" },
      { label: "Undersluice opening (W × H)", value: "1.5 m × 1.5 m" },
      { label: "Undersluice crest level", value: "1,176 amsl" },
    ],
  },
  {
    title: "Intake and gravel trap",
    items: [
      { label: "Type of intake", value: "Gated submerged orifice intake with coarse trashrack" },
      { label: "Number of openings", value: "1" },
      { label: "Size of intake (W × H)", value: "1.2 m × 1 m" },
      { label: "Length of gravel trap", value: "3 m" },
      { label: "Width of gravel trap (average)", value: "2.80 m" },
      { label: "Overall depth", value: "1.50 m" },
      { label: "Particle size to be trapped", value: "5 mm" },
      { label: "Flushing channel", value: "Concrete duct, 7 m long, 0.3 m × 0.3 m" },
    ],
  },
  {
    title: "Approach canal",
    items: [
      { label: "Type", value: "Box type" },
      { label: "Number of canals", value: "1" },
      { label: "Length", value: "35 m" },
      { label: "Size (W × H)", value: "1 m × 1 m" },
    ],
  },
  {
    title: "Desanding basin",
    items: [
      { label: "Type", value: "Single chamber, gravity flushing" },
      { label: "Dimension (L × B × H)", value: "25 m × 4 m × 2.5 m" },
      { label: "Inlet transition length", value: "10 m" },
      { label: "Particle size to be settled", value: "0.2 mm" },
      { label: "Trapping efficiency", value: "Greater than 90% (Vetter equation)" },
    ],
  },
  {
    title: "Headrace pipe",
    items: [
      { label: "Type", value: "Surface, mild steel, circular" },
      { label: "Internal diameter", value: "0.75–0.7 m" },
      { label: "Length", value: "1,160 m" },
      { label: "Steel thickness", value: "6 mm" },
      { label: "Anchor blocks", value: "19" },
      { label: "Saddle supports", value: "135" },
    ],
  },
  {
    title: "Forebay",
    items: [
      { label: "Type", value: "RCC tank" },
      { label: "Effective depth", value: "7 m" },
      { label: "Size (W × L)", value: "3 m × 10.0 m" },
      { label: "Up-surge level", value: "1,178.76 m" },
      { label: "Down-surge level", value: "1,174.96 m" },
      { label: "Normal operation level", value: "1,175.5 m" },
    ],
  },
  {
    title: "Steel penstock pipe",
    items: [
      { label: "Type", value: "Surface, mild steel, circular" },
      { label: "Internal diameter", value: "0.7–0.35 m" },
      { label: "Length", value: "843 m" },
      { label: "Steel thickness", value: "6 mm – 8 mm" },
      { label: "Anchor blocks", value: "13" },
      { label: "Saddle supports", value: "90" },
    ],
  },
  {
    title: "Powerhouse",
    items: [
      { label: "Type", value: "Surface powerhouse, RCC structure" },
      { label: "Size (L × W)", value: "17 m × 9 m" },
      { label: "Height", value: "9 m" },
      { label: "Turbine axis level", value: "1,006.85 amsl" },
    ],
  },
  {
    title: "Tailrace",
    items: [
      { label: "Type", value: "Boxed concrete duct" },
      { label: "Length", value: "45 m" },
      { label: "Size (W × D)", value: "1 m × 1 m" },
      { label: "Tailrace water level", value: "1,005.50 amsl" },
    ],
  },
  {
    title: "Turbine",
    items: [
      { label: "Type", value: "Pelton" },
      { label: "Number", value: "2" },
      { label: "Rated output per unit", value: "475 kW" },
      { label: "Turbine axis level", value: "1,006.85 amsl" },
      { label: "Net head", value: "167.22 m" },
      { label: "Discharge per unit", value: "0.335 m³/s" },
      { label: "Efficiency", value: "90%" },
    ],
  },
  {
    title: "Governor",
    items: [
      { label: "Type", value: "Electronic, PI(D)" },
      { label: "Speed-drop adjustment", value: "0 to 10%, accuracy within 0.5%" },
    ],
  },
  {
    title: "Generator",
    items: [
      { label: "Type", value: "3-phase brushless synchronous" },
      { label: "Rated output per unit", value: "560 kVA" },
      { label: "Power factor", value: "0.85" },
      { label: "Generation voltage", value: "0.4 kV" },
      { label: "Frequency", value: "50 Hz" },
      { label: "Number of units", value: "2" },
      { label: "Excitation system", value: "Automatic voltage regulator (AVR)" },
      { label: "Efficiency", value: "96%" },
    ],
  },
  {
    title: "Transformer",
    items: [
      { label: "Type", value: "3-phase ONAN cooled, outdoor" },
      { label: "Rated capacity", value: "1,200 kVA" },
      { label: "Voltage ratio", value: "33 / 0.4 kV" },
      { label: "Number of units", value: "1" },
      { label: "Vector group", value: "YnD11" },
      { label: "Frequency", value: "50 Hz" },
      { label: "Efficiency", value: "99%" },
    ],
  },
  {
    title: "Transmission line",
    items: [
      { label: "Voltage level", value: "33 kV" },
      { label: "Length", value: "5 km" },
      { label: "Conductor type", value: "ACSR Dog" },
      { label: "From", value: "Project switchyard" },
      { label: "To", value: "Singati substation" },
    ],
  },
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
      <PageHero
        title="About Gumukhola Bhayakure Hydropower Limited"
        subtitle="A 950 kW run-of-river hydropower project on the Gumu Khola in Dolakha, Nepal."
        imageSrc="/images/hero/himalayan-river-valley.jpg"
        imageAlt="Mountain river valley in Dolakha, Nepal"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Who we are + project facts */}
        <section className="grid gap-12 lg:grid-cols-5 lg:gap-16 mb-24">
          <div className="lg:col-span-3">
            <h2 className="text-3xl font-bold text-primary mb-6">Who we are</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Gumukhola Bhayakure Hydropower Limited is a Nepali hydropower company that owns and operates the
                Gumu Khola Hydroelectric Project, a 950 kW run-of-river plant on the Gumu Khola in Kalinchowk Rural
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
              <h2 className="text-lg font-bold text-primary mb-6">Key figures</h2>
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

        <section className="mb-24">
          <h2 className="text-3xl font-bold text-primary mb-3">Project at a glance</h2>
          <p className="mb-10 max-w-3xl text-muted-foreground leading-relaxed">
            Salient features of the Gumu Khola Hydropower Project from the feasibility study.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {specifications.map((group) => (
              <div key={group.title} className="rounded-2xl border border-border bg-card p-6">
                <h3 className="text-lg font-bold text-primary mb-4">{group.title}</h3>
                <dl className="divide-y divide-border">
                  {group.items.map((item) => (
                    <div key={item.label} className="flex flex-col gap-1 py-2.5 sm:flex-row sm:justify-between sm:gap-6">
                      <dt className="text-sm text-muted-foreground">{item.label}</dt>
                      <dd className="text-sm font-semibold text-primary sm:max-w-[55%] sm:text-right">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </section>

        {/* Project background */}
        <section className="mb-24">
          <h2 className="text-3xl font-bold text-primary mb-6">Project background</h2>
          <div className="max-w-3xl space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Gumukhola Bhayakure Hydropower Limited was granted a survey licence by the Department of Electricity
              Development (DoED) to generate 950 kW from the Gumu Khola Hydropower Project (GKHPP) in Dolakha district.
            </p>
            <p>
              A site visit was carried out with representatives of the developer, a geologist, a detailed topographical
              survey team, and hydropower professionals from CEPAD Hydro Consultants Pvt. Ltd. The visit supported the
              feasibility study. Its main objectives were to select sites for the principal project structures and to
              prepare the general project layout.
            </p>
            <p>
              The project lies in Kalinchowk Rural Municipality, Dolakha District. The installed capacity adopted in the
              feasibility study is 950 kW. That study describes the project layout, hydrological analysis, geological
              features and components, project cost, power and energy, project evaluation, and construction planning.
            </p>
          </div>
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

        {/* Location and accessibility */}
        <section className="mb-24 rounded-2xl border border-border bg-card p-6 sm:p-10">
          <h2 className="text-3xl font-bold text-primary mb-6">Project location and accessibility</h2>
          <div className="max-w-3xl space-y-4 text-muted-foreground leading-relaxed">
            <p>
              The Gumu Khola Hydropower Project is located in Kalinchowk Rural Municipality, Dolakha District, Bagmati
              Province, Nepal.
            </p>
            <p>
              The proposed powerhouse is about 1 km upstream of the confluence of the Gumu Khola and the Tamakoshi
              Khola. The weir, intake, settling basin, water conveyance system, penstock, and powerhouse are all on
              the left bank of the Gumu Khola.
            </p>
            <p>
              The project area lies between latitudes 27°42&apos;55&quot; and 27°43&apos;35&quot; North and longitudes
              86°07&apos;00&quot; and 86°08&apos;15&quot; East.
            </p>
          </div>
          <a
            href="https://www.google.com/maps?q=27.7208,86.1271"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
          >
            View project area on Google Maps
          </a>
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