import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { createOrderLinks } from "@/lib/order";

export const metadata: Metadata = {
  title: "Ordering Cakes, Breads & Pastries",
  description:
    "Learn what to include when enquiring about a made-to-order cake, Filipino bread, or pastry from Jonah's Bakes.",
};

export default function OrderPage() {
  const links = createOrderLinks();

  return (
    <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
        Made to order
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-[var(--cocoa)] md:text-5xl">
        Ask Jonah about an order
      </h1>
      <p className="mt-6 text-lg leading-8 text-[var(--muted)]">
        I make cakes, breads, and pastries to share for celebrations, family
        gatherings, and everyday treats. To ask about an order, get in touch
        with me directly and tell me what you have in mind. I’ll reply about
        availability and the details for your request.
      </p>

      <section className="mt-10 border border-[var(--line)] bg-[var(--soft)]/70 p-6 md:p-8">
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-[var(--cocoa)]">
          Contact Jonah
        </h2>
        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
          These email and phone details are placeholders for now. They will be
          replaced with Jonah’s real contact information before launch.
        </p>
        <ul className="mt-5 space-y-3 text-[var(--muted)]">
          <li>
            Email: {" "}
            <a
              href={links.mailtoHref}
              data-testid="contact-email"
              className="text-[var(--cocoa)] underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
            >
              {site.orderEmail}
            </a>
          </li>
          <li>
            SMS: {" "}
            <a
              href={links.smsHref}
              data-testid="contact-sms"
              className="text-[var(--cocoa)] underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
            >
              {site.orderSmsDisplay}
            </a>
          </li>
        </ul>
      </section>

      <section className="mt-8 border border-[var(--line)] bg-[var(--soft)]/70 p-6 md:p-8">
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-[var(--cocoa)]">
          What to include in your enquiry
        </h2>
        <ul className="mt-5 list-disc space-y-3 pl-5 leading-7 text-[var(--muted)]">
          <li>The cake, bread, or pastry you’re interested in</li>
          <li>The size or quantity you have in mind</li>
          <li>The date you would like your order</li>
          <li>Any flavour ideas, custom details, or ingredient questions</li>
        </ul>
      </section>

      <p className="mt-8 leading-7 text-[var(--muted)]">
        Every request is a little different. I’ll let you know what I can make
        and help work through the details with you.
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/cakes"
          className="inline-flex rounded-sm bg-[var(--coral)] px-5 py-3 text-sm font-semibold text-[var(--coral-ink)] transition-colors hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
        >
          Explore cakes
        </Link>
        <Link
          href="/bread-pastries"
          className="inline-flex rounded-sm border border-[var(--cocoa)] px-5 py-3 text-sm font-semibold text-[var(--cocoa)] transition-colors hover:bg-[var(--soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
        >
          Explore breads &amp; pastries
        </Link>
      </div>
    </div>
  );
}
