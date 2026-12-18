import type { Metadata } from "next";
import { getEvents } from "@/content";
import { ExternalAnchor } from "@/components/external-anchor";

export const metadata: Metadata = { title: "Events" };

const dateFmt = new Intl.DateTimeFormat("en-PH", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Manila",
});

/**
 * UI team: split into Upcoming / After Events in the UI.
 * Note: with Cache Components, don't call `new Date()` directly in a prerendered
 * page. Compare dates in a Client Component, or ask Neil/John for help.
 */
export default function EventsPage() {
  const events = getEvents();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold">Events</h1>
      <p className="mt-2">Workshops, study jams, hackathons and recaps.</p>
      <ul className="mt-8 grid gap-6">
        {events.map((e) => (
          <li key={e.slug}>
            <h2 className="text-lg font-semibold">{e.title}</h2>
            <p className="text-sm opacity-80">
              {e.type} · {dateFmt.format(new Date(e.startsAt))} · {e.venue}
            </p>
            <p className="mt-1">{e.summary}</p>
            {e.registrationUrl && (
              <ExternalAnchor href={e.registrationUrl}>Register</ExternalAnchor>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
