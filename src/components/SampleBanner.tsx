import { site } from "@/content/site";

export function SampleBanner() {
  return (
    <div
      role="status"
      className="bg-[var(--banner)] px-4 py-2 text-center text-sm text-[var(--banner-text)]"
    >
      {site.sampleNotice}
    </div>
  );
}
