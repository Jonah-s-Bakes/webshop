import {
  buildMailtoHref,
  buildOrderMessage,
  buildSmsHref,
  type Cake,
} from "@/content/site";

export type OrderDraft = {
  cake: Cake;
  sizeId: string;
  requestedDate: string;
};

export function resolveSizeLabel(cake: Cake, sizeId: string): string {
  return cake.sizes.find((size) => size.id === sizeId)?.label ?? cake.sizes[0]?.label ?? "Standard";
}

export function createOrderLinks(draft: OrderDraft) {
  const sizeLabel = resolveSizeLabel(draft.cake, draft.sizeId);
  const body = buildOrderMessage({
    cakeName: draft.cake.name,
    sizeLabel,
    requestedDate: draft.requestedDate,
  });
  const subject = `Order request: ${draft.cake.name}`;

  return {
    sizeLabel,
    body,
    mailtoHref: buildMailtoHref(subject, body),
    smsHref: buildSmsHref(body),
  };
}
