import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "next-themes";

import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import "./notes.css";

import { AppSidebar } from "@/components/app-sidebar";
import { MobileNav } from "@/components/mobile-nav";
import { SearchProvider } from "@/components/search";
import { SiteHeader } from "@/components/site-header";
import { STAR_BAR_SCRIPT } from "@/components/star-bar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { allChapters } from "@/lib/notes";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.name,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#131a2a" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const menu = allChapters.map((chapter) => ({
    slug: chapter.slug,
    number: chapter.number,
    creator: chapter.creator,
    shortTitle: chapter.shortTitle,
    duration: chapter.video.duration,
    playlist: chapter.playlist,
  }));

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Hides the star bar before the first paint if it was dismissed. */}
        <script dangerouslySetInnerHTML={{ __html: STAR_BAR_SCRIPT }} />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>
            <SearchProvider>
              <SidebarProvider
                className="flex-col"
                style={{ "--sidebar-width": "17.5rem" } as React.CSSProperties}
              >
                <a
                  href="#content"
                  className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
                >
                  Skip to the notes
                </a>
                <SiteHeader />
                <div className="flex flex-1">
                  <AppSidebar chapters={menu} />
                  <SidebarInset id="content" className="min-w-0 pb-20 sm:pb-0">
                    {children}
                  </SidebarInset>
                </div>
                <MobileNav />
              </SidebarProvider>
            </SearchProvider>
          </TooltipProvider>
          <Toaster position="bottom-right" mobileOffset={{ bottom: 84 }} />
        </ThemeProvider>
      </body>
    </html>
  );
}
