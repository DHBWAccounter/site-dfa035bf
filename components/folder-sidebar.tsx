"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const membershipLinks = [
  {
    label: "Private",
    href: "/private",
  },
  {
    label: "Corporate",
    href: "/corporate",
  },
  {
    label: "Our Corporate Members",
    href: "/our-corporate-members",
  },
];

export function FolderSidebar() {
  const pathname = usePathname();

  return (
    <nav className="py-4">
      <h2 className="text-[#3D9991] text-sm font-normal mb-4 lowercase">membership</h2>
      <ul className="space-y-3">
        {membershipLinks.map((link) => (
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
