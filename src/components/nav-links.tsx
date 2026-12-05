"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLinks({
  items,
  className,
  label = "Primary",
}: {
  items: { href: string; label: string; exact?: boolean }[];
  className?: string;
  label?: string;
}) {
  const path = usePathname();
  return (
    <nav className={className} aria-label={label}>
      {items.map((item) => {
        const active = item.exact ? path === item.href : path === item.href || path.startsWith(`${item.href}/`);
        return (
          <Link key={item.href} href={item.href} prefetch={false} aria-current={active ? "page" : undefined}>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
