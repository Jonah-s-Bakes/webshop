"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isComingSoon = pathname === "/";

  return (
    <>
      {!isComingSoon && <SiteHeader />}
      <main className="flex-1">{children}</main>
      {!isComingSoon && <SiteFooter />}
    </>
  );
}
