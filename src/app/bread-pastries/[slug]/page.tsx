import type { Metadata } from "next";
import { ProductDetailsPage, generateProductMetadata } from "@/components/ProductDetails";
import { breadAndPastries } from "@/content/site";

type BreadAndPastriesPageProps = PageProps<"/bread-pastries/[slug]">;

export function generateStaticParams() {
  return breadAndPastries.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: BreadAndPastriesPageProps): Promise<Metadata> {
  return generateProductMetadata(params, breadAndPastries);
}

export default function ProductPage({ params }: BreadAndPastriesPageProps) {
  return (
    <ProductDetailsPage
      params={params}
      products={breadAndPastries}
      listingHref="/bread-pastries"
      listingLabel="Bread & Pastries"
    />
  );
}
