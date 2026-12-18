import Link from "next/link";
import { getLatestPosts } from "@/content";
import { LINKS } from "@/lib/links";
import { ExternalAnchor } from "@/components/external-anchor";

// UI team: replace markup/styling. Data comes from src/content (getLatestPosts).
export default function HomePage() {
  const posts = getLatestPosts(6);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold">AWS Student Builder Group Aquila</h1>
      <p className="mt-2 max-w-2xl">Learn, build and grow on AWS with fellow student builders.</p>
      <div className="mt-6 flex flex-wrap gap-4">
        <Link href="/join" className="underline">Join us</Link>
        <ExternalAnchor href={LINKS.builderCenter.href}>{LINKS.builderCenter.label}</ExternalAnchor>
      </div>

      <section className="mt-12" aria-labelledby="updates">
        <h2 id="updates" className="text-xl font-semibold">Highlights &amp; announcements</h2>
        <ul className="mt-4 grid gap-4">
          {posts.map((p) => (
            <li key={p.slug}>
              <h3 className="font-medium">{p.title}</h3>
              <p className="text-sm">{p.excerpt}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
