import type { Metadata } from "next";
import { Lato, Merriweather } from "next/font/google";
import { SampleBanner } from "@/components/SampleBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/content/site";
import "./globals.css";

const editorial = Merriweather({
  weight: "400",
  variable: "--font-editorial",
  subsets: ["latin"],
  display: "swap",
});

const body = Lato({
  weight: ["400", "700"],
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} · Celebration cakes`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${editorial.variable} ${body.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <SampleBanner />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
