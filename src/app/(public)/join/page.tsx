import type { Metadata } from "next";
import Link from "next/link";
import { LINKS } from "@/lib/links";
import { ExternalAnchor } from "@/components/external-anchor";

export const metadata: Metadata = { title: "Join" };

// Join = why join + benefits + link to the Operations team's Google Form.
export default function JoinPage() {
  const form = LINKS.membershipForm;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold">Join AWS SBG Aquila</h1>
      <section className="mt-6">
        <h2 className="text-xl font-semibold">Why join?</h2>
        <ul className="mt-2 list-disc pl-6">
          <li>TODO: hands-on AWS workshops and study jams</li>
          <li>TODO: Cloud Builder Pathway (Mini-LMS)</li>
          <li>TODO: certificates, community and networking</li>
        </ul>
      </section>
      <div className="mt-8">
        {form.href ? (
          <ExternalAnchor href={form.href} className="underline font-medium">
            Open the membership registration form
          </ExternalAnchor>
        ) : (
          <p>Membership registration opens soon.</p>
        )}
        <p className="mt-2 text-sm opacity-80">
          By registering you agree to our <Link className="underline" href="/privacy">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  );
}
