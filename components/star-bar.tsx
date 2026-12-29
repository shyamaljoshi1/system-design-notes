"use client";

import { ArrowRight, Star, X } from "lucide-react";

import { site } from "@/lib/site";

const KEY = "system-design-notes:star-bar";

export const STAR_BAR_SCRIPT = `try{if(localStorage.getItem("${KEY}")==="off")document.documentElement.dataset.starBar="off"}catch(e){}`;

export function StarBar() {
  function hide() {
    document.documentElement.dataset.starBar = "off";
    try {
      localStorage.setItem(KEY, "off");
    } catch {
      // Hidden for this visit only.
    }
  }

  return (
    <div className="star-bar relative hidden h-10 items-center justify-center bg-[#0f1e3d] px-12 text-[13px] text-white sm:flex">
      <a
        href={site.repoUrl}
        target="_blank"
        rel="noopener"
        className="flex h-full items-center gap-2 underline-offset-4 hover:underline"
      >
        <Star className="size-3.5 fill-brand text-brand" aria-hidden />
        Free and open source. Star it on GitHub
        <ArrowRight className="size-3.5" aria-hidden />
      </a>
      <button
        type="button"
        onClick={hide}
        aria-label="Hide this message"
        className="absolute right-1 flex size-10 items-center justify-center text-[#c9d4ea] hover:text-white"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}
