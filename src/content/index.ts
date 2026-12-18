import "server-only";
import { eventSchema, memberSchema, partnerSchema, postSchema, parseAll } from "@/lib/schemas";
import type { Event, Member, Partner, Post } from "@/lib/schemas";
import { TEAM_SECTIONS, SKILL_TRACKS } from "@/lib/schemas";

import eventsData from "./events.json";
import teamData from "./team.json";
import partnersData from "./partners.json";
import postsData from "./posts.json";

/**
 * Content data layer for the static (SSG) pages.
 * UI devs: import these functions — never import the JSON files directly.
 * Validation runs once when the module loads (i.e. at build time).
 */

const events = parseAll(eventSchema, eventsData, "event").filter((e) => e.published);
const team = parseAll(memberSchema, teamData, "member");
const partners = parseAll(partnerSchema, partnersData, "partner");
const posts = parseAll(postSchema, postsData, "post");

assertUniqueSlugs(events, "event");
assertUniqueSlugs(team, "member");
assertUniqueSlugs(partners, "partner");
assertUniqueSlugs(posts, "post");

// ---------- Events ----------
export function getEvents(): Event[] {
  return [...events].sort((a, b) => a.startsAt.localeCompare(b.startsAt));
}

export function getUpcomingEvents(now: Date = new Date()): Event[] {
  return getEvents().filter((e) => new Date(e.endsAt ?? e.startsAt) >= now);
}

export function getPastEvents(now: Date = new Date()): Event[] {
  return getEvents()
    .filter((e) => new Date(e.endsAt ?? e.startsAt) < now)
    .reverse();
}

export function getEventBySlug(slug: string): Event | undefined {
  return events.find((e) => e.slug === slug);
}

// ---------- Team (grouped by Section, then Skill Builder Track) ----------
export type TeamGroup = {
  section: (typeof TEAM_SECTIONS)[number];
  tracks: { track: (typeof SKILL_TRACKS)[number] | "General"; members: Member[] }[];
};

export function getTeamGrouped(): TeamGroup[] {
  return TEAM_SECTIONS.map((section) => {
    const inSection = team.filter((m) => m.section === section);
    const trackNames = [...SKILL_TRACKS, "General"] as const;
    const tracks = trackNames
      .map((track) => ({
        track,
        members: inSection.filter((m) => (m.track ?? "General") === track),
      }))
      .filter((t) => t.members.length > 0);
    return { section, tracks };
  }).filter((g) => g.tracks.length > 0);
}

// ---------- Partners ----------
export function getPartners(): Partner[] {
  const order = ["platinum", "gold", "silver", "community"];
  return [...partners].sort((a, b) => order.indexOf(a.tier) - order.indexOf(b.tier));
}

// ---------- Posts ----------
export function getLatestPosts(limit = 6): Post[] {
  return [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, limit);
}

function assertUniqueSlugs(items: { slug: string }[], label: string) {
  const seen = new Set<string>();
  for (const { slug } of items) {
    if (seen.has(slug)) throw new Error(`[content] Duplicate ${label} slug "${slug}"`);
    seen.add(slug);
  }
}
