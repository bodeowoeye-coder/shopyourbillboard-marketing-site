import Image from "next/image";
import { Button } from "@/components/Button";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[94vh] items-center overflow-hidden px-5 py-28 text-white md:px-12 lg:px-20">
      <Image
        src="/images/hero-billboard-marketplace.png"
        alt="Premium billboards along a modern Nigerian city roadway"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,14,18,0.9)_0%,rgba(8,14,18,0.72)_36%,rgba(8,14,18,0.22)_74%),linear-gradient(0deg,rgba(8,14,18,0.68)_0%,rgba(8,14,18,0)_38%)]" />
      <div className="relative z-10 w-full max-w-3xl">
        <p className="mb-3 text-xs font-extrabold uppercase tracking-normal text-gold">
          Nigeria&apos;s Outdoor Advertising Marketplace
        </p>
        <h1 className="text-5xl font-extrabold leading-[0.95] tracking-normal sm:text-6xl lg:text-8xl">
          ShopYourBillboard
        </h1>
        <p className="mt-5 text-2xl font-extrabold leading-tight text-skywash md:text-4xl">
          Find. Compare. Book. Advertise.
        </p>
        <p className="mt-6 max-w-2xl text-base leading-7 text-white/85 md:text-lg">
          Discover, evaluate, book, and manage billboard campaigns from a single intelligent marketplace built for
          brands, agencies, and media owners.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="https://app.shopyourbillboard.com" className="px-6 py-4 text-base">
            Search Billboards
          </Button>
          <Button href="https://app.shopyourbillboard.com" variant="owner" className="px-6 py-4 text-base">
            List Your Billboard
          </Button>
        </div>
      </div>
    </section>
  );
}
