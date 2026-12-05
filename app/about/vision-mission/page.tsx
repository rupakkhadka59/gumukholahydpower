import { Metadata } from "next";
import {
  Eye,
  Target,
  Leaf,
  ShieldCheck,
  Users,
  Zap,
  HeartHandshake,
  Scale,
  CheckCircle2,
  Quote,
} from "lucide-react";
import InfoPage from "@/components/ui/InfoPage";

export const metadata: Metadata = {
  title: "Vision & Mission",
  description:
    "Discover the vision, mission and core values guiding Gumukhola Bhayakure Hydropower Limited in developing clean, renewable hydropower in Dolakha, Nepal.",
};

const missionPoints = [
  "Develop and operate the Gumu Khola Hydropower Project safely, efficiently and on schedule.",
  "Supply reliable, clean electricity to Nepal's national grid.",
  "Protect the river ecosystem and surrounding environment.",
  "Create lasting value for local communities and shareholders.",
];

const coreValues = [
  {
    icon: ShieldCheck,
    title: "Safety First",
    description:
      "Protecting our workers, partners and nearby communities at every stage of construction and operation.",
  },
  {
    icon: Leaf,
    title: "Environmental Care",
    description:
      "Respecting the Gumu Khola river, its aquatic life and surrounding forests through responsible run-of-river design.",
  },
  {
    icon: Users,
    title: "Community Partnership",
    description:
      "Creating jobs, skills and shared benefits for the people of Kalinchowk and the wider Dolakha district.",
  },
  {
    icon: Scale,
    title: "Integrity & Transparency",
    description:
      "Honest, timely reporting to our shareholders, regulators and the public.",
  },
  {
    icon: Zap,
    title: "Engineering Excellence",
    description:
      "Applying sound engineering and quality standards to build infrastructure that lasts for generations.",
  },
  {
    icon: HeartHandshake,
    title: "Accountability",
    description:
      "Taking responsibility for our decisions and keeping the commitments we make.",
  },
];

const strategicGoals = [
  "Complete the Gumu Khola Hydropower Project within the planned time and budget.",
  "Maximize energy generation while maintaining required environmental flows.",
  "Deliver fair and sustainable returns to our shareholders.",
  "Support local employment, education and infrastructure development.",
  "Comply fully with all environmental, legal and regulatory requirements.",
  "Contribute to Nepal's goal of energy self-reliance through clean power.",
];

export default function VisionMissionPage() {
  return (
    <InfoPage
      title="Vision & Mission"
      subtitle="A clear direction for a cleaner, more resilient energy future."
      imageSrc="/images/hero/himalayan-river-valley.jpg"
      imageAlt="Fast-flowing Himalayan river surrounded by forested mountains"
    >
      <div className="space-y-20">
        {/* Intro */}
        <section className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-secondary">
            Who We Are
          </p>
          <h2 className="mb-5 text-3xl font-bold text-primary md:text-4xl">
            Guided by Purpose, Driven by Clean Energy
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Gumukhola Bhayakure Hydropower Limited is committed to harnessing
            the natural strength of the Gumu Khola river in Dolakha to generate
            clean, renewable electricity, while respecting the environment and
            the communities around us.
          </p>
        </section>

        {/* Vision & Mission */}
        <section className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm transition-shadow hover:shadow-lg md:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-muted">
              <Eye className="h-8 w-8 text-secondary" />
            </div>
            <h2 className="mb-4 text-2xl font-bold text-primary">Our Vision</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              To be a trusted leader in Nepal&apos;s clean energy sector,
              powering inclusive development in Dolakha and beyond through
              reliable, renewable hydropower.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm transition-shadow hover:shadow-lg md:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-muted">
              <Target className="h-8 w-8 text-secondary" />
            </div>
            <h2 className="mb-4 text-2xl font-bold text-primary">Our Mission</h2>
            <ul className="space-y-3">
              {missionPoints.map((point) => (
                <li key={point} className="flex gap-3 text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Core Values */}
        <section>
          <div className="mb-10 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-secondary">
              What We Stand For
            </p>
            <h2 className="text-3xl font-bold text-primary">Our Core Values</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-border bg-card p-6 transition-transform hover:-translate-y-1"
              >
                <Icon className="mb-4 h-9 w-9 text-secondary" />
                <h3 className="mb-2 text-lg font-semibold text-primary">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Strategic Goals */}
        <section className="rounded-2xl bg-muted p-8 md:p-12">
          <div className="grid gap-10 lg:grid-cols-3">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-secondary">
                Looking Ahead
              </p>
              <h2 className="mb-4 text-3xl font-bold text-primary">
                Our Strategic Goals
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                The priorities that turn our vision and mission into real
                progress for the company, our shareholders and our community.
              </p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
              {strategicGoals.map((goal, index) => (
                <li
                  key={goal}
                  className="flex gap-4 rounded-xl border border-border bg-card p-5"
                >
                  <span className="text-2xl font-bold text-secondary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="leading-relaxed text-muted-foreground">
                    {goal}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Commitment banner */}
        <section className="relative overflow-hidden rounded-2xl bg-primary px-8 py-12 text-center text-white md:px-16">
          <Quote className="mx-auto mb-6 h-10 w-10 opacity-60" />
          <p className="mx-auto max-w-3xl text-xl font-medium leading-relaxed md:text-2xl">
            Harnessing the perennial strength of Himalayan rivers — responsibly,
            reliably, and for the long term.
          </p>
          <p className="mt-6 text-sm uppercase tracking-widest opacity-80">
            Gumukhola Bhayakure Hydropower Limited
          </p>
        </section>
      </div>
    </InfoPage>
  );
}