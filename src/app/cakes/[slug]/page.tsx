import type { Metadata } from "next";
import { ProductDetailsPage, generateProductMetadata } from "@/components/ProductDetails";
import { cakes } from "@/content/site";

type CakePageProps = PageProps<"/cakes/[slug]">;

export function generateStaticParams() {
  return cakes.map((cake) => ({ slug: cake.slug }));
}

export async function generateMetadata({ params }: CakePageProps): Promise<Metadata> {
  return generateProductMetadata(params, cakes);
}

export default function CakePage({ params }: CakePageProps) {
  return (
    <ProductDetailsPage
      params={params}
      products={cakes}
      listingHref="/cakes"
      listingLabel="Cakes"
    />
  );
}
