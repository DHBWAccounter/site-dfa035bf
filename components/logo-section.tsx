"use client";

import Image from "next/image";

export function LogoSection() {
  return (
    <section className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-xs mx-auto text-center">
        <Image
          src="https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1486226923132-GES7LLNU167XSPW77W83/image-asset.png"
          alt="Bitcoin Association Switzerland Logo"
          width={227}
          height={238}
          className="w-full h-auto"
        />
        <div className="mt-2 text-[#B91C1C] text-lg font-medium">
          <div>Bitcoin Association</div>
          <div>Switzerland</div>
        </div>
      </div>
    </section>
  );
}
