"use client";

import { useSyncExternalStore } from "react";

/** Reading progress lives in this browser only. There are no accounts. */
export type Status = "New" | "Reading" | "Read" | "Revised";

type Progress = {
  status: Record<string, Status>;
  /** The chapter opened most recently. */
  last?: string;
};

const KEY = "system-design-notes:progress";
const EMPTY: Progress = { status: {} };

let current: Progress | undefined;
const listeners = new Set<() => void>();

function read(): Progress {
  if (current) return current;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
    current =
      saved && typeof saved.status === "object" && saved.status
        ? (saved as Progress)
        : EMPTY;
  } catch {
    current = EMPTY;
  }
  return current;
}

function write(next: Progress) {
  current = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage is blocked or full: progress still works until the tab closes.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY) return;
    current = undefined;
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useProgress() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function useStatus(slug: string): Status {
  return useProgress().status[slug] ?? "New";
}

/** Called when a chapter opens. */
export function markOpened(slug: string) {
  const progress = read();
  const status = progress.status[slug] ?? "New";
  if (progress.last === slug && status !== "New") return;
  write({
    last: slug,
    status: {
      ...progress.status,
      [slug]: status === "New" ? "Reading" : status,
    },
  });
}

/** Called when the end of a chapter comes into view. */
export function markRead(slug: string) {
  const progress = read();
  if (progress.status[slug] === "Read" || progress.status[slug] === "Revised")
    return;
  write({ ...progress, status: { ...progress.status, [slug]: "Read" } });
}

export function setRevised(slug: string, revised: boolean) {
  const progress = read();
  write({
    ...progress,
    status: { ...progress.status, [slug]: revised ? "Revised" : "Read" },
  });
}

export function countProgress(progress: Progress, slugs: string[]) {
  const revised = slugs.filter((slug) => progress.status[slug] === "Revised");
  const read = slugs.filter((slug) => progress.status[slug] === "Read");
  return { read: read.length + revised.length, revised: revised.length };
}
