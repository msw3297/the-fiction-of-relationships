"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

type Props = {
  href: string;
  label: string;
};

export default function NavLink({ href, label }: Props) {
  const pathname = usePathname();

  return (
    <Link
      className={clsx(
        `
        font-alegreya
        text-(--main-text-color)
        hover:text-(--highlight-text-color)
        `,
        {
          "text-[var(--highlight-text-color)]": pathname === href,
        },
      )}
      href={href}
    >
      {label}
    </Link>
  );
}
