"use client";

import Link from "next/link";

const donors = [
  {
    name: "Daniel Gutenberg",
    href: "http://www.gutenberg.ch/",
  },
  {
    name: "William Taborda",
    href: null,
  },
  {
    name: "Andre Drommershausen",
    href: null,
  },
  {
    name: "Thierry Fragniere",
    href: "https://thierryfragniere.ch/",
  },
];

export function GenerousDonors() {
  return (
    <section className="pt-8">
      <h2 className="text-3xl lg:text-4xl text-[#1F1F1F] text-center mb-6 font-normal">
        Generous Donors
      </h2>
      <p className="text-center mb-8 text-[#1F1F1F]/80 text-sm lg:text-base">
        The following individuals donated 1 Bitcoin or more to support our mission:
      </p>
      
      <div className="space-y-4 text-center">
        {donors.map((donor) => (
          <p key={donor.name} className="text-[#3D9991] font-medium">
            {donor.href ? (
              <Link
                href={donor.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {donor.name}
              </Link>
            ) : (
              donor.name
            )}
          </p>
        ))}
      </div>
    </section>
  );
}
