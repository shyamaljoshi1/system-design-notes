"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, ListOrdered, Users } from "lucide-react";

import { ChapterGrid } from "@/components/chapter-card";
import { CreatorAvatar } from "@/components/creator-avatar";
import { CreatorChapters } from "@/components/creator-chapters";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { parts } from "@/data/chapters";
import { creators } from "@/data/creators";
import { plural, totalTime } from "@/lib/format";
import type { ChapterInfo } from "@/lib/notes";

const ALL = "All";

export function ChapterBrowser({ chapters }: { chapters: ChapterInfo[] }) {
  const [topic, setTopic] = useState(ALL);
  const topics = [...new Set(chapters.flatMap((chapter) => chapter.topics))];
  const shown = chapters.filter(
    (chapter) =>
      topic === ALL || (chapter.topics as string[]).includes(topic)
  );

  return (
    <Tabs defaultValue="creator" className="gap-7">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-5">
        <TabsList className="h-11 w-full sm:w-fit">
          <TabsTrigger value="creator" className="px-4">
            <Users />
            By creator
          </TabsTrigger>
          <TabsTrigger value="order" className="px-4">
            <ListOrdered />
            Learning order
          </TabsTrigger>
        </TabsList>
        <ToggleGroup
          type="single"
          value={topic}
          onValueChange={(value) => setTopic(value || ALL)}
          spacing={1.5}
          aria-label="Filter by topic"
          className="-mx-4 w-auto max-w-none scrollbar-none overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {[ALL, ...topics].map((name) => (
            <ToggleGroupItem
              key={name}
              value={name}
              className="h-10 rounded-full border bg-card px-3.5 text-[13px] hover:border-input hover:bg-card hover:text-foreground data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground sm:h-9"
            >
              {name}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <TabsContent value="creator" className="flex flex-col gap-10">
        {creators.map((creator) => {
          const own = chapters.filter((item) => item.creator === creator.id);
          const visible = shown.filter((item) => item.creator === creator.id);
          if (!visible.length) return null;
          return (
            <section key={creator.id} className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-3">
                <CreatorAvatar creator={creator} className="size-11 text-base" />
                <div className="min-w-0 flex-1 basis-48">
                  <h2 className="font-heading text-[22px] leading-tight font-bold text-heading">
                    {creator.name}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {summarize(own)}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button asChild variant="ghost" size="lg" className="px-4">
                    <a href={creator.channel} target="_blank" rel="noopener">
                      Channel
                      <ExternalLink />
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="bg-card px-4 shadow-none"
                  >
                    <Link
                      href={`/creators/${creator.id}`}
                      aria-label={`View all chapters by ${creator.name}`}
                    >
                      View all
                      <ArrowRight />
                    </Link>
                  </Button>
                </div>
              </div>
              <CreatorChapters chapters={visible} all={own} />
            </section>
          );
        })}
      </TabsContent>

      <TabsContent value="order" className="flex flex-col gap-10">
        {parts.map((part) => {
          const visible = shown.filter((item) =>
            part.chapters.includes(item.number)
          );
          if (!visible.length) return null;
          return (
            <section key={part.name} className="flex flex-col gap-4">
              <div>
                <h2 className="font-heading text-[22px] leading-tight font-bold text-heading">
                  {part.name}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {part.description}
                </p>
              </div>
              <ChapterGrid chapters={visible} />
            </section>
          );
        })}
      </TabsContent>
    </Tabs>
  );
}

function summarize(chapters: ChapterInfo[]) {
  const pages = chapters.reduce((total, chapter) => total + chapter.pages, 0);
  return [
    plural(chapters.length, "chapter"),
    plural(pages, "page"),
    totalTime(chapters.map((chapter) => chapter.video.duration)),
  ].join(" · ");
}
