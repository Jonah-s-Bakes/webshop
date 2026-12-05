import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "Sample bakery story for Jonah's Bakes.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
        About
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-[var(--cocoa)] md:text-5xl">
        {site.about.headline}
      </h1>
      <p className="mt-6 text-lg text-[var(--muted)]">{site.about.body}</p>
      <p className="mt-6 text-lg text-[var(--muted)]">{site.about.promise}</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/menu"
          className="rounded-sm bg-[var(--butter)] px-5 py-3 text-sm font-semibold text-[var(--butter-ink)] transition-colors hover:bg-[#c49214] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
        >
          Browse the menu
        </Link>
        <Link
          href="/order"
          className="rounded-sm border border-[var(--cocoa)] px-5 py-3 text-sm font-semibold text-[var(--cocoa)] transition-colors hover:bg-[var(--soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
        >
          How to order
        </Link>
      </div>
    </div>
  );
}
