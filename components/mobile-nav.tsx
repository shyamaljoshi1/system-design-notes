"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, RotateCcw, Search, Star } from "lucide-react";

import { useSearch } from "@/components/search";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const item =
  "flex flex-col items-center justify-center gap-1 text-xs text-muted-foreground [&_svg]:size-5";
const active = "font-semibold text-heading";

/** The bar along the bottom of the screen on phones. */
export function MobileNav() {
  const pathname = usePathname();
  const setSearchOpen = useSearch();
  const revise = pathname === "/revise";

  return (
    <nav
      aria-label="Main"
      className="no-print fixed inset-x-0 bottom-0 z-30 grid h-[calc(4rem+env(safe-area-inset-bottom))] grid-cols-4 border-t bg-card pb-[env(safe-area-inset-bottom)] sm:hidden"
    >
      <Link href="/" className={cn(item, !revise && active)}>
        <BookOpen aria-hidden />
        Notes
      </Link>
      <button type="button" className={item} onClick={() => setSearchOpen(true)}>
        <Search aria-hidden />
        Search
      </button>
      <Link href="/revise" className={cn(item, revise && active)}>
        <RotateCcw aria-hidden />
        Revise
      </Link>
      <a href={site.repoUrl} target="_blank" rel="noopener" className={item}>
        <Star aria-hidden />
        Star
      </a>
    </nav>
  );
}
