import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { Section } from "@/components/Section";
import { breadAndPastries } from "@/content/site";

export const metadata: Metadata = {
  title: "Bread & Pastries",
  description:
    "Discover Filipino breads and pastries from Jonah's Bakes, including Spanish bread, pandesal, puto, and sylvannas, alongside sweet bakery treats.",
};

export default function BreadAndPastriesPage() {
  return (
    <Section
      title="Bread & Pastries"
      description="Browse soft breads, sweet rolls, steamed rice cakes, and chilled Filipino desserts, baked in small batches from Jonah’s home bakery."
    >
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {breadAndPastries.map((product) => (
          <ProductCard key={product.slug} product={product} hrefPrefix="/bread-pastries" />
        ))}
      </div>
    </Section>
  );
}
