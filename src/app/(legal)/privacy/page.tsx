import type { Metadata } from "next";
import { SITE } from "@/lib/links";

export const metadata: Metadata = { title: "Privacy Policy" };

const LAST_UPDATED = "TODO: set on publish (e.g. March 1, 2027)";

/**
 * DRAFT. Have the chapter adviser / school Data Protection Officer review before launch.
 * Basis: Philippine Data Privacy Act of 2012 (RA 10173).
 */
export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 space-y-6">
      <h1 className="text-3xl font-bold">Privacy Policy</h1>
      <p className="text-sm opacity-70">Last updated: {LAST_UPDATED}</p>

      <p>
        {SITE.name} (&quot;we&quot;) respects your privacy and processes personal data in line with the
        Data Privacy Act of 2012 (Republic Act No. 10173) and its implementing rules.
      </p>

      <section>
        <h2 className="text-xl font-semibold">What we collect</h2>
        <ul className="list-disc pl-6">
          <li><strong>Browsing this website:</strong> no account is needed. Our host may process standard technical logs (IP address, browser type) for security and reliability. We do not use advertising cookies.</li>
          <li><strong>Membership registration:</strong> collected through the Operations team&apos;s Google Form: details such as name, school email, course/year and section.</li>
          <li><strong>Event sign-ups and certificates:</strong> name, email, section and attendance, used to manage events and issue/verify certificates.</li>
          <li><strong>Team page:</strong> officers&apos; names, roles and photos, published only with their consent.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Why we use it</h2>
        <p>To manage membership, run and announce events, issue and verify certificates, and communicate chapter updates. We do not sell or rent personal data.</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Who can access it</h2>
        <p>Only authorized chapter officers who need it for the purposes above. Service providers we use (e.g. Google, Vercel, Supabase) process data on our behalf under their own security and privacy terms.</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">How long we keep it</h2>
        <p>Member and event records are kept for the current academic year plus one year, then deleted or anonymized. Certificate verification records are kept so certificates stay verifiable.</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">How we protect it</h2>
        <p>Access controls, two-factor authentication on officer accounts, encrypted connections (HTTPS) and least-privilege access. Access is removed when officers leave their role.</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Your rights</h2>
        <p>You may ask to be informed, access, correct, object to processing, or request deletion of your data, and you may file a complaint with the National Privacy Commission.</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Contact</h2>
        <p>
          Email <a className="underline" href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a> with the subject &quot;Privacy Request&quot;.
        </p>
      </section>
    </article>
  );
}
