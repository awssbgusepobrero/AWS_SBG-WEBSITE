import type { ReactNode } from "react";

/**
 * Use for every link that leaves the site. Enforces https and
 * rel="noopener noreferrer" so external pages can't control this tab.
 */
export function ExternalAnchor({
  href,
  children,
  className = "hover:underline",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  if (!href.startsWith("https://")) {
    throw new Error(`ExternalAnchor only allows https:// links (got "${href}")`);
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
