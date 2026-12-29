import type { Metadata } from "next";

import { ReviseList } from "@/components/revise-list";
import { SiteFooter } from "@/components/site-footer";
import { allChapters } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Revise",
  description: "Track which system design chapters you have revised.",
  alternates: { canonical: "/revise" },
};

export default function RevisePage() {
  return (
    <div className="mx-auto flex w-full max-w-[54rem] flex-col gap-7 px-4 py-6 sm:px-8 sm:py-9">
      <header className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-heading sm:text-[42px] sm:leading-tight">
          Revise
        </h1>
        <p className="text-muted-foreground">
          Tick a chapter once you can explain it without the notes. Your
          progress is saved in this browser.
        </p>
      </header>
      <ReviseList
        chapters={allChapters.map(
          ({ slug, number, title, creator, pages }) => ({
            slug,
            number,
            title,
            creator,
            pages,
          })
        )}
      />
      <SiteFooter />
    </div>
  );
}
