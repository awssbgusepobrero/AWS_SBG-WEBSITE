"use client";
// "use client" is REQUIRED at the top of any Next.js component that uses
// browser interactivity like useState, useRef, click handlers, or touch swipes.

import { useRef, useState } from "react";
import { ExternalAnchor } from "@/components/external-anchor";

// Plain data shape passed from the Server Component (src/app/(public)/events/page.tsx).
// We format dates on the server so client and server always render the exact same text.
export type CarouselEvent = {
  slug: string;
  title: string;
  type: string;
  typeLabel: string;
  dateLabel: string;
  venue: string;
  summary: string;
  recap?: string;
  registrationUrl?: string;
  banner?: string;
};

// Picks a distinct blue/sky gradient banner for each event type when no custom
// banner image is provided, so peeking side cards look clearly different.
function getBannerGradient(type: string) {
  switch (type) {
    case "study-jam":
      return "linear-gradient(135deg, #0a3265 0%, #1264cc 55%, #49a6ff 100%)";
    case "workshop":
      return "linear-gradient(135deg, #0b4a6f 0%, #0e7490 55%, #38bdf8 100%)";
    case "talk":
      return "linear-gradient(135deg, #1e3a8a 0%, #2563eb 55%, #60a5fa 100%)";
    case "hackathon":
      return "linear-gradient(135deg, #0a3265 0%, #1d4ed8 65%, #ffd143 100%)";
    default:
      return "linear-gradient(135deg, #0c4a6e 0%, #2189e9 65%, #ffd143 100%)";
  }
}

// Figures out where each card sits relative to the active (center) card:
//   0  -> center active card
//   1  -> right peeking card
//  -1  -> left peeking card
//   2  -> hidden off to the right
//  -2  -> hidden off to the left
function getOffset(index: number, active: number, total: number) {
  if (total <= 1) return 0;
  if (total === 2) return index === active ? 0 : active === 0 ? 1 : -1;

  const raw = (index - active + total) % total;
  if (raw === 0) return 0;
  if (raw === 1) return 1;
  if (raw === total - 1) return -1;
  return raw <= total / 2 ? 2 : -2;
}

// Maps each offset position to Tailwind transform/layer classes for smooth Coverflow motion.
function getCardPositionClass(offset: number) {
  switch (offset) {
    case 0:
      // Front and center: full size, fully opaque, sits above side cards (z-20).
      return "z-20 translate-x-0 scale-100 opacity-100";
    case -1:
      // Left peeking card: pushed left, scaled down to 84%, slightly faded, clickable.
      return "z-10 -translate-x-[62%] scale-[0.84] cursor-pointer opacity-75 hover:opacity-90 sm:-translate-x-[72%]";
    case 1:
      // Right peeking card: pushed right, scaled down to 84%, slightly faded, clickable.
      return "z-10 translate-x-[62%] scale-[0.84] cursor-pointer opacity-75 hover:opacity-90 sm:translate-x-[72%]";
    case -2:
      // Hidden far left (so cards slide smoothly in/out when cycling 4+ events).
      return "pointer-events-none z-0 -translate-x-[115%] scale-75 opacity-0";
    default:
      // Hidden far right.
      return "pointer-events-none z-0 translate-x-[115%] scale-75 opacity-0";
  }
}

