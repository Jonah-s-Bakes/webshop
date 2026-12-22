import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { Section } from "@/components/Section";
import { cakes, site } from "@/content/site";

const bestSellers = cakes.filter((cake) => cake.bestSeller);

export default function HomePage() {
  return (
    <>
      <section className="relative isolate min-h-[78vh] overflow-hidden bg-[var(--cocoa)] text-[var(--ground)]">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.svg?v=20261222"
            alt="Celebration cake on a wooden table in soft bakery light"
            fill
            priority
            sizes="100vw"
            className="hero-media object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--cocoa)] via-[color-mix(in_srgb,var(--cocoa)_55%,transparent)] to-[color-mix(in_srgb,var(--cocoa)_25%,transparent)]" />
        </div>

        <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-20">
          <p className="fade-up font-[family-name:var(--font-display)] text-4xl tracking-tight md:text-6xl lg:text-7xl">
            {site.name}
          </p>
          <h1 className="fade-up fade-up-delay-1 mt-4 max-w-xl font-[family-name:var(--font-editorial)] text-2xl font-medium md:text-3xl">
            Soft layers for the days worth celebrating
          </h1>
          <p className="fade-up fade-up-delay-2 mt-4 max-w-lg text-base text-[color-mix(in_srgb,var(--ground)_88%,transparent)] md:text-lg">
            Browse the sample menu, then place your order by email or SMS. No cart —
            just a message with the product you want.
          </p>
          <div className="fade-up fade-up-delay-3 mt-8 flex flex-wrap gap-3">
            <Link
              href="/cakes"
              className="rounded-sm bg-[var(--coral)] px-5 py-3 text-sm font-semibold text-[var(--coral-ink)] transition-colors hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ground)]"
            >
              View cakes
            </Link>
            <Link
              href="/order"
              className="rounded-sm border border-[color-mix(in_srgb,var(--ground)_55%,transparent)] px-5 py-3 text-sm font-semibold text-[var(--ground)] transition-colors hover:bg-[color-mix(in_srgb,var(--ground)_12%,transparent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ground)]"
            >
              How to order
            </Link>
          </div>
        </div>
      </section>

      <Section
        title="Our best sellers"
        description="A short sample of cakes guests ask for most. Prices shown are starting points for this preview."
      >
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((cake, index) => (
            <div
              key={cake.slug}
              className={`fade-up fade-up-delay-${Math.min(index, 3)}`}
            >
              <ProductCard product={cake} hrefPrefix="/cakes" />
            </div>
          ))}
        </div>
      </Section>

      <section className="bg-[var(--soft)]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:px-8 md:py-20">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl text-[var(--cocoa)] md:text-4xl">
              Order by email or text
            </h2>
            <p className="mt-3 text-[var(--muted)]">
              Tell us the cake, size, and date. We will confirm availability and
              pickup details by reply — no online checkout in this preview.
            </p>
            <Link
              href="/order"
              className="mt-6 inline-flex rounded-sm bg-[var(--coral)] px-5 py-3 text-sm font-semibold text-[var(--coral-ink)] transition-colors hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
            >
              Start an order
            </Link>
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl text-[var(--cocoa)] md:text-4xl">
              Sample hours
            </h2>
            <ul className="mt-4 space-y-2 text-[var(--muted)]">
              {site.hours.map((row) => (
                <li key={row.day} className="flex justify-between gap-4 border-b border-[var(--line)] py-2">
                  <span className="text-[var(--cocoa)]">{row.day}</span>
                  <span>{row.time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-[var(--muted)]">{site.locationNote}</p>
          </div>
        </div>
      </section>
    </>
  );
}
