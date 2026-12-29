import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <h1 className="font-heading text-3xl font-bold text-heading">
        This page does not exist
      </h1>
      <p className="max-w-[44ch] text-muted-foreground">
        The link may be old. All chapters are on the home page.
      </p>
      <Button asChild size="lg" className="px-4 font-semibold">
        <Link href="/">See all notes</Link>
      </Button>
    </div>
  );
}
