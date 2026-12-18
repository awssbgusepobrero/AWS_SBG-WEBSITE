/**
 * Single source of truth for every external link on the site.
 * Navbar, footer, Join page and Home all import from here, so changing
 * a URL (e.g. a new Operations Google Form) is a one-line edit.
 *
 * Set a value to `null` to hide that link everywhere until it is confirmed.
 */

export type ExternalLink = {
  label: string;
  href: string | null;
  description?: string;
};

export const SITE = {
  name: "AWS Student Builder Group Aquila",
  shortName: "AWS SBG Aquila",
  url: "https://awssbgaquila.cloud",
  contactEmail: "awssbgusepobrero@gmail.com",
} as const;

export const LINKS = {
  builderCenter: {
    label: "AWS Builder Center",
    href: "https://builder.aws.com",
    description: "Official AWS community hub for builders.",
  },
  linktree: {
    label: "Linktree",
    href: "https://linktr.ee/awssbgaquila",
    description: "All official chapter links in one place.",
  },
  miniLms: {
    label: "Cloud Builder Pathway (Mini-LMS)",
    // TODO(Mini-LMS team): confirm production URL.
    href: null,
    description: "Self-paced cloud learning pathway for members.",
  },
  membershipForm: {
    label: "Membership Registration Form",
    // TODO(Operations team): paste the official Google Form link.
    href: null,
    description: "Operations team's official member registration form.",
  },
  facebook: {
    label: "Facebook Page",
    // TODO: confirm page URL.
    href: null,
  },
  linkedin: {
    label: "LinkedIn",
    // TODO: confirm page URL.
    href: null,
  },
} satisfies Record<string, ExternalLink>;

export type LinkKey = keyof typeof LINKS;

/** Returns only links that have a confirmed URL. */
export function activeLinks(keys: LinkKey[]): (ExternalLink & { href: string })[] {
  return keys
    .map((k) => LINKS[k] as ExternalLink)
    .filter((l): l is ExternalLink & { href: string } => typeof l.href === "string");
}

/** Internal navigation, in display order. */
export const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Team", href: "/team" },
  { label: "Partners", href: "/partners" },
  { label: "Join", href: "/join" },
] as const;

export const LEGAL_NAV = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
] as const;

export const DISCLAIMER =
  "AWS Student Builder Group Aquila is a student-led community. It is not an official part of, " +
  "nor endorsed by, Amazon Web Services, Inc. or its affiliates. AWS and related marks are " +
  "trademarks of Amazon.com, Inc. or its affiliates.";
