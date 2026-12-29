import Link from "next/link";
import { BookOpen } from "lucide-react";

import { ChapterBrowser } from "@/components/chapter-browser";
import { ContinueCard } from "@/components/continue-card";
import { SiteFooter } from "@/components/site-footer";
import { StarButton } from "@/components/star-button";
import { Button } from "@/components/ui/button";
import { creators } from "@/data/creators";
import { plural, totalTime } from "@/lib/format";
import { allChapters } from "@/lib/notes";

export default function HomePage() {
  const pages = allChapters.reduce((total, item) => total + item.pages, 0);
  const facts = [
    plural(allChapters.length, "chapter"),
    `${plural(pages, "page")} of notes`,
    plural(creators.length, "creator"),
    `${totalTime(allChapters.map((item) => item.video.duration))} of video`,
  ];

  return (
    <div className="mx-auto flex w-full max-w-[74rem] flex-col gap-8 px-4 py-6 sm:px-8 sm:py-9">
      <section className="flex flex-col gap-7 lg:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-3.5">
          <h1 className="font-heading text-3xl leading-[1.08] font-bold tracking-tight text-balance text-heading sm:text-[42px]">
            System design, one chapter per video
          </h1>
          <p className="max-w-[56ch] leading-relaxed text-muted-foreground">
            Pick a creator, open a thumbnail and read the notes. Section
            timestamps open the video at that minute.
          </p>
          <p className="text-sm text-muted-foreground">{facts.join(" · ")}</p>
          <div className="mt-1 flex flex-wrap gap-2.5">
            <Button
              asChild
              size="lg"
              className="px-4 font-semibold shadow-none"
            >
              <Link href={`/notes/${allChapters[0].slug}`}>
                <BookOpen />
                Start with chapter 1
              </Link>
            </Button>
            <StarButton variant="outline" />
          </div>
        </div>
        <ContinueCard
          chapters={allChapters.map(({ slug, number, title, creator }) => ({
            slug,
            number,
            title,
            creator,
          }))}
        />
      </section>

      <ChapterBrowser chapters={allChapters} />
      <SiteFooter />
    </div>
  );
}
