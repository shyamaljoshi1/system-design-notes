import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Info, Play } from "lucide-react";

import { CreatorChapters } from "@/components/creator-chapters";
import { CreatorAvatar } from "@/components/creator-avatar";
import { SiteFooter } from "@/components/site-footer";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { creators } from "@/data/creators";
import { plural, totalTime } from "@/lib/format";
import { chaptersBy } from "@/lib/notes";
import { cn } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return creators.map((creator) => ({ creator: creator.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/creators/[creator]">): Promise<Metadata> {
  const { creator: id } = await params;
  const creator = creators.find((item) => item.id === id);
  if (!creator) return {};
  return {
    title: `${creator.name}: system design notes`,
    description: `Free notes for ${plural(chaptersBy(id).length, "system design video")} by ${creator.name}.`,
    alternates: { canonical: `/creators/${id}` },
  };
}

export default async function CreatorPage({
  params,
}: PageProps<"/creators/[creator]">) {
  const { creator: id } = await params;
  const creator = creators.find((item) => item.id === id);
  if (!creator) notFound();

  const chapters = chaptersBy(creator.id);
  const pages = chapters.reduce((total, item) => total + item.pages, 0);

  return (
    <div className="mx-auto flex w-full max-w-[74rem] flex-col gap-7 px-4 py-6 sm:px-8 sm:py-9">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">All notes</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{creator.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <section
        className="flex flex-wrap items-center gap-5 rounded-2xl p-6 text-white sm:p-7"
        style={{ background: creator.colors.bg }}
      >
        <CreatorAvatar
          creator={creator}
          inverted
          className="size-[4.75rem] text-[1.75rem]"
        />
        <div className="flex min-w-0 flex-1 basis-60 flex-col gap-1.5">
          <h1 className="font-heading text-[2rem] leading-tight font-bold">
            {creator.name}
          </h1>
          <p className="text-[15px] text-white/85">
            {creator.handle} · {plural(chapters.length, "chapter")} ·{" "}
            {plural(pages, "page")} ·{" "}
            {totalTime(chapters.map((item) => item.video.duration))}
          </p>
        </div>
        <Button
          asChild
          size="lg"
          className="bg-white px-4 font-semibold text-[#0f1e3d] hover:bg-white/90"
        >
          <a href={creator.channel} target="_blank" rel="noopener">
            <Play className="fill-current" />
            Open YouTube channel
          </a>
        </Button>
      </section>

      <nav aria-label="Creators" className="flex flex-wrap items-center gap-4">
        <div className="flex w-full gap-1 rounded-lg bg-muted p-1 sm:w-auto">
          {creators.map((item) => (
            <Link
              key={item.id}
              href={`/creators/${item.id}`}
              aria-current={item.id === creator.id ? "page" : undefined}
              className={cn(
                "flex h-9 flex-1 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium whitespace-nowrap text-muted-foreground hover:text-foreground",
                item.id === creator.id &&
                  "bg-card font-semibold text-heading shadow-sm"
              )}
            >
              {item.name}
              <span className="text-xs font-normal">
                {chaptersBy(item.id).length}
              </span>
            </Link>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          Numbers show the place in the learning order.
        </p>
      </nav>

      <CreatorChapters chapters={chapters} />

      <Alert>
        <Info />
        <AlertDescription>
          <p>
            The videos belong to {creator.name}. These are study notes made from
            them, so watch the originals and subscribe if they help you.
          </p>
        </AlertDescription>
      </Alert>
      <SiteFooter />
    </div>
  );
}
