import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/content/site";

type ProductCardItem = {
  slug: string;
  name: string;
  shortDescription: string;
  fromPrice: number;
  priceUnit?: string;
  image: string;
  imageAlt: string;
};

type ProductCardProps = {
  product: ProductCardItem;
  hrefPrefix: string;
};

export function ProductCard({ product, hrefPrefix }: ProductCardProps) {
  return (
    <article className="group">
      <Link
        href={`${hrefPrefix}/${product.slug}`}
        className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cocoa)]"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-[var(--soft)]">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
        <div className="pt-4">
          <h3 className="font-[family-name:var(--font-display)] text-xl text-[var(--cocoa)] md:text-2xl">
            {product.name}
          </h3>
          <p className="mt-1 text-sm text-[var(--muted)]">{product.shortDescription}</p>
          <p className="mt-2 text-sm font-medium text-[var(--cocoa)]">
            {formatPrice(product.fromPrice)}{product.priceUnit ? ` / ${product.priceUnit}` : ""}
          </p>
        </div>
      </Link>
    </article>
  );
}
