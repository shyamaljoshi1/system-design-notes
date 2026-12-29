"use client";

import Link from "next/link";

import { changeRevised } from "@/components/revise-toast";
import { StatusBadge } from "@/components/status-badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import type { Chapter } from "@/data/chapters";
import { getCreator } from "@/data/creators";
import { plural } from "@/lib/format";
import { countProgress, useProgress } from "@/lib/progress";

export function ReviseList({
  chapters,
}: {
  chapters: Pick<
    Chapter,
    "slug" | "number" | "title" | "creator" | "pages"
  >[];
}) {
  const progress = useProgress();
  const { revised } = countProgress(
    progress,
    chapters.map((chapter) => chapter.slug)
  );

  return (
    <>
      <div className="flex items-center gap-3.5 text-sm">
        <Progress
          value={(revised / chapters.length) * 100}
          aria-label={`${revised} of ${chapters.length} chapters revised`}
          className="flex-1 bg-border [&>[data-slot=progress-indicator]]:bg-success-foreground"
        />
        <span className="font-semibold">
          {revised} of {chapters.length}
        </span>
      </div>
      <ul className="divide-y overflow-hidden rounded-2xl border bg-card">
        {chapters.map((chapter) => {
          const { colors, name } = getCreator(chapter.creator);
          return (
            <li key={chapter.slug} className="flex items-center py-2 pr-4 pl-2">
              <label className="flex size-11 shrink-0 cursor-pointer items-center justify-center">
                <Checkbox
                  className="size-5"
                  checked={progress.status[chapter.slug] === "Revised"}
                  onCheckedChange={(checked) =>
                    changeRevised(chapter, checked === true)
                  }
                  aria-label={`Chapter ${chapter.number}, ${chapter.title}, revised`}
                />
              </label>
              <Link
                href={`/notes/${chapter.slug}`}
                className="group flex min-h-12 min-w-0 flex-1 items-center gap-3.5"
              >
                <span
                  aria-hidden
                  className="flex h-7 w-9 shrink-0 items-center justify-center rounded-md text-[13px] font-bold"
                  style={{ background: colors.bg, color: colors.ink }}
                >
                  {chapter.number}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="leading-snug font-semibold text-heading group-hover:underline">
                    {chapter.title}
                  </span>
                  <span className="text-[13px] text-muted-foreground">
                    {name} · {plural(chapter.pages, "page")}
                  </span>
                </span>
                <StatusBadge
                  slug={chapter.slug}
                  className="hidden sm:inline-flex"
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
