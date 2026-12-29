"use client";

import { toast } from "sonner";

import { setRevised } from "@/lib/progress";
import { site } from "@/lib/site";

/** Saves the change, and thanks the reader with a link to star the repo. */
export function changeRevised(
  chapter: { slug: string; number: number },
  revised: boolean
) {
  setRevised(chapter.slug, revised);
  const id = `revised-${chapter.slug}`;
  if (!revised) {
    toast.dismiss(id);
    return;
  }
  toast.success(`Chapter ${chapter.number} marked as revised`, {
    id,
    description: "If it helped, star the repo.",
    action: {
      label: "Star",
      onClick: () => window.open(site.repoUrl, "_blank", "noopener"),
    },
  });
}
