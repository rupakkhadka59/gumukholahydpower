import type { Metadata } from "next";
import Image from "next/image";
import InfoPage from "@/components/ui/InfoPage";
import { boardOfDirectors } from "@/lib/data";

const COMPANY = "Gumukhola Bhayakure Hydropower Limited";

export const metadata: Metadata = {
  title: "Board of Directors",
  description: `Meet the Board of Directors of ${COMPANY}, providing experienced leadership, governance and accountability.`,
};

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function BoardOfDirectorsPage() {
  return (
    <InfoPage
      title="Board of Directors"
      subtitle="Experienced leadership guiding sustainable growth and accountability."
      imageSrc="/images/hero/dolakha-mountain-stream.jpg"
      imageAlt="Terraced mountain valley and river in Dolakha, Nepal"
    >
      <ul role="list" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {boardOfDirectors.map((member) => (
          <li key={member.id}>
            <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow duration-300 hover:shadow-md">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F2F3F5]">
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={`${member.name}, ${member.role}, ${COMPANY}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                ) : (
                  <div
                    className="flex h-full w-full items-center justify-center text-4xl font-semibold text-muted-foreground"
                    aria-hidden="true"
                  >
                    {getInitials(member.name)}
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-lg font-bold text-primary">{member.name}</h2>
                <p className="mt-1 text-sm font-medium text-secondary">{member.role}</p>
                {member.bio ? (
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {member.bio}
                  </p>
                ) : null}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </InfoPage>
  );
}