export function EventsCarousel({ events }: { events: CarouselEvent[] }) {
  // Tracks which event index is currently centered (starts at the first event: 0).
  const [active, setActive] = useState(0);

  // Stores the X coordinate where a finger started touching for mobile swipe gestures.
  const touchStartX = useRef<number | null>(null);

  const total = events.length;

  // Move to the previous card, wrapping from index 0 back to the last card.
  function prev() {
    setActive((curr) => (curr - 1 + total) % total);
  }

  // Move to the next card, wrapping from the last card back to index 0.
  function next() {
    setActive((curr) => (curr + 1) % total);
  }

  // If there are no published events, show one clean centered empty-state card.
  if (total === 0) {
    return (
      <div className="mx-auto max-w-md rounded-[26px] bg-white p-8 text-center text-[var(--ink)] shadow-[0_14px_34px_rgba(10,50,101,0.28)]">
        <p className="text-sm font-semibold text-[#395778]">
          No events posted yet—check back soon!
        </p>
      </div>
    );
  }

  return (
    /*
     * CAROUSEL REGION
     * - tabIndex={0} : allows keyboard users to focus the carousel and press ArrowLeft / ArrowRight.
     * - onKeyDown    : switches slides with left/right arrow keys.
     * - onTouchStart / onTouchEnd : detects horizontal finger swipes (40px threshold).
     */
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Events carousel"
      tabIndex={0}
      onKeyDown={(ev) => {
        if (total <= 1) return;
        if (ev.key === "ArrowLeft") prev();
        if (ev.key === "ArrowRight") next();
      }}
      onTouchStart={(ev) => {
        touchStartX.current = ev.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(ev) => {
        if (total <= 1 || touchStartX.current === null) return;
        const endX = ev.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        touchStartX.current = null;
        if (delta > 40) prev(); // Swiped right -> show previous card.
        if (delta < -40) next(); // Swiped left -> show next card.
      }}
      className="outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] focus-visible:ring-offset-4 focus-visible:ring-offset-transparent rounded-3xl"
    >
      {/*
        COVERFLOW STAGE
        - relative       : anchors the absolute-positioned cards inside this box.
        - h-[430px]      : fixed stage height so cards stay vertically centered without jumping.
        - overflow-hidden: cleanly clips far-left / far-right peeking edges.
        - select-none    : stops accidental text highlighting when clicking cards quickly.
      */}
      <div className="relative mx-auto flex h-[430px] w-full max-w-5xl items-center justify-center overflow-hidden select-none sm:h-[450px]">
        {events.map((e, index) => {
          const offset = getOffset(index, active, total);
          const isActive = offset === 0;
          const isSideCard = offset === -1 || offset === 1;

          return (
            /*
             * SINGLE EVENT CARD <article>
             * - absolute          : lets cards overlap smoothly in 3D-like center/left/right layers.
             * - w-[78%]           : wide enough on mobile while leaving side cards peeking on both edges.
             * - transition-all duration-500 ease-out : smooth glide & scale animation when active changes.
             * - motion-reduce:transition-none        : disables motion for users who prefer reduced motion.
             */
            <article
              key={e.slug}
              aria-hidden={!isActive && !isSideCard}
              onClick={() => {
                if (isSideCard) setActive(index);
              }}
              className={`absolute flex w-[78%] max-w-[380px] flex-col overflow-hidden rounded-[26px] bg-white text-[var(--ink)] shadow-[0_14px_34px_rgba(10,50,101,0.28)] transition-all duration-500 ease-out motion-reduce:transition-none sm:w-[390px] ${getCardPositionClass(offset)}`}
            >
              {/*
                TOP BANNER AREA
                - Uses e.banner image (via CSS background-image) if set in events.json,
                  otherwise falls back to a distinct Aquila-themed gradient per event type.
              */}
              <div
                className="relative flex h-36 w-full flex-col justify-between bg-cover bg-center p-5"
                style={
                  e.banner
                    ? { backgroundImage: `url("${e.banner}")` }
                    : { backgroundImage: getBannerGradient(e.type) }
                }
              >
                {/* Soft dark gradient tint only when a custom banner photo is used so the pill stays readable */}
                {e.banner && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0a3265]/70 via-[#0a3265]/20 to-transparent"
                  />
                )}

                {/* Event type pill badge sitting top-left inside the banner */}
                <span className="relative z-10 inline-block w-fit rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold tracking-wide text-[#1264cc] uppercase shadow-sm">
                  {e.typeLabel}
                </span>

                {/* Subtle decorative sparkles on gradient banners for extra polish */}
                {!e.banner && (
                  <span
                    aria-hidden="true"
                    className="relative z-10 self-end text-xl text-[var(--gold)]/90"
                  >
                    &#10022;
                  </span>
                )}
              </div>

              {/* CARD BODY */}
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-xl leading-tight font-extrabold text-[var(--ink)] sm:text-2xl">
                  {e.title}
                </h2>

                <div className="mt-3 space-y-1.5 text-sm font-semibold text-[#395778]">
                  <p className="flex items-center gap-2">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4 shrink-0 text-[#1264cc]"
                    >
                      <path d="M8 2v4" />
                      <path d="M16 2v4" />
                      <rect width="18" height="18" x="3" y="4" rx="2" />
                      <path d="M3 10h18" />
                    </svg>
                    {e.dateLabel}
                  </p>
                  <p className="flex items-center gap-2">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4 shrink-0 text-[#1264cc]"
                    >
                      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {e.venue}
                  </p>
                </div>

                {/* line-clamp-3 keeps all cards a clean, matching height even with longer descriptions */}
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#395778]">
                  {e.summary}
                </p>

                {e.recap && (
                  <p className="mt-3 rounded-xl bg-[#f2f8ff] p-2.5 text-xs leading-relaxed text-[#395778]">
                    {e.recap}
                  </p>
                )}

                {e.registrationUrl && (
                  <div className={`mt-5 pt-1 ${!isActive ? "pointer-events-none" : ""}`}>
                    <ExternalAnchor
                      href={e.registrationUrl}
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-5 py-2.5 text-sm font-black text-[var(--ink)] shadow-[0_4px_0_rgba(15,93,178,0.24)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#ffe066]"
                    >
                      Register
                    </ExternalAnchor>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* CONTROLS: Left arrow, pagination dots, and right arrow (only shown when 2+ events exist) */}
      {total > 1 && (
        <div className="mt-4 flex flex-col items-center gap-2">
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous event"
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[#bedefe] bg-white text-[#1264cc] shadow-md transition hover:-translate-y-0.5 hover:bg-[#edf7ff]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <div className="flex items-center gap-2">
              {events.map((e, index) => {
                const isCurrent = index === active;
                return (
                  <button
                    key={e.slug}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Show event ${index + 1}: ${e.title}`}
                    aria-current={isCurrent ? "true" : undefined}
                    className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                      isCurrent
                        ? "w-7 bg-[var(--gold)] shadow-sm"
                        : "w-2.5 bg-white/60 hover:bg-white"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next event"
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[#bedefe] bg-white text-[#1264cc] shadow-md transition hover:-translate-y-0.5 hover:bg-[#edf7ff]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>

          <p className="text-xs font-bold tracking-wide text-white/85" aria-live="polite">
            {active + 1} / {total}
          </p>
        </div>
      )}
    </div>
  );
}
