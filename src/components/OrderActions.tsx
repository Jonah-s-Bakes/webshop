import Link from "next/link";
import type { Product } from "@/content/site";
import { createOrderLinks } from "@/lib/order";

type OrderActionsProps = {
  product: Product;
};

export function OrderActions({ product }: OrderActionsProps) {
  const links = createOrderLinks(product.name);

  return (
    <section className="space-y-3 rounded-sm border border-[var(--line)] bg-[var(--soft)]/60 p-5 md:p-6">
      <h2 className="font-[family-name:var(--font-display)] text-2xl text-[var(--cocoa)]">
        Interested in {product.name}?
      </h2>
      <p className="text-sm leading-6 text-[var(--muted)]">
        I make cakes and bakes to order. Share the date and size or quantity
        you have in mind, and ask about availability and ingredients.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={links.mailtoHref}
          data-testid="order-email"
          className="inline-flex items-center justify-center rounded-sm bg-[var(--coral)] px-5 py-3 text-center text-sm font-semibold text-[var(--coral-ink)] transition-colors hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
        >
          Email this enquiry
        </a>
        <a
          href={links.smsHref}
          data-testid="order-sms"
          className="inline-flex items-center justify-center rounded-sm border border-[var(--cocoa)] px-5 py-3 text-center text-sm font-semibold text-[var(--cocoa)] transition-colors hover:bg-[var(--ground)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
        >
          Text this enquiry
        </a>
      </div>
      <p className="text-xs leading-5 text-[var(--muted)]">
        The email and phone number are temporary placeholders and will be
        replaced with Jonah’s real contact details.
      </p>
      <Link
        href="/order"
        className="inline-block text-sm text-[var(--cocoa)] underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
      >
        What to include in an enquiry
      </Link>
    </section>
  );
}
