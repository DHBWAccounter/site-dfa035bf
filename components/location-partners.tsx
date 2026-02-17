"use client";

import Image from "next/image";
import Link from "next/link";

const locationPartners = [
  {
    name: "Trust Square",
    href: "https://www.trustsquare.ch/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1526644625552-BW81AAI2VT3SK71SIQPF/tr.jpg",
    width: 227,
    height: 54,
  },
  {
    name: "CV Labs",
    href: "https://www.cvlabs.com/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1537969038775-2CPBS6A53NYZK5B0HW1Y/CV_Labs_Logo.png",
    width: 186,
    height: 128,
  },
  {
    name: "Finance 2.0",
    href: "https://finance20.ch/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1597070217402-M7RUREYX7Q9I7SLT7PVY/unnamed.jpg",
    width: 227,
    height: 53,
  },
];

export function LocationPartners() {
  return (
    <section className="mb-16 pt-8">
      <h2 className="text-3xl lg:text-4xl text-[#1F1F1F] text-center mb-10 font-normal">
        Location Partners
      </h2>
      
      {/* Logo Grid - 3 per row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-8">
        {locationPartners.map((partner) => (
          <div key={partner.name} className="flex items-center justify-center h-[128px]">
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
