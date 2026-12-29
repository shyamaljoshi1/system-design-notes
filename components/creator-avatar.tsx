import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { Creator } from "@/data/creators";
import { cn } from "@/lib/utils";

export function CreatorAvatar({
  creator,
  className,
  inverted,
}: {
  creator: Creator;
  className?: string;
  inverted?: boolean;
}) {
  const { bg, ink } = creator.colors;
  const initials = creator.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2);

  return (
    <Avatar aria-hidden className={cn("size-6 text-[9px]", className)}>
      <AvatarFallback
        className="font-bold [font-size:inherit]"
        style={
          inverted
            ? { background: ink, color: bg }
            : { background: bg, color: ink }
        }
      >
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}
