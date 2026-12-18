import Link from "next/link";
import { NAV, SITE } from "@/lib/links";

/**
 * Functional skeleton wired to src/lib/links.ts.
 * UI team (Hya, Josh): own the design and the mobile menu. Keep links sourced from links.ts.
 */
export function SiteHeader() {
  return (
    <header className="border-b border-black/10 dark:border-white/10">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="font-semibold">
          {SITE.shortName}
        </Link>
        <ul className="flex flex-wrap gap-4 text-sm">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:underline">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
