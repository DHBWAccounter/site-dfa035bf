"use client";

import Image from "next/image";
import Link from "next/link";

const corporateMembers = [
  {
    name: "BitBox",
    href: "https://shiftcrypto.ch/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1596551209231-6DTNGQPKB6CHPIPF3GRS/02b+db-BitBox+margin+bkg-transparent.png",
    width: 124,
    height: 41,
  },
  {
    name: "Bitcoin Suisse",
    href: "https://www.bitcoinsuisse.com/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1539339845417-XB6KMLWHKWCXKYOIDQLL/full_logo_new.png",
    width: 124,
    height: 49,
  },
  {
    name: "Blockchain Source",
    href: "https://blockchainsource.ch/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1728027563887-9D9OLHIZYI2BQQB4XUNH/logo-354x59.png",
    width: 124,
    height: 21,
  },
  {
    name: "Crypto Finance",
    href: "https://www.cryptofinance.ch/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1556548120132-FDRR0QNN1G4YMFDGJHJO/Crypto-Finance-logo.jpg",
    width: 124,
    height: 33,
  },
  {
    name: "21 Analytics",
    href: "https://www.21analytics.ch/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1594364557839-RTANLGKYTOHNW3W7DWNB/Logo.png",
    width: 124,
    height: 24,
  },
  {
    name: "Tatoshi Services",
    href: "https://tatoshi-services.com/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1727654250834-4V6KRLIF5N1AROCN4JT1/Logo+Tatoshi+Services.png",
    width: 124,
    height: 38,
  },
  {
    name: "Apps with love",
    href: "https://appswithlove.com/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1624207019607-RBOKOAIK9P121899L034/Awl_Logo_17_black_rgb.png",
    width: 91,
    height: 70,
  },
  {
    name: "HODLING",
    href: "https://hodling.ch/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1624369670385-FICD1IXHLKO0KISG37QF/hodling-logo.png",
    width: 124,
    height: 22,
  },
  {
    name: "Alephium",
    href: "https://alephium.org/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1636130674575-E9EBWE86QJOH1R038Z47/image_2021-11-01_09-39-50.png",
    width: 124,
    height: 35,
  },
  {
    name: "Aktionariat",
    href: "https://aktionariat.com/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1636188901843-LKE49EDOBMHBW0NQLD2V/Aktionariat.jpg",
    width: 124,
    height: 17,
  },
  {
    name: "21 Lectures",
    href: "https://www.21lectures.com/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1681299724574-ROJH85FPQ8DDD36W8MKJ/yellow_black.png",
    width: 124,
    height: 18,
  },
  {
    name: "Incore Bank",
    href: "https://incorebank.ch/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1765804013568-ON3P0X10SFU43PP1GCK9/InC_Logotype_rgb-hex-1749C6_0724.jpg",
    width: 124,
    height: 26,
  },
  {
    name: "Pocket",
    href: null,
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1738872657909-DN85KSD3N76MHRTHKACR/pocket-light.png",
    width: 124,
    height: 40,
  },
  {
    name: "House of Satoshi",
    href: "https://www.house-of-satoshi.ch/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1726920586590-25CR1IXKQRR83AL62VQG/HoS.jpg",
    width: 110,
    height: 70,
  },
  {
    name: "Berglinde",
    href: "https://www.berglinde.com/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1726920800707-V2WQ0NY7MCAMG4F5W79I/Berglinde.jpg",
    width: 124,
    height: 41,
  },
  {
    name: "Infinity21",
    href: "https://infinity21.com/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1726921284073-GBCP6S64DOUMQOIC4OQL/Infintiy21_com.jpg",
    width: 124,
    height: 37,
  },
  {
    name: "SayNode",
    href: "https://www.saynode.ch/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1727568467135-P6HCSME3M25YDVSLY0BS/Logo+Saynode+B+transparent+%282%29.png",
    width: 72,
    height: 70,
  },
  {
    name: "NYM",
    href: "https://nymtech.net/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1728216316012-B4YYGCSVJ9I6K23GTI9R/nym_1200x630-2dfd28cf.png",
    width: 124,
    height: 65,
  },
  {
    name: "Zeus ATM",
    href: "https://zeusatm.ch/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1727568701020-HLH119V9BFJEPE1P3GM3/Zeus+Logo+ohne+Claim%403x.png",
    width: 124,
    height: 70,
  },
  {
    name: "Bitcoin Schweiz",
    href: "https://bitcoin-schweiz.ch/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1727571196505-TICAF3KK9275JC9NJGRW/Logo+bitcoin-schweiz.ch.jpg",
    width: 124,
    height: 14,
  },
  {
    name: "Lamassu",
    href: "https://lamassu.is/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1730642437107-NM6E7FDWMOGHSA5DJ1H9/logo-atms-colored-b-320px.png",
    width: 124,
    height: 30,
  },
  {
    name: "Scholarium",
    href: "http://scholarium.at/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1734428968346-05XILAMCMAT5R1B5GQ4C/scholarium-logo.png",
    width: 124,
    height: 22,
  },
  {
    name: "House of Test",
    href: "https://www.houseoftest.ch/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1734444147758-EDKRGTOED8C3F698QV1L/hot-logotype-black-rebels.png",
    width: 114,
    height: 70,
  },
  {
    name: "Relai",
    href: "https://relai.app/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1736800666643-VZ8Z4HLZQD4QEZN5FGMM/Relai_Julian+Liniger_.png",
    width: 124,
    height: 66,
  },
  {
    name: "Nakamochi",
    href: "https://nakamochi.io/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1741777487636-80VAQDB2JONCFEZ3M4XW/nakamochi-logo-black.png",
    width: 124,
    height: 29,
  },
  {
    name: "Bittr",
    href: "https://getbittr.com/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1742559399401-2H32H2A9OV1BSDEZ0MF9/Bittr+Logo+%281%29.png",
    width: 124,
    height: 67,
  },
  {
    name: "Unita",
    href: "https://unitafinance.ch/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1742910303034-A4PS8AGV0RLXQ0RU5EC7/unita.jpg",
    width: 124,
    height: 54,
  },
  {
    name: "NiceHash",
    href: "https://www.nicehash.com/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1744446762941-RQH7Y2A8OZXB8Z1ESJH9/logo_big_light.png",
    width: 124,
    height: 21,
  },
  {
    name: "Pandora Prime",
    href: "https://pandoraprime.ch/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1752831944031-GC9P7Z15VHE0EPSRTKU5/logo.png",
    width: 124,
    height: 41,
  },
  {
    name: "BitVault",
    href: "https://www.bitvault.sv/",
    image: "https://images.squarespace-cdn.com/content/v1/5895d62d2994ca86b0cd9807/1755722769067-OPN83O8PS2ETJIW4LY2G/BitVault-logo_transparent.png",
    width: 124,
    height: 36,
  },
];

