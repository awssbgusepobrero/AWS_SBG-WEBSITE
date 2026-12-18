import { z } from "zod";

/**
 * Content schemas. Every entry in src/content is validated against these at
 * build time, so a malformed event/member/partner fails the build instead of
 * shipping a broken page.
 */

const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug must be lowercase-kebab-case");

const safeUrl = z
  .string()
  .url()
  .refine((u) => u.startsWith("https://"), "external links must use https://");

/** Local image under /public or an https URL. */
const imageSrc = z
  .string()
  .refine((s) => s.startsWith("/") || s.startsWith("https://"), "image must be /public path or https URL");

// ---------- Events ----------
export const EVENT_TYPES = ["workshop", "study-jam", "hackathon", "talk", "social"] as const;

export const eventSchema = z
  .object({
    slug,
    title: z.string().min(3).max(120),
    type: z.enum(EVENT_TYPES),
    summary: z.string().min(10).max(300),
    startsAt: z.iso.datetime({ offset: true }),
    endsAt: z.iso.datetime({ offset: true }).optional(),
    venue: z.string().min(2).max(160),
    banner: imageSrc.optional(),
    /** Registration link (Google Form for now; internal signup in Milestone 4). */
    registrationUrl: safeUrl.optional(),
    /** Post-event recap shown under "After Events". */
    recap: z.string().max(2000).optional(),
    published: z.boolean().default(true),
  })
  .strict()
  .refine((e) => !e.endsAt || e.endsAt >= e.startsAt, {
    message: "endsAt must be after startsAt",
    path: ["endsAt"],
  });

export type Event = z.infer<typeof eventSchema>;

// ---------- Team ----------
/** Team sections (grouping on the Team page, first level). */
export const TEAM_SECTIONS = [
  "Executive",
  "Software Engineering",
  "Operations",
  "Creatives",
  "Partnerships",
] as const;

/** Skill Builder Tracks (second-level grouping). TODO: confirm final track names. */
export const SKILL_TRACKS = [
  "Cloud Foundations",
  "Web & Serverless",
  "Data & AI/ML",
  "DevOps",
  "Security",
] as const;

export const memberSchema = z
  .object({
    slug,
    name: z.string().min(2).max(80),
    role: z.string().min(2).max(80),
    section: z.enum(TEAM_SECTIONS),
    track: z.enum(SKILL_TRACKS).optional(),
    photo: imageSrc.optional(),
    bio: z.string().max(400).optional(),
    /** Only public professional profiles. Never personal phone numbers or emails. */
    linkedin: safeUrl.optional(),
    github: safeUrl.optional(),
    /** Member gave consent to be shown publicly (Data Privacy Act, RA 10173). */
    consentToPublish: z.literal(true),
  })
  .strict();

export type Member = z.infer<typeof memberSchema>;

// ---------- Partners ----------
export const PARTNER_TIERS = ["platinum", "gold", "silver", "community"] as const;

export const partnerSchema = z
  .object({
    slug,
    name: z.string().min(2).max(100),
    tier: z.enum(PARTNER_TIERS),
    logo: imageSrc,
    website: safeUrl.optional(),
    blurb: z.string().max(300).optional(),
  })
  .strict();

export type Partner = z.infer<typeof partnerSchema>;

// ---------- Posts (Home: highlights / announcements) ----------
export const postSchema = z
  .object({
    slug,
    title: z.string().min(3).max(140),
    kind: z.enum(["announcement", "highlight", "workshop-update"]),
    publishedAt: z.iso.datetime({ offset: true }),
    excerpt: z.string().min(10).max(300),
    cover: imageSrc.optional(),
    /** Optional internal link (e.g. /events/slug) or https URL. */
    href: z.string().optional(),
  })
  .strict();

export type Post = z.infer<typeof postSchema>;

/** Parse a list and throw a readable build error naming the bad entry. */
export function parseAll<T>(schema: z.ZodType<T>, items: unknown[], label: string): T[] {
  return items.map((item, i) => {
    const r = schema.safeParse(item);
    if (!r.success) {
      const id = (item as { slug?: string })?.slug ?? `#${i}`;
      throw new Error(`[content] Invalid ${label} "${id}":\n${z.prettifyError(r.error)}`);
    }
    return r.data;
  });
}
