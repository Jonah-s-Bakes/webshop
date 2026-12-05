import type { Metadata } from "next";
import { CakeCard } from "@/components/CakeCard";
import { Section } from "@/components/Section";
import { cakes } from "@/content/site";

export const metadata: Metadata = {
  title: "Menu",
  description: "Sample cake menu for Jonah's Bakes. Prices and availability are placeholders.",
};

export default function MenuPage() {
  return (
    <Section
      title="Sample menu"
      description="Ten celebration cakes for this preview. Open a cake for its 8-inch size, allergen notes, and email or SMS ordering."
    >
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {cakes.map((cake) => (
          <CakeCard key={cake.slug} cake={cake} />
        ))}
      </div>
    </Section>
  );
}
