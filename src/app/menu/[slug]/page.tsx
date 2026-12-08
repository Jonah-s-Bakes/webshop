import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OrderActions } from "@/components/OrderActions";
import { cakes, formatPrice, getCake } from "@/content/site";

type CakePageProps = PageProps<"/menu/[slug]">;

export function generateStaticParams() {
  return cakes.map((cake) => ({ slug: cake.slug }));
}

export async function generateMetadata({
  params,
}: CakePageProps): Promise<Metadata> {
  const { slug } = await params;
  const cake = getCake(slug);
  if (!cake) {
    return { title: "Cake not found" };
  }
  return {
    title: cake.name,
    description: cake.shortDescription,
  };
}

export default function CakePage({ params }: CakePageProps) {
  return (
    <Suspense fallback={<CakeDetailsFallback />}>
      <CakeDetails params={params} />
    </Suspense>
  );
}

async function CakeDetails({ params }: Pick<CakePageProps, "params">) {
  const { slug } = await params;
  const cake = getCake(slug);
  if (!cake) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-6xl px-5 py-12 md:px-8 md:py-16">
      <p className="text-sm text-[var(--muted)]">
        <Link
          href="/menu"
          className="underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
        >
          Menu
        </Link>{" "}
        / {cake.name}
      </p>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:items-start">
        <div className="relative aspect-[4/5] overflow-hidden bg-[var(--soft)]">
          <Image
            src={cake.image}
            alt={cake.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="space-y-8">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-4xl text-[var(--cocoa)] md:text-5xl">
              {cake.name}
            </h1>
            <p className="mt-3 text-lg text-[var(--muted)]">{cake.description}</p>
            <p className="mt-4 text-base font-semibold text-[var(--cocoa)]">
              {formatPrice(cake.fromPrice)}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--cocoa)]">
              {cake.sizes.length === 1 ? "Size" : "Sizes"}
            </h2>
            <ul className="mt-3 space-y-2">
              {cake.sizes.map((size) => (
                <li
                  key={size.id}
                  className="flex justify-between gap-4 border-b border-[var(--line)] py-2 text-[var(--muted)]"
                >
                  <span className="text-[var(--cocoa)]">{size.label}</span>
                  <span>{size.serves}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-sm text-[var(--muted)]">{cake.allergenNote}</p>

          <OrderActions cake={cake} />
        </div>
      </div>
    </article>
  );
}

function CakeDetailsFallback() {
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
          <p className="sr-only">Loading cake details</p>
        </div>
      </div>
    </article>
  );
}
