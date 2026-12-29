import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="no-print mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 border-t pt-4 text-[13px] text-muted-foreground">
      <p className="flex-1 basis-64">
        Notes by {site.author}. Videos belong to their creators.
      </p>
      <a
        href={site.repoUrl}
        target="_blank"
        rel="noopener"
        className="py-2 font-medium text-foreground hover:underline"
      >
        GitHub
      </a>
      <a
        href={site.suggestUrl}
        target="_blank"
        rel="noopener"
        className="py-2 font-medium text-foreground hover:underline"
      >
        Suggest a video
      </a>
    </footer>
  );
}
