import type { MetadataRoute } from "next";

import { creators } from "@/data/creators";
import { allChapters } from "@/lib/notes";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    ...creators.map((creator) => `/creators/${creator.id}`),
    ...allChapters.map((chapter) => `/notes/${chapter.slug}`),
  ].map((path) => ({ url: new URL(path, site.url).toString() }));
}
