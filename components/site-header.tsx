import Link from "next/link";

import { SearchButton } from "@/components/search";
import { SidebarToggle } from "@/components/sidebar-toggle";
import { StarBar } from "@/components/star-bar";
import { StarButton } from "@/components/star-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="no-print sticky top-0 z-30 w-full">
      <StarBar />
      <div className="flex h-16 items-center gap-2 border-b bg-card px-3 sm:gap-3 sm:px-5">
        <SidebarToggle />
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2.5 rounded-md font-heading text-[15px] font-bold whitespace-nowrap text-heading sm:text-lg"
        >
          <span
            aria-hidden
            className="flex size-8 items-center justify-center rounded-lg bg-[#0f1e3d] text-[15px] text-brand dark:bg-brand dark:text-brand-foreground"
          >
            SD
          </span>
          {site.name}
        </Link>
        <SearchButton />
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <StarButton className="hidden sm:inline-flex" />
        </div>
      </div>
    </header>
  );
}
