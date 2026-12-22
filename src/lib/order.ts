import { site } from "@/content/site";

export function buildOrderMessage(productName?: string): string {
  const itemLine = productName ? `Item: ${productName}` : "Item: ";
  return [
    "Hi Jonah, I’d like to ask about an order from Jonah’s Bakes.",
    itemLine,
    "Size or quantity: ",
    "Requested date: ",
    "",
    "Please let me know about availability and any other details.",
  ].join("\n");
}

export function createOrderLinks(productName?: string) {
  const body = buildOrderMessage(productName);
  const subject = productName
    ? `Order enquiry: ${productName}`
    : "Order enquiry — Jonah’s Bakes";

  return {
    mailtoHref: `mailto:${site.orderEmail}?${new URLSearchParams({ subject, body })}`,
    smsHref: `sms:${site.orderSms}?body=${encodeURIComponent(body)}`,
  };
}
