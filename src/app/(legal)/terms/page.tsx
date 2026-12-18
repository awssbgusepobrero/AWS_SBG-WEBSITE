import type { Metadata } from "next";
import { DISCLAIMER, SITE } from "@/lib/links";

export const metadata: Metadata = { title: "Terms & Conditions" };

const LAST_UPDATED = "TODO: set on publish (e.g. March 1, 2027)";

// DRAFT. Have the chapter adviser review before launch.
export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 space-y-6">
      <h1 className="text-3xl font-bold">Terms &amp; Conditions</h1>
      <p className="text-sm opacity-70">Last updated: {LAST_UPDATED}</p>

      <section>
        <h2 className="text-xl font-semibold">About this site</h2>
        <p>This website is operated by {SITE.name}, a student-led community. By using it, you agree to these terms.</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Student-led AWS disclaimer</h2>
        <p>{DISCLAIMER}</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Acceptable use</h2>
        <p>Do not attempt to disrupt, gain unauthorized access to, scrape at scale, or misuse this site, its forms or its services. Do not submit false information or someone else&apos;s personal data.</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Content and intellectual property</h2>
        <p>Chapter content (text, photos, logos) belongs to the chapter or its respective owners and may not be reused commercially without permission. Partner logos and third-party trademarks belong to their owners.</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">External links</h2>
        <p>We link to external services (e.g. AWS Builder Center, Google Forms, Linktree). We are not responsible for their content or practices.</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Events and certificates</h2>
        <p>Event details may change. Certificates are issued by the chapter for participation and are verifiable on this site; they are not official AWS certifications.</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">No warranty</h2>
        <p>The site is provided &quot;as is&quot; without warranties. We may update these terms; continued use means you accept the updated terms.</p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Contact</h2>
        <p><a className="underline" href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a></p>
      </section>
    </article>
  );
}
