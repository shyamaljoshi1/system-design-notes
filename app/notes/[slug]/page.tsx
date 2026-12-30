import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Download, FileText, Pencil, Play } from "lucide-react";

import { CreatorAvatar } from "@/components/creator-avatar";
import { NotesBody } from "@/components/notes-body";
import { OnThisPage, OnThisPageMenu } from "@/components/on-this-page";
import { ReviseButton } from "@/components/revise-button";
import { SiteFooter } from "@/components/site-footer";
import { StarButton } from "@/components/star-button";
import { StatusBadge } from "@/components/status-badge";
import { Thumbnail } from "@/components/thumbnail";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { getCreator } from "@/data/creators";
import { getPlaylist } from "@/data/playlists";
import { plural, youtubeUrl } from "@/lib/format";
import {
  allChapters,
  chaptersBy,
  getChapter,
  getNotes,
  type ChapterInfo,
} from "@/lib/notes";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return allChapters.map((chapter) => ({ slug: chapter.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/notes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) return {};
  const summary = getNotes(slug)?.summary ?? site.description;
  const description =
    summary.length > 155
      ? `${summary.slice(0, summary.lastIndexOf(" ", 152))}…`
      : summary;
  return {
    title: chapter.title,
    description,
    alternates: { canonical: `/notes/${slug}` },
    openGraph: { type: "article", title: chapter.title, description },
  };
}

export default async function ChapterPage({
  params,
}: PageProps<"/notes/[slug]">) {
  const { slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) notFound();

  const creator = getCreator(chapter.creator);
  const playlist = chapter.playlist ? getPlaylist(chapter.playlist) : undefined;
  const notes = getNotes(slug);
  const video = youtubeUrl(chapter.video.id);
  const index = allChapters.indexOf(chapter);
  const previous = allChapters[index - 1];
  const next = allChapters[index + 1];
  const sections = (notes?.sections ?? []).map(
    ({ id, number, title, time }) => ({ id, number, title, time })
  );
  const more = chaptersBy(creator.id).filter((item) => item.slug !== slug);

  // Every section time links to that minute of the video.
  const html = notes?.html.replace(
    /<a class="ts" data-time="([\d:]+)">/g,
    (_, time: string) =>
      `<a class="ts" href="${youtubeUrl(chapter.video.id, time).replace("&", "&amp;")}" target="_blank" rel="noopener" aria-label="Watch from ${time} on YouTube">`
  );

  return (
    <div className="mx-auto flex w-full max-w-[74rem] gap-10 px-4 py-6 sm:px-8 sm:py-9">
      <article className="flex min-w-0 flex-1 flex-col gap-5">
        <Breadcrumb className="no-print">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">All notes</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href={`/creators/${creator.id}`}>{creator.name}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            {playlist && (
              <>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href={`/creators/${creator.id}#${playlist.id}`}>
                      {playlist.name}
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
              </>
            )}
            <BreadcrumbItem>
              <BreadcrumbPage>Chapter {chapter.number}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <header className="flex flex-col gap-3">
          <h1 className="font-heading text-[1.75rem] leading-[1.12] font-bold tracking-tight text-balance text-heading sm:text-[2.35rem]">
            {chapter.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
            <Link
              href={`/creators/${creator.id}`}
              className="flex min-h-10 items-center gap-2 font-semibold text-foreground hover:underline"
            >
              <CreatorAvatar creator={creator} className="size-7 text-[11px]" />
              {creator.name}
            </Link>
            <span>
              Chapter {chapter.number} of {allChapters.length}
            </span>
            <span>{plural(chapter.pages, "page")}</span>
            <StatusBadge slug={slug} />
          </div>
        </header>

        <section
          aria-label="The video"
          className="no-print flex flex-col gap-4 rounded-2xl border bg-card p-3.5 sm:flex-row sm:gap-5"
        >
          <a
            href={video}
            target="_blank"
            rel="noopener"
            aria-label="Watch on YouTube"
            className="group relative block shrink-0 overflow-hidden rounded-lg outline-offset-2 sm:w-64"
          >
            <Thumbnail chapter={chapter} eager plain />
            <span className="absolute top-1/2 left-1/2 flex size-[3.25rem] -translate-1/2 items-center justify-center rounded-full bg-white text-[#0f1e3d] shadow-lg transition-transform group-hover:scale-105">
              <Play className="ml-0.5 size-5 fill-current" aria-hidden />
            </span>
          </a>
          <div className="flex min-w-0 flex-1 flex-col justify-center gap-3">
            <div>
              <p className="text-[13px] text-muted-foreground">
                Notes made from this video
              </p>
              <p className="mt-0.5 leading-snug font-semibold text-heading">
                {chapter.video.title}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                asChild
                size="lg"
                className="px-4 font-semibold shadow-none"
              >
                <a href={video} target="_blank" rel="noopener">
                  <Play className="fill-current" />
                  Watch on YouTube
                </a>
              </Button>
              {chapter.pdf && (
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="bg-card px-4 font-semibold shadow-none"
                >
                  <a href={chapter.pdf} download={`${slug}-notes.pdf`}>
                    <Download />
                    PDF
                  </a>
                </Button>
              )}
              <ReviseButton chapter={{ slug, number: chapter.number }} />
            </div>
          </div>
        </section>

        {sections.length > 0 && (
          <div className="no-print contents">
            <OnThisPageMenu sections={sections} />
          </div>
        )}

        {html ? (
          <>
            {(notes?.hasAddedTag || notes?.hasDescriptionTag) && (
              <TagLegend
                added={notes.hasAddedTag}
                description={notes.hasDescriptionTag}
              />
            )}
            <NotesBody key={slug} slug={slug} html={html} />
          </>
        ) : chapter.pdf ? (
          <object
            data={chapter.pdf}
            type="application/pdf"
            aria-label={`${chapter.title}, PDF notes`}
            className="h-[80svh] w-full rounded-xl border"
          >
            <p className="p-6">
              <a href={chapter.pdf} className="text-link underline">
                Open the PDF notes
              </a>
            </p>
          </object>
        ) : (
          <Empty className="border-2">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <FileText />
              </EmptyMedia>
              <EmptyTitle>Notes for this chapter are on the way</EmptyTitle>
              <EmptyDescription>
                The video is ready to watch while you wait.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}

        <section className="no-print mt-6 flex flex-wrap items-center gap-4 rounded-2xl border bg-card p-5">
          <div className="flex-1 basis-64">
            <h2 className="text-[17px] font-semibold text-heading">
              Did chapter {chapter.number} help?
            </h2>
            <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
              Star the repo so other students can find it, or fix a mistake with
              a pull request.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <StarButton variant="brand" />
            <Button
              asChild
              variant="outline"
              size="lg"
              className="bg-card px-4 font-semibold shadow-none"
            >
              <a
                href={`${site.repoUrl}/edit/main/content/notes/${slug}.html`}
                target="_blank"
                rel="noopener"
              >
                <Pencil />
                Edit this page
              </a>
            </Button>
          </div>
        </section>

        <nav
          aria-label="Previous and next chapter"
          className="no-print grid gap-3 sm:grid-cols-2"
        >
          {previous ? <Pager label="Previous" chapter={previous} /> : <span />}
          {next && <Pager label="Next" chapter={next} end />}
        </nav>
        <SiteFooter />
      </article>

      <aside className="no-print hidden w-64 shrink-0 xl:block">
        <div className="sticky top-[calc(var(--header-height)+1.5rem)] flex max-h-[calc(100svh-var(--header-height)-3rem)] flex-col gap-6 overflow-y-auto pb-2">
          {sections.length > 0 && <OnThisPage sections={sections} />}
          <div className="rounded-xl border bg-card p-4 text-sm">
            <h2 className="pb-2 font-semibold text-heading">
              More from {creator.name}
            </h2>
            <ul>
              {more.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/notes/${item.slug}`}
                    className="flex min-h-9 items-center gap-2.5 hover:underline"
                  >
                    <span
                      aria-hidden
                      className="flex h-6 w-8 shrink-0 items-center justify-center rounded text-xs font-bold"
                      style={{
                        background: creator.colors.bg,
                        color: creator.colors.ink,
                      }}
                    >
                      {item.number}
                    </span>
                    {item.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
}

function TagLegend({
  added,
  description,
}: {
  added: boolean;
  description: boolean;
}) {
  return (
    <p className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-muted-foreground">
      {added && (
        <span className="flex items-center gap-1.5">
          <Badge
            variant="secondary"
            className="rounded-full bg-[#f1ebfb] text-[#5b2fa6] dark:bg-[#2a2143] dark:text-[#cdb8ff]"
          >
            added
          </Badge>
          extra context, not in the video
        </span>
      )}
      {description && (
        <span className="flex items-center gap-1.5">
          <Badge
            variant="secondary"
            className="rounded-full bg-success text-success-foreground"
          >
            description
          </Badge>
          from the video&apos;s description
        </span>
      )}
    </p>
  );
}

function Pager({
  label,
  chapter,
  end,
}: {
  label: string;
  chapter: ChapterInfo;
  end?: boolean;
}) {
  return (
    <Link
      href={`/notes/${chapter.slug}`}
      className={`flex flex-col gap-1 rounded-xl border bg-card px-4 py-3.5 leading-snug hover:border-input ${end ? "sm:items-end sm:text-right" : ""}`}
    >
      <span className="text-[13px] text-muted-foreground">
        {label} · Ch {chapter.number} · {getCreator(chapter.creator).name}
      </span>
      <span className="font-semibold text-heading">{chapter.title}</span>
    </Link>
  );
}
