import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Order",
  description:
    "Place Jonah's Bakes orders by email or SMS. Sample contact details for this preview.",
};

export default function OrderPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
        Ordering
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-[var(--cocoa)] md:text-5xl">
        Email or SMS — no online cart
      </h1>
      <p className="mt-6 text-lg text-[var(--muted)]">
        This preview does not take payments or store orders. When you are ready,
        send a message with the product name, pack or size, and requested date. We
        will confirm availability and pickup details by reply.
      </p>

      <div className="mt-10 space-y-6 border border-[var(--line)] bg-[var(--soft)]/70 p-6 md:p-8">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--cocoa)]">
            Email
          </h2>
          <a
            href={`mailto:${site.email}`}
            data-testid="contact-email"
            className="mt-2 inline-block text-xl text-[var(--cocoa)] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
          >
            {site.email}
          </a>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--cocoa)]">
            SMS
          </h2>
          <a
            href={`sms:${site.sms}`}
            data-testid="contact-sms"
            className="mt-2 inline-block text-xl text-[var(--cocoa)] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
          >
            {site.smsDisplay}
          </a>
        </div>
        <p className="text-sm text-[var(--muted)]">{site.sampleNotice}</p>
      </div>

      <ol className="mt-10 list-decimal space-y-3 pl-5 text-[var(--muted)]">
        <li>Pick a product from Cakes or Bread &amp; Pastries.</li>
        <li>Review the pack or size and choose a requested date on the product page.</li>
        <li>Open Email this order or Text this order — your message app opens with the details filled in.</li>
      </ol>

      <Link
        href="/cakes"
        className="mt-10 inline-flex rounded-sm bg-[var(--coral)] px-5 py-3 text-sm font-semibold text-[var(--coral-ink)] transition-colors hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
      >
        Browse cakes
      </Link>
    </div>
  );
}
