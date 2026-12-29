"use client";

import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/ui/sidebar";

export function SidebarToggle() {
  const { toggleSidebar } = useSidebar();
  return (
    <Button
      variant="outline"
      size="icon"
      className="size-10 bg-card shadow-none"
      onClick={toggleSidebar}
      aria-label="Show or hide the chapter menu"
    >
      <Menu className="size-5" />
    </Button>
  );
}
