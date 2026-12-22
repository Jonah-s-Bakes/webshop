import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OrderActions } from "@/components/OrderActions";
import type { Product } from "@/content/site";

type ProductParams = Promise<{ slug: string }>;

export async function generateProductMetadata(
  params: ProductParams,
  products: Product[],
): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) {
    return { title: "Product not found" };
  }
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

type ProductDetailsPageProps = {
  params: ProductParams;
  products: Product[];
  listingHref: string;
  listingLabel: string;
};

export function ProductDetailsPage(props: ProductDetailsPageProps) {
  return (
    <Suspense fallback={<ProductDetailsFallback />}>
      <ProductDetails {...props} />
    </Suspense>
  );
}

async function ProductDetails({
  params,
  products,
  listingHref,
  listingLabel,
}: ProductDetailsPageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
      <p className="text-sm text-[var(--muted)]">
        <Link
          href={listingHref}
          className="underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
        >
          {listingLabel}
        </Link>{" "}/ {product.name}
      </p>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:items-start">
        <div className="relative aspect-[4/5] overflow-hidden bg-[var(--soft)]">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="space-y-8">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-4xl text-[var(--cocoa)] md:text-5xl">
              {product.name}
            </h1>
            <p className="mt-3 text-lg text-[var(--muted)]">{product.description}</p>
          </div>

          <p className="text-sm text-[var(--muted)]">{product.allergenNote}</p>

          <OrderActions product={product} />
        </div>
      </div>
    </article>
  );
}

function ProductDetailsFallback() {
  return (
    <article
      className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16"
      aria-busy="true"
    >
      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:items-start">
        <div className="aspect-[4/5] bg-[var(--soft)]" aria-hidden="true" />
        <div className="space-y-8">
          <div className="h-12 w-3/4 bg-[var(--soft)]" aria-hidden="true" />
          <div className="h-24 bg-[var(--soft)]" aria-hidden="true" />
          <div className="h-40 bg-[var(--soft)]" aria-hidden="true" />
          <p className="sr-only">Loading product details</p>
        </div>
      </div>
    </article>
  );
}
