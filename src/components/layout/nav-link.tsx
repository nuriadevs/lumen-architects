"use client";

import { Link, usePathname } from "@/i18n/navigation";

type Props = { href: string; children: React.ReactNode };

export function NavLink({ href, children }: Props) {
  const pathname = usePathname();

  const isActive =
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className="link-underline inline-block rounded-sm px-1 py-2 text-sm uppercase tracking-widest text-foreground"
    >
      {children}
    </Link>
  );
}
