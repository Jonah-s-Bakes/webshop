import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Cake } from "@/content/site";

type CakeCardProps = {
  cake: Cake;
};

export function CakeCard({ cake }: CakeCardProps) {
  return (
    <article className="group">
      <Link
        href={`/menu/${cake.slug}`}
        className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cocoa)]"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-[var(--soft)]">
          <Image
            src={cake.image}
            alt={cake.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
        <div className="pt-4">
          <h3 className="font-[family-name:var(--font-display)] text-xl text-[var(--cocoa)] md:text-2xl">
            {cake.name}
          </h3>
          <p className="mt-1 text-sm text-[var(--muted)]">{cake.shortDescription}</p>
          <p className="mt-2 text-sm font-medium text-[var(--cocoa)]">
            {formatPrice(cake.fromPrice)}
          </p>
        </div>
      </Link>
    </article>
  );
}
