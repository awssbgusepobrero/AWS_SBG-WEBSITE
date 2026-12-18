import type { Metadata } from "next";
import { getPartners } from "@/content";
import { SITE } from "@/lib/links";

export const metadata: Metadata = { title: "Partners" };

export default function PartnersPage() {
  const partners = getPartners();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold">Partners &amp; sponsors</h1>
      {partners.length === 0 ? (
        <p className="mt-4">Partner announcements coming soon.</p>
      ) : (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((p) => (
            <li key={p.slug}>
              <p className="font-medium">{p.name}</p>
              <p className="text-sm capitalize">{p.tier}</p>
            </li>
          ))}
        </ul>
      )}
      <section className="mt-12">
        <h2 className="text-xl font-semibold">Partner with us</h2>
        <p className="mt-2">
          For sponsorship inquiries, email{" "}
          <a className="underline" href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
        </p>
      </section>
    </div>
  );
}
