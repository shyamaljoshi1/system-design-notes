"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

let request: Promise<number | null> | undefined;

function loadStars() {
  request ??= fetch("/api/stars")
    .then((response) => response.json())
    .then((data) => (typeof data.stars === "number" ? data.stars : null))
    .catch(() => null);
  return request;
}

const compact = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
});

/** Links to the repo. The star count shows once GitHub returns one. */
export function StarButton({
  className,
  variant = "default",
  size = "lg",
  label = "Star on GitHub",
}: {
  className?: string;
  variant?: React.ComponentProps<typeof Button>["variant"] | "brand";
  size?: React.ComponentProps<typeof Button>["size"];
  label?: string;
}) {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    loadStars().then((count) => active && setStars(count));
    return () => {
      active = false;
    };
  }, []);

  return (
    <Button
      asChild
      size={size}
      variant={variant === "brand" ? "default" : variant}
      className={cn(
        "px-4 font-semibold shadow-none",
        variant === "brand" &&
          "bg-brand text-brand-foreground hover:bg-brand/85",
        variant === "outline" && "bg-card",
        className
      )}
    >
      <a href={site.repoUrl} target="_blank" rel="noopener">
        <Star className="fill-current" aria-hidden />
        {label}
        {stars ? (
          <span className="border-l border-current/25 pl-2 tabular-nums">
            {compact.format(stars)}
          </span>
        ) : null}
      </a>
    </Button>
  );
}
