"use client";

import { useEffect, useRef, useState } from "react";

import type { Chapter } from "@/data/chapters";
import { getCreator } from "@/data/creators";
import { cn } from "@/lib/utils";

/**
 * The video's YouTube thumbnail. Behind it sits a plain cover in the creator's
 * colours, which shows while the picture loads or if YouTube has none.
 */
export function Thumbnail({
  chapter,
  className,
  eager,
  plain,
}: {
  chapter: Pick<Chapter, "creator" | "shortTitle" | "video">;
  className?: string;
  eager?: boolean;
  /** Leaves the name off the cover, for when a play button sits on it. */
  plain?: boolean;
}) {
  const [size, setSize] = useState<"hq720" | "mqdefault" | "none">("hq720");
  const image = useRef<HTMLImageElement>(null);
  const { bg, ink } = getCreator(chapter.creator).colors;

  function check(element: HTMLImageElement) {
    // YouTube answers with a 120 px grey picture when a size does not exist.
    if (element.naturalWidth <= 120) {
      setSize((now) => (now === "hq720" ? "mqdefault" : "none"));
    }
  }

  // The picture can finish or fail before React attaches its handlers.
  useEffect(() => {
    if (image.current?.complete) check(image.current);
  }, []);

  return (
    <span
      className={cn(
        "relative flex aspect-video items-center justify-center overflow-hidden",
        className
      )}
      style={{ background: bg, color: ink }}
    >
      {!plain && (
        <span
          aria-hidden
          className="px-4 text-center font-heading text-sm font-bold sm:text-lg"
        >
          {chapter.shortTitle}
        </span>
      )}
      {size !== "none" && (
        // YouTube already serves these small and cached, so next/image adds nothing.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={image}
          src={`https://i.ytimg.com/vi/${chapter.video.id}/${size}.jpg`}
          alt=""
          loading={eager ? "eager" : "lazy"}
          onLoad={(event) => check(event.currentTarget)}
          onError={() => setSize("none")}
          className="absolute inset-0 size-full object-cover"
        />
      )}
      <span className="absolute right-2 bottom-2 rounded bg-black/75 px-1.5 py-0.5 text-xs font-semibold text-white tabular-nums">
        {chapter.video.duration}
      </span>
    </span>
  );
}
