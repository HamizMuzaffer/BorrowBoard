"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  {
    href: "/board",
    label: "The board",
    short: "Board",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    href: "/items/new",
    label: "List an item",
    short: "List",
    cta: true,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
        <path d="M12 5v14M5 12h14" />
      </svg>
    ),
  },
  {
    href: "/my-stuff",
    label: "My Stuff",
    short: "My Stuff",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 7h18v13H3zM8 7V4h8v3" />
      </svg>
    ),
  },
];

/**
 * App navigation. On wide screens: text links in the top bar.
 * On phones (CSS): a fixed bottom tab bar with a "+ List" button in the middle.
 */
export function AppNav() {
  const path = usePathname();
  return <AppNavLinks path={path} />;
}

/** Same links without an active tab, used while the route is still resolving. */
export function AppNavLinks({ path = "" }: { path?: string }) {
  return (
    <nav className="appnav" aria-label="App">
      {LINKS.map((l) => {
        const active = l.href === "/items/new" ? path === l.href : path.startsWith(l.href);
        return (
          <Link key={l.href} href={l.href} className={`appnav-link${l.cta ? " appnav-cta" : ""}`} aria-current={active ? "page" : undefined}>
            {l.icon}
            <span className="appnav-long">{l.label}</span>
            <span className="appnav-short">{l.short}</span>
          </Link>
        );
      })}
    </nav>
  );
}
