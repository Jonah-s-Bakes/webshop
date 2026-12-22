import Link from "next/link";
import { site } from "@/content/site";
import Image from "next/image";

const nav = [
  { href: "/cakes", label: "Cakes" },
  { href: "/bread-pastries", label: "Bread & Pastries" },
  { href: "/about", label: "About" },
  { href: "/order", label: "Order" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--ground)_92%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-5 md:px-8">
        <Link
          href="/"
          className="flex h-14 w-24 shrink-0 items-center justify-center sm:w-32"
        >
          <Image src="/images/logo/jonahs_logo.svg?v=20261222" width={100} height={100} alt={site.name} />
        </Link>
        <nav aria-label="Primary" className="flex min-w-0 flex-wrap items-center justify-end gap-0 sm:gap-1 md:gap-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-sm px-1.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)] sm:px-2.5 sm:text-sm ${
                item.href === "/order"
                  ? "bg-[var(--coral)] text-[var(--coral-ink)] hover:brightness-95"
                  : "text-[var(--cocoa)] hover:bg-[var(--soft)]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
