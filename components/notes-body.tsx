"use client";

import { useEffect, useRef, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { markOpened, markRead } from "@/lib/progress";

/** The notes themselves, plus full-screen diagrams and reading progress. */
export function NotesBody({ slug, html }: { slug: string; html: string }) {
  const [figure, setFigure] = useState<{ svg: string; caption: string }>();
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    markOpened(slug);
    const element = end.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) markRead(slug);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [slug]);

  function onClick(event: React.MouseEvent<HTMLDivElement>) {
    const button = (event.target as HTMLElement).closest(".enlarge");
    const box = button?.closest("figure");
    const svg = box?.querySelector("svg");
    if (!box || !svg) return;
    setFigure({
      svg: svg.outerHTML,
      caption: box.querySelector("figcaption")?.textContent?.trim() ?? "",
    });
  }

  return (
    <>
      <div
        className="notes"
        onClick={onClick}
        // Our own files from content/notes, prepared in lib/notes.ts.
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <div ref={end} aria-hidden />

      <Dialog
        open={Boolean(figure)}
        onOpenChange={(open) => !open && setFigure(undefined)}
      >
        <DialogContent className="flex max-h-[calc(100svh-2rem)] flex-col gap-3 bg-[#fbfcfe] p-4 text-[#1d2433] sm:max-w-[min(94vw,80rem)] sm:p-6">
          <DialogTitle className="sr-only">Diagram</DialogTitle>
          <div
            tabIndex={0}
            role="group"
            aria-label="Diagram, scroll sideways on small screens"
            className="overflow-auto pt-6 [&_svg]:h-auto [&_svg]:max-h-[75svh] [&_svg]:w-full [&_svg]:min-w-[46rem]"
            dangerouslySetInnerHTML={{ __html: figure?.svg ?? "" }}
          />
          <DialogDescription className="text-center text-[#535d70]">
            {figure?.caption}
          </DialogDescription>
        </DialogContent>
      </Dialog>
    </>
  );
}
