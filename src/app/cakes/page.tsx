import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { Section } from "@/components/Section";
import { cakes } from "@/content/site";

export const metadata: Metadata = {
  title: "Celebration Cakes",
  description:
    "Explore celebration cakes from Jonah's Bakes, including ube, yema, pistachio sans rival, mocha, mango, and chocolate cakes.",
};

export default function CakesPage() {
  return (
    <Section
      title="Cakes"
      description="From Filipino ube and yema cakes to mango, mocha, and chocolate favourites, each cake is made with care for sharing and celebrating."
    >
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {cakes.map((product) => (
          <ProductCard key={product.slug} product={product} hrefPrefix="/cakes" />
        ))}
      </div>
    </Section>
  );
}
