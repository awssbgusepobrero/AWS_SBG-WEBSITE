// TypeScript-only import ("import type") — gives type safety for browser tab title / SEO.
import type { Metadata } from "next";

// Imports getEvents from src/content/index.ts (server-only data layer backed by events.json).
import { getEvents } from "@/content";

// Imports our interactive Coverflow carousel ("use client" component).
import { EventsCarousel, type CarouselEvent } from "@/components/events-carousel";

// Sets the browser tab title to "Events | AWS SBG Aquila" using layout.tsx's title template.
export const metadata: Metadata = { title: "Events" };

// Formats ISO date strings from events.json into readable Philippine date & time.
const dateFmt = new Intl.DateTimeFormat("en-PH", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Manila",
});

// Turns "study-jam" into "study jam" for the uppercase pill badge on each card.
function formatEventType(type: string) {
  return type.replaceAll("-", " ");
}

/**
 * UI team: split into Upcoming / After Events in the UI.
 * Note: with Cache Components, don't call `new Date()` directly in a prerendered
 * page. Compare dates in a Client Component, or ask Neil/John for help.
 */
export default function EventsPage() {
  // Load and sort all published events from src/content/events.json on the server.
  const events = getEvents();

  // Convert raw Event objects into plain CarouselEvent props (with pre-formatted dates)
  // before passing them to the Client Component so there are zero hydration mismatches.
  const carouselEvents: CarouselEvent[] = events.map((e) => ({
    slug: e.slug,
    title: e.title,
    type: e.type,
    typeLabel: formatEventType(e.type),
    dateLabel: dateFmt.format(new Date(e.startsAt)),
    venue: e.venue,
    summary: e.summary,
    recap: e.recap,
    registrationUrl: e.registrationUrl,
    banner: e.banner,
  }));

  return (
    /*
     * OUTER PAGE WRAPPER <div>
     * - mx-auto             : centers the container horizontally.
     * - w-[min(86%,1320px)] : 86% wide, capped at 1320px on large monitors.
     * - py-10 / md:py-16    : 40px top/bottom padding on phones, 64px on >= 768px.
     * - max-md:w-[90%]      : 90% wide on phones (< 768px).
     */
    <div className="mx-auto w-[min(86%,1320px)] py-10 max-md:w-[90%] md:py-16">
      {/*
        CENTERED PAGE HEADER <section> (matches the centered hero layout in the reference video)
        - flex flex-col : stacks heading, gold bar, and subtitle vertically.
        - items-center  : centers every child horizontally.
        - text-center   : centers wrapped lines of text.
      */}
      <section className="flex flex-col items-center text-center">
        {/*
          MAIN TITLE <h1>
          - font-display                           : Baloo 2 (--font-display from globals.css).
          - text-[clamp(56px,7vw,108px)]           : fluid size between 56px and 108px.
          - leading-[0.98]                         : compact line-height.
          - font-extrabold tracking-[-0.04em]      : bold & slightly tight logo-style lettering.
          - text-white + blue [text-shadow:...]    : white fill with a solid 6px downward blue shadow.
        */}
        <h1 className="font-display text-[clamp(56px,7vw,108px)] leading-[0.98] font-extrabold tracking-[-0.04em] text-white [text-shadow:0_6px_0_rgba(5,85,184,0.29)]">
          Events
        </h1>

        {/* Decorative centered gold bar */}
        <div
          aria-hidden="true"
          className="mx-auto mt-3 mb-4 h-1.5 w-36 rounded-full bg-[var(--gold)]"
        />

        {/* Centered subtitle directly underneath "Events" */}
        <p className="max-w-2xl text-[clamp(17px,1.4vw,22px)] leading-relaxed font-semibold text-white/95">
          Browse through upcoming and available events
        </p>
      </section>

      {/*
        COVERFLOW CAROUSEL <section>
        - mt-8 : margin-top = 32px (space below the subtitle).
        - pb-8 : padding-bottom = 32px (breathing room above footer).
      */}
      <section className="mt-8 pb-8" aria-label="Events carousel">
        <EventsCarousel events={carouselEvents} />
      </section>
    </div>
  );
}
