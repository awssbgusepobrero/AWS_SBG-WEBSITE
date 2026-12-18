import Link from "next/link";
import { DISCLAIMER, LEGAL_NAV, SITE, activeLinks } from "@/lib/links";
import { ExternalAnchor } from "@/components/external-anchor";

export function SiteFooter() {
  const external = activeLinks(["builderCenter", "linktree", "miniLms", "facebook", "linkedin"]);

  return (
    <footer className="border-t border-black/10 dark:border-white/10">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 text-sm">
        <ul className="flex flex-wrap gap-4">
          {external.map((l) => (
            <li key={l.href}>
              <ExternalAnchor href={l.href}>{l.label}</ExternalAnchor>
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap gap-4">
          {LEGAL_NAV.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:underline">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="max-w-3xl text-xs opacity-70">{DISCLAIMER}</p>
        <p className="text-xs opacity-70">© {SITE.shortName}</p>
      </div>
    </footer>
  );
}
