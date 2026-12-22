import Link from "next/link";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--line)] bg-[var(--soft)]">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-[1.3fr_1fr_1fr] md:px-8">
        <div>
          <p className="font-[family-name:var(--font-display)] text-2xl text-[var(--cocoa)]">
            {site.name}
          </p>
          <p className="mt-2 max-w-sm text-[var(--muted)]">{site.tagline}</p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-[var(--muted)]">
            A small home bakery sharing cakes, breads, pastries, and Filipino
            flavours made with care.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--cocoa)]">
            Explore the menu
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[var(--muted)]">
            <li><Link className="hover:text-[var(--cocoa)] hover:underline" href="/cakes">Celebration cakes</Link></li>
            <li><Link className="hover:text-[var(--cocoa)] hover:underline" href="/bread-pastries">Bread &amp; pastries</Link></li>
            <li><Link className="hover:text-[var(--cocoa)] hover:underline" href="/about">Meet Jonah</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--cocoa)]">
            Ordering
          </h2>
          <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
            Jonah’s bakes are made to order. Read what to include when you ask
            about a cake, bread, or pastry.
          </p>
          <Link
            href="/order"
            className="mt-3 inline-block text-sm text-[var(--cocoa)] underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
          >
            How to enquire
          </Link>
        </div>
      </div>
    </footer>
  );
}
