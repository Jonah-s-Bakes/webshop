import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Meet Jonah",
  description:
    "Meet Jonah, the home baker behind Jonah's Bakes. Discover her love of cakes, breads, pastries, and Filipino favourites like ube, Spanish bread, puto, and sylvannas.",
};

const storyImage = "/images/about/jonah-portrait.jpg?v=20261222";

export default function AboutPage() {
  return (
    <div>
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-[1.05fr_0.95fr] md:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
              Meet the baker
            </p>
            <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl leading-tight text-[var(--cocoa)] md:text-6xl">
              Hi, I’m Jonah. Welcome to my home bakery.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--muted)]">
              Jonah’s Bakes grew from a lifelong love of baking. I make cakes,
              breads, and pastries from our family kitchen, and I love sharing
              new flavours and familiar favourites with others.
            </p>
          </div>
          <figure className="relative aspect-[4/3] overflow-hidden rounded-sm bg-[var(--soft)]">
            <Image
              src={storyImage}
              alt="Jonah, the home baker behind Jonah’s Bakes"
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
              priority
            />
          </figure>
        </div>
      </section>

      <section className="bg-[var(--soft)]">
        <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
          <h2 className="font-[family-name:var(--font-display)] text-3xl text-[var(--cocoa)] md:text-4xl">
            A joy in the everyday
          </h2>
          <div className="mt-6 space-y-5 text-base leading-8 text-[var(--muted)] md:text-lg">
            <p>
              I’ve always loved making cakes, breads, and pastries. I enjoy
              trying new flavours, learning as I go, and sharing whatever comes
              out of the oven with the people around me.
            </p>
            <p>
              Baking is also a way for me to slow down and settle into the
              moment. Measuring, mixing, and shaping each bake gives me a
              little creative space of my own—and seeing someone enjoy the
              finished treat makes it even sweeter.
            </p>
            <p>
              What began as a hobby gradually became Jonah’s Bakes, a small
              home bakery I’ve built one order at a time. From our family
              kitchen, I’ve developed my own bakes, welcomed returning
              customers, and taken part in collaborations, all with the care
              and curiosity that first drew me to baking.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
            Flavours close to home
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl text-[var(--cocoa)] md:text-4xl">
            A little piece of our Filipino roots
          </h2>
          <p className="mt-5 text-base leading-8 text-[var(--muted)] md:text-lg">
            Alongside cakes and pastries, I make Filipino favourites like
            Spanish bread, ube creations, puto, and sylvannas. Some are familiar
            treats that bring back memories; others are my own ways of
            exploring flavours I love. I hope there is something here that
            feels like home—and something new to discover, too.
          </p>
          <p className="mt-5 text-base leading-8 text-[var(--muted)] md:text-lg">
            Jonah’s Bakes is still growing, but at its heart it remains what it
            has always been: me making the things I love and sharing them with
            others.
          </p>
          <Link
            href="/cakes"
            className="mt-8 inline-flex rounded-sm bg-[var(--coral)] px-5 py-3 text-sm font-semibold text-[var(--coral-ink)] transition-colors hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
          >
            Explore Jonah’s bakes
          </Link>
        </div>
      </section>
    </div>
  );
}