export function CorporateMembers() {
  return (
    <section className="mb-16">
      <h1 className="text-3xl lg:text-4xl text-[#1F1F1F] text-center mb-6 font-normal">
        Corporate Members
      </h1>
      <div className="max-w-2xl mx-auto text-center mb-12 space-y-4 text-[#1F1F1F]/80 text-sm lg:text-base leading-relaxed">
        <p>
          The following organizations have chosen to support the work of the «Bitcoin Association Switzerland« (BAS) financially, through a corporate membership.
        </p>
        <p>
          The listed organizations are not liable for any conduct or official messages of the BAS; nor is the BAS responsible for the conduct and/or business of the listed organizations.
        </p>
      </div>
      
      {/* Logo Grid - 5 per row on large screens */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-8">
        {corporateMembers.map((member) => (
          <div key={member.name} className="flex items-center justify-center h-[70px]">
            {member.href ? (
              <Link
                href={member.href}
                target="_blank"
                rel="noopener noreferrer"
                className="relative w-full h-full flex items-center justify-center"
              >
                <Image
                  src={member.image}
                  alt={member.name}
                  width={member.width}
                  height={member.height}
                  className="object-contain max-h-full w-auto"
                />
              </Link>
            ) : (
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={member.width}
                  height={member.height}
                  className="object-contain max-h-full w-auto"
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
