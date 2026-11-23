"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";

interface NavLinksProps {
  links: { href: string; label: string }[];
}

/** The menu. The page someone is on is underlined, and said so to a screen reader. */
export default function NavLinks({ links }: NavLinksProps) {
  const pathname = usePathname();
  const here = pathname.endsWith("/") ? pathname : `${pathname}/`;

  return (
    <nav aria-label={site.ui.menu}>
      <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem]">
        {links.map((link) => {
          const current = here === link.href;
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={current ? "page" : undefined}
                className={
                  current
                    ? "underline decoration-accent decoration-2 underline-offset-[0.35em]"
                    : "text-ink-soft hover:text-ink"
                }
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
