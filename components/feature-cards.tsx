"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const features = [
  {
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1563354199228-0X8V4KH8AJ67UZI0QY6Z/1.jpg",
    title: "About",
    description: "Find out about our organization and mission.",
    link: "/about-1",
    linkText: "Learn More",
  },
  {
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1563354353803-U6B96VGNWCKLD4E8VRHD/bas_gv_2018_bw.jpeg",
    title: "Join Us",
    description: "You can become a contributor to our cause, or participate yourself.",
    link: "/meetups-events",
    linkText: "Find Out How",
  },
];

export function FeatureCards() {
  return (
    <section className="py-8 lg:py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              {/* Image */}
              <div className="relative aspect-[3/2] w-full overflow-hidden mb-6">
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-cover grayscale"
                />
              </div>
              
              {/* Content */}
              <h3 className="text-lg uppercase tracking-widest mb-3">
                <Link
                  href={feature.link}
                  className="text-[#3D9991] hover:underline transition-colors"
                >
                  {feature.title}
                </Link>
              </h3>
              <p className="text-[#1F1F1F]/70 text-sm mb-4 max-w-xs mx-auto">
                {feature.description}
              </p>
              <Link
                href={feature.link}
                className="inline-flex items-center gap-1 text-[#3D9991] text-sm hover:underline transition-colors"
              >
                {feature.linkText}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
