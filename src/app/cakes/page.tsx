import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { Section } from "@/components/Section";
import { cakes } from "@/content/site";

export const metadata: Metadata = {
  title: "Cakes",
  description: "Browse celebration cakes from Jonah's Bakes. Prices and availability are placeholders.",
};

export default function CakesPage() {
  return (
    <Section
      title="Cakes"
      description="Browse celebration cakes. Open a cake for its details, size, and email or SMS ordering."
    >
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {cakes.map((product) => (
          <ProductCard key={product.slug} product={product} hrefPrefix="/cakes" />
        ))}
      </div>
    </Section>
  );
}
