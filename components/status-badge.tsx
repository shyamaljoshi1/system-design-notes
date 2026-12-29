"use client";

import { Badge } from "@/components/ui/badge";
import { useStatus } from "@/lib/progress";
import { cn } from "@/lib/utils";

const styles = {
  New: "bg-muted text-muted-foreground",
  Reading: "bg-tip text-tip-foreground",
  Read: "bg-accent text-link",
  Revised: "bg-success text-success-foreground",
};

export function StatusBadge({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const status = useStatus(slug);
  return (
    <Badge
      variant="secondary"
      className={cn("rounded-full font-semibold", styles[status], className)}
    >
      {status}
    </Badge>
  );
}
