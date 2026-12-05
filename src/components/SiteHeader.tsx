import Link from "next/link";
import { site } from "@/content/site";
import Image from "next/image";

const nav = [
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/order", label: "Order" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--ground)_92%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link
          href="/"
          className="h-14 w-auto items-center justify-center flex"
        >
          <Image src="/images/logo/jonahs_logo.svg" width={100} height={100} alt={site.name} />
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-sm px-2.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)] ${
                item.href === "/order"
                  ? "bg-[var(--butter)] text-[var(--butter-ink)] hover:bg-[#c49214]"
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
