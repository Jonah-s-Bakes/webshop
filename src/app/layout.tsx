import type { Metadata } from "next";
import { Lato, Merriweather } from "next/font/google";
import { SiteShell } from "@/components/SiteShell";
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
    default: `${site.name} | Home-baked cakes & Filipino favourites`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    title: `${site.name} | Home-baked cakes & Filipino favourites`,
    description: site.description,
    siteName: site.name,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${editorial.variable} ${body.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
