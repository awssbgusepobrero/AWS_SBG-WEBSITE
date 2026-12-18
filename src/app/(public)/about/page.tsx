import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

// UI team: content from the About section owner (short chapter story + member backgrounds).
export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold">About us</h1>
      <p className="mt-4">TODO: chapter story, mission and what we do.</p>
    </div>
  );
}
