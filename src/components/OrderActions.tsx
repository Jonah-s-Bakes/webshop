"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/content/site";
import { createOrderLinks } from "@/lib/order";

type OrderActionsProps = {
  product: Product;
};

export function OrderActions({ product }: OrderActionsProps) {
  const [optionId, setOptionId] = useState(product.options[0]?.id ?? "");
  const [requestedDate, setRequestedDate] = useState("");

  const links = useMemo(
    () =>
      createOrderLinks({
        product,
        optionId,
        requestedDate,
      }),
    [product, optionId, requestedDate],
  );

  return (
    <div className="space-y-5 rounded-sm border border-[var(--line)] bg-[var(--soft)]/60 p-5 md:p-6">
      <div>
        <h2 className="font-[family-name:var(--font-display)] text-2xl text-[var(--cocoa)]">
          Order by email or SMS
        </h2>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Choose an option and date, then open your email or messages app. Nothing is
          sent from this website.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm text-[var(--cocoa)]">
          <span className="mb-1.5 block font-medium">{product.optionLabel}</span>
          <select
            value={optionId}
            onChange={(event) => setOptionId(event.target.value)}
            disabled={product.options.length <= 1}
            className="w-full rounded-sm border border-[var(--line)] bg-[var(--ground)] px-3 py-2.5 text-[var(--cocoa)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
          >
            {product.options.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label} · {option.details}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm text-[var(--cocoa)]">
          <span className="mb-1.5 block font-medium">Requested date</span>
          <input
            type="date"
            value={requestedDate}
            onChange={(event) => setRequestedDate(event.target.value)}
            className="w-full rounded-sm border border-[var(--line)] bg-[var(--ground)] px-3 py-2.5 text-[var(--cocoa)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
          />
        </label>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={links.mailtoHref}
          data-testid="order-email"
          className="inline-flex items-center justify-center rounded-sm bg-[var(--coral)] px-5 py-3 text-center text-sm font-semibold text-[var(--coral-ink)] transition-colors hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
        >
          Email this order
        </a>
        <a
          href={links.smsHref}
          data-testid="order-sms"
          className="inline-flex items-center justify-center rounded-sm border border-[var(--cocoa)] bg-transparent px-5 py-3 text-center text-sm font-semibold text-[var(--cocoa)] transition-colors hover:bg-[var(--ground)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
        >
          Text this order
        </a>
      </div>
    </div>
  );
}
