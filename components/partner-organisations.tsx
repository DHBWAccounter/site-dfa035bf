"use client";

import Image from "next/image";
import Link from "next/link";

const partners = [
  {
    name: "University of Basel - Center for Innovative Finance",
    href: "https://cif.unibas.ch/en/home/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1520356559322-8UKNRYQO16Z2GTXPRAML/Uni-Basel.png",
    width: 150,
    height: 90,
  },
  {
    name: "SICTIC - Swiss ICT Investor Club",
    href: "https://www.sictic.ch/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1540280919184-RH9SE12KSTY2777PXEUT/sictic_logo.png",
    width: 160,
    height: 43,
  },
  {
    name: "Swiss Blockchain Federation",
    href: "https://blockchainfederation.ch/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1569996178809-N8448S1PPEBRDGJHT0E9/sbf.png",
    width: 160,
    height: 56,
  },
  {
    name: "AvalBit",
    href: "https://avalbit.org/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1505118506741-Y72G6ITZERNQ8UOVVZLZ/a.png",
    width: 160,
    height: 77,
  },
  {
    name: "Hayekianer",
    href: "https://hayekianer.ch/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1505118506913-WWZRVR2S1AD9U92L462X/hayek.png",
    width: 160,
    height: 54,
  },
  {
    name: "Swiss Finance Startups",
    href: "https://www.swissfinancestartups.com/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1505118506935-BS73Y360VY3M5S58P3UC/sfs.png",
    width: 160,
    height: 41,
  },
  {
    name: "Swiss Fintech + Technology Association",
    href: "https://swissfinte.ch/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1506110586651-SVS7P6PJWLFNRMGH85OK/sfta-logo-tiny.png",
    width: 160,
    height: 33,
  },
  {
    name: "Blockchain for Europe",
    href: "https://www.blockchain4europe.eu/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1618314774016-HWBC7ALLQEVOIVV6IXOD/logo_B4E_titre_Plan+de+travail+1+%284%29.png",
    width: 160,
    height: 69,
  },
];

export function PartnerOrganisations() {
  return (
    <section className="mb-16 pt-8">
      <h2 className="text-3xl lg:text-4xl text-[#1F1F1F] text-center mb-6 font-normal">
        Partner Organisations
      </h2>
      <div className="max-w-2xl mx-auto text-center mb-12 space-y-4 text-[#1F1F1F]/80 text-sm lg:text-base leading-relaxed">
        <p>
          The following organizations have chosen to support the work of the «Bitcoin Association Switzerland« (BAS) through various means and services, other than a corporate membership..
        </p>
        <p>
          The listed organizations are not liable for any conduct or official messages of the BAS; nor is the BAS responsible for the conduct and/or business of the listed organizations.
        </p>
      </div>
      
      {/* Logo Grid - 4 per row on large screens */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-10">
        {partners.map((partner) => (
          <div key={partner.name} className="flex items-center justify-center h-[90px]">
            <Link
              href={partner.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-full h-full flex items-center justify-center"
            >
              <Image
                src={partner.image}
                alt={partner.name}
                width={partner.width}
                height={partner.height}
                className="object-contain max-h-full w-auto"
              />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
