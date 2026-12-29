"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import type { Section } from "@/lib/notes";
import { cn } from "@/lib/utils";

type Item = Pick<Section, "id" | "number" | "title" | "time">;

/** The id of the section being read. */
function useActiveSection(sections: Item[]) {
  const [active, setActive] = useState<string | undefined>(sections[0]?.id);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const line = window.innerHeight * 0.3;
      let current: string | undefined = sections[0]?.id;
      for (const { id } of sections) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line) current = id;
      }
      const { scrollHeight } = document.documentElement;
      if (window.innerHeight + window.scrollY >= scrollHeight - 4) {
        current = sections.at(-1)?.id;
      }
      setActive(current);
    }
    function onScroll() {
      frame ||= requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sections]);

  return active;
}

function Links({
  sections,
  active,
  onSelect,
}: {
  sections: Item[];
  active?: string;
  onSelect?: () => void;
}) {
  return (
    <ol className="flex flex-col gap-0.5">
      {sections.map((section) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            onClick={onSelect}
            aria-current={section.id === active ? "true" : undefined}
            className={cn(
              "flex gap-2 rounded-md px-2.5 py-1.5 text-sm leading-snug text-muted-foreground hover:bg-muted hover:text-foreground",
              section.id === active &&
                "bg-accent font-semibold text-accent-foreground hover:bg-accent"
            )}
          >
            <span className="flex-1">
              {section.number}. {section.title}
            </span>
            {section.time && (
              <span className="pt-px text-xs font-normal tabular-nums">
                {section.time}
              </span>
            )}
          </a>
        </li>
      ))}
    </ol>
  );
}

/** Right column on wide screens. */
export function OnThisPage({ sections }: { sections: Item[] }) {
  const active = useActiveSection(sections);
  return (
    <nav aria-label="On this page">
      <p className="px-2.5 pb-2 text-[13px] font-semibold text-heading">
        On this page
      </p>
      <Links sections={sections} active={active} />
    </nav>
  );
}

/** Folded list above the notes on phones and tablets. */
export function OnThisPageMenu({ sections }: { sections: Item[] }) {
  const [open, setOpen] = useState(false);
  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="rounded-xl border bg-card xl:hidden"
    >
      <CollapsibleTrigger className="group flex min-h-12 w-full items-center justify-between rounded-xl px-4 text-sm font-semibold text-heading">
        On this page
        <ChevronDown className="size-4 transition-transform group-data-[state=open]:rotate-180" />
      </CollapsibleTrigger>
      <CollapsibleContent className="px-2 pb-2">
        <nav aria-label="On this page">
          <Links sections={sections} onSelect={() => setOpen(false)} />
        </nav>
      </CollapsibleContent>
    </Collapsible>
  );
}
