import type { Metadata } from "next";
import { getTeamGrouped } from "@/content";

export const metadata: Metadata = { title: "Team" };

// Grouped by Team Section, then Skill Builder Track (see src/content/index.ts).
export default function TeamPage() {
  const groups = getTeamGrouped();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold">Our team</h1>
      {groups.map((g) => (
        <section key={g.section} className="mt-10" aria-labelledby={`sec-${g.section}`}>
          <h2 id={`sec-${g.section}`} className="text-xl font-semibold">{g.section}</h2>
          {g.tracks.map((t) => (
            <div key={t.track} className="mt-4">
              <h3 className="font-medium opacity-80">{t.track}</h3>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {t.members.map((m) => (
                  <li key={m.slug}>
                    <p className="font-medium">{m.name}</p>
                    <p className="text-sm">{m.role}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
