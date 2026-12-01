"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Overview", href: "/" },
  { label: "Episode 01 Dossier", href: "/episodes/before-paul/" },
  { label: "Artifact Vault", href: "/vault/" },
  { label: "For Scholars & Archives", href: "/scholars/" },
  { label: "Contact & Masthead", href: "/contact/" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <header className="sticky top-0 z-50 border-b border-bronze/20 bg-obsidian/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="group flex items-center gap-3.5">
          <div className="flex h-10 w-10 items-center justify-center border border-bronze/45 bg-bathymetry font-serif text-lg font-semibold tracking-widest text-bronze transition-colors group-hover:border-gold group-hover:text-gold">
            TA
          </div>
          <div>
            <div className="font-serif text-lg font-semibold tracking-wide text-parchment sm:text-xl">
              THE TESTAMENT ARCHIVE
            </div>
            <div className="font-mono text-[10px] tracking-[0.22em] text-parchment-muted uppercase">
              Historical &amp; Archaeological Documentary Series
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "whitespace-nowrap px-3 py-2 text-[13px] font-medium transition-colors",
                  active
                    ? "text-gold"
                    : "text-parchment-muted hover:text-parchment"
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/scholars/"
            className="ml-2.5 inline-flex items-center gap-1.5 whitespace-nowrap border border-bronze/50 bg-bronze/10 px-3.5 py-2 font-mono text-[11px] tracking-wider text-gold uppercase transition-colors hover:border-gold hover:bg-bronze/20"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Editorial Charter
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center border border-bronze/30 p-2 text-parchment xl:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-bronze/20 bg-bathymetry px-6 py-4 xl:hidden">
          <div className="flex flex-col space-y-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "border-l-2 py-2 pl-3 text-sm font-medium transition-colors",
                  isActive(item.href)
                    ? "border-gold text-gold"
                    : "border-transparent text-parchment-muted hover:text-parchment"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
