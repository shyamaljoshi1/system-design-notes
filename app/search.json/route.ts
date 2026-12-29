import { getCreator } from "@/data/creators";
import { allChapters, getNotes } from "@/lib/notes";

export const dynamic = "force-static";

export type SearchData = {
  chapters: {
    slug: string;
    number: number;
    title: string;
    creator: string;
    topics: string[];
  }[];
  sections: {
    slug: string;
    id: string;
    chapter: string;
    number: number;
    title: string;
    time?: string;
    terms: string[];
  }[];
};

/** The search box loads this the first time it opens. */
export function GET() {
  const data: SearchData = {
    chapters: allChapters.map((chapter) => ({
      slug: chapter.slug,
      number: chapter.number,
      title: chapter.title,
      creator: getCreator(chapter.creator).name,
      topics: chapter.topics,
    })),
    sections: allChapters.flatMap((chapter) =>
      (getNotes(chapter.slug)?.sections ?? []).map((section) => ({
        ...section,
        slug: chapter.slug,
        chapter: chapter.shortTitle,
      }))
    ),
  };
  return Response.json(data);
}
