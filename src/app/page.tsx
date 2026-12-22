import Link from "next/link";
import Image from "next/image";
import { HeroVideo } from "@/components/HeroVideo";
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
            src="/images/hero-poster.jpg?v=20261222"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <HeroVideo />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--cocoa)] via-[color-mix(in_srgb,var(--cocoa)_55%,transparent)] to-[color-mix(in_srgb,var(--cocoa)_25%,transparent)]" />
        </div>

        <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-20">
          <h1 className="fade-up font-[family-name:var(--font-display)] text-4xl tracking-tight md:text-6xl lg:text-7xl">
            Home-baked cakes and Filipino favourites
          </h1>
          <p className="fade-up fade-up-delay-1 mt-4 max-w-xl font-[family-name:var(--font-editorial)] text-2xl font-medium md:text-3xl">
            {site.name} · Breads, pastries, and sweet treats made to share
          </p>
          <p className="fade-up fade-up-delay-2 mt-4 max-w-lg text-base text-[color-mix(in_srgb,var(--ground)_88%,transparent)] md:text-lg">
            I’m Jonah. I bake cakes, breads, and pastries from home, bringing
            together flavours I love and Filipino favourites made to share.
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
        title="Cakes from my home kitchen"
        description="Explore celebration cakes from Jonah’s Bakes, from Filipino ube and yema to mocha, mango, and chocolate favourites."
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
              Made for sharing
            </h2>
            <p className="mt-3 text-[var(--muted)]">
              From birthday cakes to a box of Filipino bread and pastries, each
              bake starts with a little conversation. Browse the menu and learn
              what to include when you ask about an order.
            </p>
            <Link
              href="/order"
              className="mt-6 inline-flex rounded-sm bg-[var(--coral)] px-5 py-3 text-sm font-semibold text-[var(--coral-ink)] transition-colors hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
            >
              How to enquire
            </Link>
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl text-[var(--cocoa)] md:text-4xl">
              Baking from our family kitchen
            </h2>
            <p className="mt-4 leading-7 text-[var(--muted)]">
              Jonah’s Bakes grew from my love of making cakes, breads, and
              pastries and sharing them with others. Filipino flavours such
              as ube, Spanish bread, puto, and sylvannas are close to my
              heart.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex rounded-sm border border-[var(--cocoa)] px-5 py-3 text-sm font-semibold text-[var(--cocoa)] transition-colors hover:bg-[var(--ground)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
            >
              Read Jonah’s story
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
