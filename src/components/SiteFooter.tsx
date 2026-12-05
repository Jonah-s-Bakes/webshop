import Link from "next/link";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--line)] bg-[var(--soft)]">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-[1.2fr_1fr_1fr] md:px-8">
        <div>
          <p className="font-[family-name:var(--font-display)] text-2xl text-[var(--cocoa)]">
            {site.name}
          </p>
          <p className="mt-2 max-w-sm text-[var(--muted)]">{site.tagline}</p>
          <p className="mt-4 text-sm text-[var(--muted)]">{site.locationNote}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--cocoa)]">
            Visit
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm text-[var(--muted)]">
            {site.hours.map((row) => (
              <li key={row.day}>
                <span className="text-[var(--cocoa)]">{row.day}:</span> {row.time}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--cocoa)]">
            Order
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm text-[var(--muted)]">
            <li>
              Email:{" "}
              <a
                className="text-[var(--cocoa)] underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
                href={`mailto:${site.email}`}
              >
                {site.email}
              </a>
            </li>
            <li>
              SMS:{" "}
              <a
                className="text-[var(--cocoa)] underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
                href={`sms:${site.sms}`}
              >
                {site.smsDisplay}
              </a>
            </li>
            <li>
              <Link
                href="/order"
                className="text-[var(--cocoa)] underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cocoa)]"
              >
                How ordering works
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--line)] px-5 py-4 text-center text-xs text-[var(--muted)] md:px-8">
        Sample preview site · No online checkout
      </div>
    </footer>
  );
}
