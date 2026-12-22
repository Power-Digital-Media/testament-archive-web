"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ShieldCheck, Search, HeartHandshake } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Overview", shortLabel: "Overview", href: "/" },
  { label: "Research Archive", shortLabel: "Research", href: "/research/" },
  { label: "Artifact Vault", shortLabel: "Vault", href: "/artifacts/" },
  { label: "People & Places", shortLabel: "People", href: "/people/" },
  { label: "Atlas & Chronology", shortLabel: "Atlas", href: "/map/" },
  { label: "Passages & Topics", shortLabel: "Topics", href: "/topics/" },
  { label: "Episodes", shortLabel: "Episodes", href: "/episodes/" },
  { label: "Virtual Museum", shortLabel: "3D Museum", href: "/museum/" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    const clean = href.replace(/\/$/, "");
    if (clean === "/artifacts" && pathname?.startsWith("/vault")) return true;
    if (clean === "/people" && pathname?.startsWith("/places")) return true;
    if (clean === "/map" && (pathname?.startsWith("/timeline") || pathname?.startsWith("/events"))) return true;
    if (clean === "/research" && pathname?.startsWith("/sources")) return true;
    return pathname?.startsWith(clean);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-bronze/20 bg-obsidian/92 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-2.5 px-4 sm:h-[74px] sm:gap-3 sm:px-6 lg:px-8">
        <Link href="/" className="group flex min-w-0 items-center gap-2.5 sm:gap-3 xl:shrink-0">
          <img
            src="/brand/testament-archive-crest.webp"
            alt="The Testament Archive Institutional Crest"
            width={44}
            height={44}
            className="h-9 w-9 shrink-0 object-contain transition-transform duration-200 group-hover:scale-105 sm:h-11 sm:w-11"
          />
          <div className="min-w-0 xl:shrink-0">
            <div className="truncate font-serif text-[15px] leading-tight font-semibold tracking-wide text-parchment transition-colors group-hover:text-gold sm:text-lg xl:overflow-visible xl:whitespace-nowrap">
              THE TESTAMENT ARCHIVE
            </div>
            <div className="truncate font-mono text-[8px] leading-tight tracking-[0.1em] text-parchment-muted uppercase sm:text-[9px] sm:tracking-[0.16em] xl:overflow-visible xl:whitespace-nowrap">
              Biblical &amp; Archaeological Research
            </div>
          </div>
        </Link>

        <nav className="hidden shrink-0 items-center gap-0.5 xl:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "whitespace-nowrap px-2 py-1.5 text-[12.5px] font-medium transition-colors 2xl:px-2.5 2xl:text-[13px]",
                  active
                    ? "border-b border-gold text-gold"
                    : "text-parchment-muted hover:text-parchment"
                )}
              >
                <span className="2xl:hidden">{item.shortLabel}</span>
                <span className="hidden 2xl:inline">{item.label}</span>
              </Link>
            );
          })}
          <Link
            href="/search/"
            aria-label="Search the Testament Archive"
            className={cn(
              "ml-1 inline-flex shrink-0 items-center gap-1 border border-bronze/35 bg-bathymetry px-2 py-1.5 font-mono text-[10.5px] tracking-wider whitespace-nowrap uppercase transition-colors hover:border-gold hover:text-gold",
              pathname?.startsWith("/search") ? "border-gold text-gold" : "text-parchment-muted"
            )}
          >
            <Search className="h-3.5 w-3.5" />
            Search
          </Link>
          <Link
            href="/scholars/"
            className="ml-1.5 inline-flex shrink-0 items-center gap-1 whitespace-nowrap border border-bronze/50 bg-bronze/10 px-2.5 py-1.5 font-mono text-[10.5px] tracking-wider text-gold uppercase transition-colors hover:border-gold hover:bg-bronze/20"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Charter
          </Link>
          <Link
            href="/support/"
            className="ml-1.5 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border border-gold bg-gold px-3 py-1.5 font-mono text-[10.5px] font-bold tracking-wider text-obsidian uppercase transition-opacity hover:opacity-90"
          >
            <HeartHandshake className="h-3.5 w-3.5" />
            Support
          </Link>
        </nav>

        <div className="flex items-center gap-2 xl:hidden">
          <Link
            href="/support/"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap border border-gold bg-gold px-2.5 py-1.5 font-mono text-[10.5px] font-bold tracking-wider text-obsidian uppercase transition-opacity hover:opacity-90"
          >
            <HeartHandshake className="h-3.5 w-3.5" />
            Support
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex shrink-0 items-center justify-center border border-bronze/30 p-2 text-parchment"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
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
            <div className="flex flex-wrap gap-2 pt-2">
              <Link
                href="/search/"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-1.5 border border-bronze/40 bg-obsidian px-3.5 py-2 font-mono text-xs text-gold uppercase"
              >
                <Search className="h-3.5 w-3.5" />
                Search Archive
              </Link>
              <Link
                href="/scholars/"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-1.5 border border-bronze/50 bg-bronze/15 px-3.5 py-2 font-mono text-xs text-gold uppercase"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Editorial Charter
              </Link>
              <Link
                href="/support/"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-1.5 border border-gold bg-gold/15 px-3.5 py-2 font-mono text-xs font-semibold text-gold uppercase"
              >
                <HeartHandshake className="h-3.5 w-3.5" />
                Support &amp; Underwriting
              </Link>
              <Link
                href="/contact/"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center border border-bronze/30 bg-obsidian px-3.5 py-2 font-mono text-xs text-parchment-muted uppercase"
              >
                Contact &amp; Masthead
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
