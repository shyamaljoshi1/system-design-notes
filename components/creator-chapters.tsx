import { ExternalLink } from "lucide-react";

import { ChapterGrid } from "@/components/chapter-card";
import { Button } from "@/components/ui/button";
import { playlists, playlistUrl } from "@/data/playlists";
import { plural, totalTime } from "@/lib/format";
import type { ChapterInfo } from "@/lib/notes";

/**
 * One creator's chapters: single videos first, then one subsection per
 * YouTube playlist, in the order of data/playlists.ts.
 */
export function CreatorChapters({
  chapters,
  all = chapters,
}: {
  /** The chapters to show, after any topic filter. */
  chapters: ChapterInfo[];
  /** Every chapter of the creator, for the counts in each heading. */
  all?: ChapterInfo[];
}) {
  const single = chapters.filter((item) => !item.playlist);
  const groups = playlists
    .map((playlist) => ({
      playlist,
      visible: chapters.filter((item) => item.playlist === playlist.id),
      own: all.filter((item) => item.playlist === playlist.id),
    }))
    .filter((group) => group.visible.length);

  if (!groups.length) return <ChapterGrid chapters={chapters} />;

  return (
    <div className="flex flex-col gap-7">
      {single.length > 0 && (
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold tracking-wide text-muted-foreground uppercase">
            Single videos
          </h3>
          <ChapterGrid chapters={single} />
        </div>
      )}
      {groups.map(({ playlist, visible, own }) => (
        <section
          key={playlist.id}
          id={playlist.id}
          className="flex scroll-mt-20 flex-col gap-3 rounded-xl border bg-muted/40 p-3 sm:p-4"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <div className="min-w-0 flex-1 basis-56">
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Playlist
              </p>
              <h3 className="font-heading text-lg leading-tight font-bold text-heading">
                {playlist.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {playlist.description} ·{" "}
                {[
                  plural(own.length, "chapter"),
                  plural(
                    own.reduce((total, item) => total + item.pages, 0),
                    "page"
                  ),
                  totalTime(own.map((item) => item.video.duration)),
                ].join(" · ")}
              </p>
            </div>
            <Button asChild variant="ghost" size="lg" className="px-4">
              <a href={playlistUrl(playlist)} target="_blank" rel="noopener">
                Playlist
                <ExternalLink />
              </a>
            </Button>
          </div>
          <ChapterGrid chapters={visible} />
        </section>
      ))}
    </div>
  );
}
