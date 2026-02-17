"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const newsLinks = [
  {
    label: "News",
    href: "/bitcoin-association-switzerland",
  },
  {
    label: "Archive",
    href: "/archive",
  },
];

export function NewsSidebar() {
  const pathname = usePathname();

  return (
    <nav className="py-4">
      <h2 className="text-[#3D9991] text-sm font-normal mb-4 lowercase">News</h2>
      <ul className="space-y-3">
        {newsLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={cn(
                "text-xs uppercase tracking-wider transition-colors",
                pathname === link.href
                  ? "text-[#1F1F1F] font-medium"
                  : "text-[#1F1F1F]/60 hover:text-[#1F1F1F]"
              )}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
