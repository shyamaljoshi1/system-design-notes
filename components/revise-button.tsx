"use client";

import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { changeRevised } from "@/components/revise-toast";
import { useStatus } from "@/lib/progress";
import { cn } from "@/lib/utils";

export function ReviseButton({
  chapter,
}: {
  chapter: { slug: string; number: number };
}) {
  const revised = useStatus(chapter.slug) === "Revised";
  return (
    <Button
      variant="outline"
      size="lg"
      aria-pressed={revised}
      onClick={() => changeRevised(chapter, !revised)}
      className={cn(
        "bg-card px-4 font-semibold shadow-none",
        revised &&
          "border-transparent bg-success text-success-foreground hover:bg-success/80 hover:text-success-foreground dark:border-transparent dark:bg-success dark:hover:bg-success/80"
      )}
    >
      <Check />
      {revised ? "Revised" : "Mark as revised"}
    </Button>
  );
}
