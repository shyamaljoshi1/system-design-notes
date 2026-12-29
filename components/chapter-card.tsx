import Link from "next/link";
import { BookOpen } from "lucide-react";

import { StatusBadge } from "@/components/status-badge";
import { Thumbnail } from "@/components/thumbnail";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getCreator } from "@/data/creators";
import type { ChapterInfo } from "@/lib/notes";
import { plural } from "@/lib/format";

/** Thumbnail plus title. The whole card opens the notes. */
export function ChapterCard({ chapter }: { chapter: ChapterInfo }) {
  return (
    <Card className="group relative flex-row items-center gap-0 overflow-hidden rounded-xl p-2.5 shadow-none transition-[border-color,box-shadow] hover:border-input hover:shadow-lg hover:shadow-[#0f1e3d]/10 has-focus-visible:ring-2 has-focus-visible:ring-ring sm:flex-col sm:items-stretch sm:p-0">
      <div className="relative w-36 shrink-0 overflow-hidden rounded-lg sm:w-full sm:rounded-none">
        <Thumbnail chapter={chapter} />
        <span
          aria-hidden
          className="absolute inset-0 hidden items-center justify-center gap-2 bg-[#090e1c]/75 text-sm font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 sm:flex"
        >
          <BookOpen className="size-4" />
          Read notes
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 self-stretch py-1 pl-3.5 sm:p-4">
        <h3 className="text-[15px] leading-snug font-semibold text-heading">
          <Link
            href={`/notes/${chapter.slug}`}
            className="outline-none after:absolute after:inset-0"
          >
            {chapter.number}. {chapter.title}
          </Link>
        </h3>
        <p className="text-[13px] text-muted-foreground">
          {getCreator(chapter.creator).name}
          {chapter.hasNotes || chapter.pdf
            ? ` · ${plural(chapter.pages, "page")}`
            : " · Notes coming soon"}
        </p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-1.5">
          <StatusBadge slug={chapter.slug} />
          {chapter.topics.map((topic) => (
            <Badge
              key={topic}
              variant="secondary"
              className="hidden rounded-full text-muted-foreground sm:inline-flex"
            >
              {topic}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
}

export function ChapterGrid({ chapters }: { chapters: ChapterInfo[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] sm:gap-[18px]">
      {chapters.map((chapter) => (
        <ChapterCard key={chapter.slug} chapter={chapter} />
      ))}
    </div>
  );
}
