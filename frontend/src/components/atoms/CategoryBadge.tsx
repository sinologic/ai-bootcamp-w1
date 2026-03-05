"use client";

import { Badge } from "@/components/ui/badge";

interface CategoryBadgeProps {
  name: string;
}

export function CategoryBadge({ name }: CategoryBadgeProps) {
  return <Badge variant="secondary">{name}</Badge>;
}
