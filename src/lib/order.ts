import {
  buildMailtoHref,
  buildOrderMessage,
  buildSmsHref,
  type Product,
} from "@/content/site";

export type OrderDraft = {
  product: Product;
  optionId: string;
  requestedDate: string;
};

export function resolveOptionLabel(product: Product, optionId: string): string {
  return product.options.find((option) => option.id === optionId)?.label ?? product.options[0]?.label ?? "Standard";
}

export function createOrderLinks(draft: OrderDraft) {
  const optionValue = resolveOptionLabel(draft.product, draft.optionId);
  const body = buildOrderMessage({
    productName: draft.product.name,
    optionLabel: draft.product.optionLabel,
    optionValue,
    requestedDate: draft.requestedDate,
  });
  const subject = `Order request: ${draft.product.name}`;

  return {
    optionValue,
    body,
    mailtoHref: buildMailtoHref(subject, body),
    smsHref: buildSmsHref(body),
  };
}
