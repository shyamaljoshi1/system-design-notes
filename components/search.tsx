"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { FileText, Plus, Search as SearchIcon } from "lucide-react";

import type { SearchData } from "@/app/search.json/route";
import { CreatorAvatar } from "@/components/creator-avatar";
import {
  Command,
  CommandDialog,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Kbd } from "@/components/ui/kbd";
import { creators } from "@/data/creators";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const SearchContext = createContext<(open: boolean) => void>(() => {});

export const useSearch = () => useContext(SearchContext);

let request: Promise<SearchData> | undefined;

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <SearchContext value={setOpen}>
      {children}
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Search the notes"
        description="Find a creator, a chapter or a section"
        className="top-24 translate-y-0 sm:max-w-xl"
      >
        <SearchPanel close={() => setOpen(false)} />
      </CommandDialog>
    </SearchContext>
  );
}

function SearchPanel({ close }: { close: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [data, setData] = useState<SearchData>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    request ??= fetch("/search.json").then((response) => {
      if (!response.ok) throw new Error("Search data did not load");
      return response.json();
    });
    request
      .then((result) => active && setData(result))
      .catch(() => {
        request = undefined;
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const go = useCallback(
    (href: string) => {
      close();
      router.push(href);
    },
    [close, router]
  );

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const score = (title: string, extra: string) => {
      const main = title.toLowerCase();
      const all = `${main} ${extra.toLowerCase()}`;
      if (!words.every((word) => all.includes(word))) return 0;
      return words.every((word) => main.includes(word)) ? 2 : 1;
    };
    const rank = <T,>(items: T[], text: (item: T) => [string, string]) =>
      items
        .map((item) => ({ item, points: score(...text(item)) }))
        .filter((entry) => entry.points)
        .sort((a, b) => b.points - a.points)
        .map((entry) => entry.item);

    return {
      creators: rank(creators, (item) => [item.name, item.handle]),
      chapters: rank(data?.chapters ?? [], (item) => [
        item.title,
        `${item.creator} ${item.topics.join(" ")}`,
      ]),
      // Sections only show once there is something to look for.
      sections: words.length
        ? rank(data?.sections ?? [], (item) => [
            item.title,
            `${item.chapter} ${item.terms.join(" ")}`,
          ]).slice(0, 12)
        : [],
    };
  }, [data, query]);

  const nothing =
    data &&
    !results.creators.length &&
    !results.chapters.length &&
    !results.sections.length;

  return (
    <Command shouldFilter={false}>
      <CommandInput
        value={query}
        onValueChange={setQuery}
        placeholder="Search creators, chapters or terms like “preflight”"
        className="text-base"
      />
      <CommandList className="max-h-[min(60svh,28rem)]">
        {results.creators.length > 0 && (
          <CommandGroup heading="Creators">
            {results.creators.map((creator) => (
              <CommandItem
                key={creator.id}
                value={creator.id}
                onSelect={() => go(`/creators/${creator.id}`)}
              >
                <CreatorAvatar creator={creator} className="size-6 text-[9px]" />
                {creator.name}
              </CommandItem>
            ))}
          </CommandGroup>
        )}
        {results.chapters.length > 0 && (
          <CommandGroup heading="Chapters">
            {results.chapters.map((chapter) => (
              <CommandItem
                key={chapter.slug}
                value={chapter.slug}
                onSelect={() => go(`/notes/${chapter.slug}`)}
              >
                <span className="w-6 text-center text-xs font-semibold text-muted-foreground">
                  {chapter.number}
                </span>
                <span className="flex-1">{chapter.title}</span>
                <span className="text-xs text-muted-foreground">
                  {chapter.creator}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        )}
        {results.sections.length > 0 && (
          <CommandGroup heading="Inside the notes">
            {results.sections.map((section) => (
              <CommandItem
                key={`${section.slug}#${section.id}`}
                value={`${section.slug}#${section.id}`}
                onSelect={() => go(`/notes/${section.slug}#${section.id}`)}
              >
                <span className="flex w-6 justify-center">
                  <FileText />
                </span>
                <span className="flex-1">{section.title}</span>
                <span className="text-xs text-muted-foreground">
                  {section.chapter}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        )}
        {nothing && (
          <div className="flex flex-col items-center gap-3 px-6 py-8 text-center text-sm text-muted-foreground">
            No notes match “{query}” yet.
            <a
              href={site.suggestUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1.5 font-medium text-link hover:underline"
            >
              <Plus className="size-4" aria-hidden />
              Suggest a video on GitHub
            </a>
          </div>
        )}
        {failed && (
          <p className="px-6 py-4 text-center text-sm text-muted-foreground">
            Chapters did not load. Check your connection, then open search again.
          </p>
        )}
      </CommandList>
    </Command>
  );
}

/** The search box in the header. On phones it is an icon. */
export function SearchButton() {
  const setOpen = useSearch();
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label="Search the notes"
      className={cn(
        "order-last flex size-10 shrink-0 items-center justify-center gap-2.5 rounded-md border bg-background text-sm text-muted-foreground hover:border-input",
        "sm:order-none sm:ml-3 sm:w-auto sm:min-w-0 sm:flex-[0_1_27rem] sm:justify-start sm:px-3"
      )}
    >
      <SearchIcon className="size-4 shrink-0" aria-hidden />
      <span className="hidden flex-1 truncate text-left sm:block">
        Search chapters, creators or topics
      </span>
      <Kbd className="hidden lg:inline-flex">Ctrl K</Kbd>
    </button>
  );
}
