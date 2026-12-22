import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { Section } from "@/components/Section";
import { breadAndPastries } from "@/content/site";

export const metadata: Metadata = {
  title: "Bread & Pastries",
  description: "Browse breads and pastries from Jonah's Bakes. Prices and availability are placeholders.",
};

export default function BreadAndPastriesPage() {
  return (
    <Section
      title="Bread & Pastries"
      description="Filipino bakery favorites and sweet treats. Open a product for its details, pack size, and email or SMS ordering."
    >
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {breadAndPastries.map((product) => (
          <ProductCard key={product.slug} product={product} hrefPrefix="/bread-pastries" />
        ))}
      </div>
    </Section>
  );
}
