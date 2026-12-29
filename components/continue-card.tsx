"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Progress } from "@/components/ui/progress";
import { getCreator } from "@/data/creators";
import type { Chapter } from "@/data/chapters";
import { countProgress, useProgress } from "@/lib/progress";

/** Shows progress and links to the chapter opened last. */
export function ContinueCard({
  chapters,
}: {
  chapters: Pick<Chapter, "slug" | "number" | "title" | "creator">[];
}) {
  const progress = useProgress();
  const { read, revised } = countProgress(
    progress,
    chapters.map((chapter) => chapter.slug)
  );
  const last = chapters.find((chapter) => chapter.slug === progress.last);
  const chapter = last ?? chapters[0];

  return (
    <Link
      href={`/notes/${chapter.slug}`}
      className="flex w-full flex-col justify-center gap-3 rounded-2xl bg-[#0f1e3d] p-5 text-white outline-offset-2 transition-colors hover:bg-[#16294f] sm:p-6 lg:w-[24.5rem] dark:bg-[#1b2947] dark:hover:bg-[#22335a]"
    >
      <span className="flex justify-between gap-3 text-[13px] text-[#c9d4ea]">
        <span>Your progress</span>
        <span>
          {read} of {chapters.length} read · {revised} revised
        </span>
      </span>
      <Progress
        value={(read / chapters.length) * 100}
        aria-label={`${read} of ${chapters.length} chapters read`}
        className="bg-white/15 [&>[data-slot=progress-indicator]]:bg-brand"
      />
      <span className="flex items-center gap-4 pt-1.5">
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="text-[13px] text-[#c9d4ea]">
            {last ? "Continue reading" : "Start here"} ·{" "}
            {getCreator(chapter.creator).name}
          </span>
          <span className="leading-snug font-semibold">
            Ch {chapter.number} · {chapter.title}
          </span>
        </span>
        <ArrowRight className="size-5 shrink-0 text-brand" aria-hidden />
      </span>
    </Link>
  );
}
