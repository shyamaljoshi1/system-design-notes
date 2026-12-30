"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  ChevronRight,
  ListVideo,
  Plus,
  RotateCcw,
  Star,
} from "lucide-react";

import { CreatorAvatar } from "@/components/creator-avatar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { creators } from "@/data/creators";
import { playlists } from "@/data/playlists";
import { countProgress, useProgress } from "@/lib/progress";
import { site } from "@/lib/site";

export type MenuChapter = {
  slug: string;
  number: number;
  creator: string;
  shortTitle: string;
  duration: string;
  playlist?: string;
};

export function AppSidebar({ chapters }: { chapters: MenuChapter[] }) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const progress = useProgress();
  const { revised } = countProgress(
    progress,
    chapters.map((chapter) => chapter.slug)
  );
  const close = () => setOpenMobile(false);

  return (
    <Sidebar className="no-print top-(--header-height) h-[calc(100svh-var(--header-height))]!">
      <SidebarContent className="gap-0 py-2">
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname === "/"}>
                <Link href="/" onClick={close}>
                  <BookOpen />
                  All notes
                </Link>
              </SidebarMenuButton>
              <SidebarMenuBadge>{chapters.length}</SidebarMenuBadge>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname === "/revise"}>
                <Link href="/revise" onClick={close}>
                  <RotateCcw />
                  Revise
                </Link>
              </SidebarMenuButton>
              <SidebarMenuBadge>
                {revised} of {chapters.length}
              </SidebarMenuBadge>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Creators</SidebarGroupLabel>
          <SidebarMenu className="gap-3">
            {creators.map((creator) => {
              const own = chapters.filter((item) => item.creator === creator.id);
              const href = `/creators/${creator.id}`;
              return (
                <SidebarMenuItem key={creator.id}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === href}
                    className="font-semibold"
                  >
                    <Link href={href} onClick={close}>
                      <CreatorAvatar creator={creator} />
                      {creator.name}
                    </Link>
                  </SidebarMenuButton>
                  <SidebarMenuBadge>{own.length}</SidebarMenuBadge>
                  <SidebarMenuSub className="mr-0 pr-0">
                    {own
                      .filter((chapter) => !chapter.playlist)
                      .map((chapter) => (
                        <ChapterLink
                          key={chapter.slug}
                          chapter={chapter}
                          pathname={pathname}
                          onClick={close}
                        />
                      ))}
                    {playlists
                      .filter((playlist) => playlist.creator === creator.id)
                      .map((playlist) => {
                        const items = own.filter(
                          (item) => item.playlist === playlist.id
                        );
                        if (!items.length) return null;
                        return (
                          <SidebarMenuSubItem key={playlist.id}>
                            <Collapsible defaultOpen className="group/playlist">
                              <CollapsibleTrigger asChild>
                                <SidebarMenuSubButton
                                  asChild
                                  className="h-9 cursor-pointer font-semibold md:h-8"
                                >
                                  <button
                                    type="button"
                                    className="w-full"
                                    title={`Playlist: ${playlist.name}`}
                                  >
                                    <ListVideo className="text-muted-foreground" />
                                    <span className="flex-1 truncate text-left">
                                      {playlist.shortName}
                                    </span>
                                    <span className="text-xs font-normal text-muted-foreground tabular-nums">
                                      {items.length}
                                    </span>
                                    <ChevronRight className="transition-transform group-data-[state=open]/playlist:rotate-90" />
                                  </button>
                                </SidebarMenuSubButton>
                              </CollapsibleTrigger>
                              <CollapsibleContent>
                                <SidebarMenuSub className="mx-0 mr-0 ml-2 pr-0">
                                  {items.map((chapter) => (
                                    <ChapterLink
                                      key={chapter.slug}
                                      chapter={chapter}
                                      pathname={pathname}
                                      onClick={close}
                                    />
                                  ))}
                                </SidebarMenuSub>
                              </CollapsibleContent>
                            </Collapsible>
                          </SidebarMenuSubItem>
                        );
                      })}
                  </SidebarMenuSub>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Open source</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <a href={site.repoUrl} target="_blank" rel="noopener">
                  <Star className="fill-current" />
                  Star on GitHub
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <a href={site.suggestUrl} target="_blank" rel="noopener">
                  <Plus />
                  Suggest a video
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

function ChapterLink({
  chapter,
  pathname,
  onClick,
}: {
  chapter: MenuChapter;
  pathname: string;
  onClick: () => void;
}) {
  const active = pathname === `/notes/${chapter.slug}`;
  return (
    <SidebarMenuSubItem>
      <SidebarMenuSubButton
        asChild
        isActive={active}
        className="h-9 data-[active=true]:font-semibold md:h-8"
      >
        <Link
          href={`/notes/${chapter.slug}`}
          onClick={onClick}
          aria-current={active ? "page" : undefined}
        >
          <span className="w-4 shrink-0 font-semibold text-muted-foreground">
            {chapter.number}
          </span>
          <span className="flex-1">{chapter.shortTitle}</span>
          <span className="text-xs font-normal text-muted-foreground tabular-nums">
            {chapter.duration}
          </span>
        </Link>
      </SidebarMenuSubButton>
    </SidebarMenuSubItem>
  );
}
