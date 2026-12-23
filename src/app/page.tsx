import type { Metadata } from "next";
import Image from "next/image";
import { HeroVideo } from "@/components/HeroVideo";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Coming soon",
  description:
    "Jonah’s Bakes is getting ready to share home-baked cakes, Filipino favourites, breads, and pastries. Our new website is coming soon.",
};

export default function HomePage() {
  return (
    <section
      aria-labelledby="coming-soon-title"
      className="relative isolate flex min-h-svh items-center overflow-hidden bg-[var(--cocoa)] text-[var(--ground)]"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-poster.jpg?v=20261222"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <HeroVideo />
        <div className="absolute inset-0 bg-gradient-to-r from-[color-mix(in_srgb,var(--cocoa)_88%,transparent)] via-[color-mix(in_srgb,var(--cocoa)_58%,transparent)] to-[color-mix(in_srgb,var(--cocoa)_22%,transparent)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[color-mix(in_srgb,var(--cocoa)_45%,transparent)] via-transparent to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-20 md:py-28">
        <div className="max-w-2xl">
          <Image
            src="/images/logo/jonahs_logo.svg?v=20261222"
            width={160}
            height={160}
            alt="Jonah’s Bakes logo"
            priority
            className="fade-up mb-4 h-24 w-24 object-contain sm:mb-7 sm:h-40 sm:w-40"
          />
          <p className="fade-up inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-[var(--butter)] sm:text-sm">
            <span aria-hidden="true" className="h-px w-8 bg-[var(--butter)]" />
            Coming soon
          </p>
          <h1
            id="coming-soon-title"
            className="fade-up fade-up-delay-1 mt-4 font-[family-name:var(--font-display)] text-4xl leading-[1.05] tracking-tight sm:mt-6 sm:text-6xl md:text-7xl"
          >
            Something sweet is on the way.
          </h1>
          <p className="fade-up fade-up-delay-2 mt-4 max-w-xl text-base leading-7 text-[color-mix(in_srgb,var(--ground)_90%,transparent)] sm:mt-6 sm:text-lg sm:leading-8">
            We’re getting the ovens ready and putting the finishing touches on
            our new website. Soon, you’ll find home-baked cakes, Filipino
            favourites, breads, and pastries from {site.name}.
          </p>
          <p className="fade-up fade-up-delay-3 mt-6 font-[family-name:var(--font-editorial)] text-lg italic text-[var(--butter)] sm:mt-8 sm:text-xl">
            Baked with care, made to share.
          </p>
        </div>
      </div>
    </section>
  );
}
