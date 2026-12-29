import "server-only";

import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { cache } from "react";
import { parse, type HTMLElement } from "node-html-parser";

import { chapters, type Chapter } from "@/data/chapters";

export type Section = {
  id: string;
  number: number;
  title: string;
  /** Where the section starts in the video, such as "14:45". */
  time?: string;
  /** Terms in bold, so search finds "preflight" or "dead-letter queue". */
  terms: string[];
};

export type Notes = {
  html: string;
  sections: Section[];
  /** The "In one line" box as plain text. */
  summary: string;
  hasAddedTag: boolean;
  hasDescriptionTag: boolean;
};

/** What cards, menus and lists need to know about a chapter. */
export type ChapterInfo = Chapter & {
  hasNotes: boolean;
  /** Address of public/pdfs/<slug>.pdf, if that file exists. */
  pdf?: string;
};

const notesFile = (slug: string) =>
  path.join(process.cwd(), "content/notes", `${slug}.html`);

const pdfFile = (slug: string) =>
  path.join(process.cwd(), "public/pdfs", `${slug}.pdf`);

/** Every page is built once, so these files are only read at build time. */
export const allChapters: ChapterInfo[] = [...chapters]
  .sort((a, b) => a.number - b.number)
  .map((chapter) => ({
    ...chapter,
    hasNotes: existsSync(notesFile(chapter.slug)),
    pdf: existsSync(pdfFile(chapter.slug))
      ? `/pdfs/${chapter.slug}.pdf`
      : undefined,
  }));

export function getChapter(slug: string) {
  return allChapters.find((chapter) => chapter.slug === slug);
}

export function chaptersBy(creatorId: string) {
  return allChapters.filter((chapter) => chapter.creator === creatorId);
}

/**
 * Turns a notes file, written for print, into the body of a chapter page.
 * The wording and diagrams stay exactly as they are in the file.
 */
export const getNotes = cache((slug: string): Notes | undefined => {
  if (!existsSync(notesFile(slug))) return undefined;

  const body = parse(readFileSync(notesFile(slug), "utf8")).querySelector(
    "body"
  );
  if (!body) return undefined;

  // The page has its own title, creator and section list.
  body.querySelector(".header")?.remove();

  const sections = body.querySelectorAll("h2").map(readHeading);
  collectTerms(body, sections);
  body.querySelectorAll("figure").forEach(prepareFigure);
  body.querySelectorAll("table").forEach(wrapTable);
  removePrintStyles(body);

  return {
    html: body.innerHTML,
    sections,
    summary: text(body.querySelector(".tldr")).replace(/^In one line:\s*/i, ""),
    hasAddedTag: Boolean(body.querySelector(".added")),
    hasDescriptionTag: Boolean(body.querySelector(".src")),
  };
});

/** <h2><span class="num">5</span>Title <span class="ts">14:45 – 19:23</span></h2> */
function readHeading(heading: HTMLElement, index: number): Section {
  const time = heading
    .querySelector(".ts")
    ?.text.match(/(?:\d+:)?\d{1,2}:\d{2}/)?.[0]
    .replace(/^0(?=\d:)/, "");

  heading.querySelector(".ts")?.remove();
  heading.querySelector(".num")?.remove();

  const title = text(heading);
  const number = index + 1;
  const id = `${number}-${slugify(title)}`;

  heading.setAttribute("id", id);
  heading.innerHTML =
    `<span class="num" aria-hidden="true">${number}</span>` +
    `<span class="title">${heading.innerHTML.trim()}</span>` +
    // The chapter page fills in the link to the video.
    (time ? `<a class="ts" data-time="${time}">${time}</a>` : "");

  return { id, number, title, time, terms: [] };
}

function collectTerms(body: HTMLElement, sections: Section[]) {
  let current: Section | undefined;
  for (const node of body.querySelectorAll("h2, b, code")) {
    if (node.tagName === "H2") {
      current = sections.find((item) => item.id === node.getAttribute("id"));
      continue;
    }
    const term = text(node);
    if (
      current &&
      term.length > 2 &&
      term.length <= 32 &&
      !current.terms.includes(term)
    ) {
      current.terms.push(term);
    }
  }
}

function prepareFigure(figure: HTMLElement) {
  const caption = text(figure.querySelector("figcaption"));
  const svg = figure.querySelector("svg");
  if (!svg) return;
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", caption || "Diagram");
  const label = caption.match(/^Fig(?:ure)?\s*\d+/)?.[0] ?? "diagram";
  figure.insertAdjacentHTML(
    "beforeend",
    `<button type="button" class="enlarge" aria-label="Enlarge ${label}"></button>`
  );
}

function wrapTable(table: HTMLElement) {
  table.replaceWith(`<div class="table-scroll">${table.toString()}</div>`);
}

/** Sizes in points are for paper. A few inline styles carry meaning: keep those. */
function removePrintStyles(body: HTMLElement) {
  for (const node of body.querySelectorAll("[style]")) {
    if (node.closest("svg")) continue;
    const style = node.getAttribute("style") ?? "";
    const classes: string[] = [];
    const kept = style.match(/counter-reset:[^;]+|list-style:[^;]+/)?.[0];

    if (/border-color:\s*#efb1b1/.test(style)) classes.push("card-red");
    if (/(^|;)\s*color:\s*#a12b2b/.test(style)) classes.push("text-red");
    if (/(^|;)\s*color:\s*#146b45/.test(style)) classes.push("text-green");
    if (/(^|;)\s*color:\s*#6a3fb5/.test(style)) classes.push("text-violet");

    if (kept) node.setAttribute("style", kept);
    else node.removeAttribute("style");
    classes.forEach((name) => node.classList.add(name));
  }
}

function text(node: HTMLElement | null) {
  return (node?.text ?? "").replace(/\s+/g, " ").trim();
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/, "");
}
