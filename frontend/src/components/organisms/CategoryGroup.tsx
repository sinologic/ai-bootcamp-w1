"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CategoryBadge } from "@/components/atoms/CategoryBadge";
import { DeleteButton } from "@/components/atoms/DeleteButton";
import { LinkCard } from "@/components/molecules/LinkCard";
import { LinkForm } from "@/components/molecules/LinkForm";
import type { Category } from "@/lib/types";

interface CategoryGroupProps {
  category: Category;
  onDeleteCategory: (id: number) => void;
  onAddLink: (data: { name: string; url: string; category_id: number }) => void;
  onDeleteLink: (id: number) => void;
  onUpdateLink: (id: number, data: { name?: string; url?: string }) => void;
}

export function CategoryGroup({
  category,
  onDeleteCategory,
  onAddLink,
  onDeleteLink,
  onUpdateLink,
}: CategoryGroupProps) {
  return (
    <Card>
      <CardHeader className="d-flex flex-row align-items-center justify-content-between pb-2">
        <CardTitle className="d-flex align-items-center gap-2">
          <CategoryBadge name={category.name} />
          <span className="text-sm text-muted-foreground">
            {category.links.length} link{category.links.length !== 1 ? "s" : ""}
          </span>
        </CardTitle>
        <DeleteButton
          onClick={() => onDeleteCategory(category.id)}
          label="Remove"
        />
      </CardHeader>
      <CardContent className="d-flex flex-column gap-2">
        {category.links.map((link) => (
          <LinkCard
            key={link.id}
            link={link}
            onDelete={onDeleteLink}
            onUpdate={onUpdateLink}
          />
        ))}
        <LinkForm categoryId={category.id} onSubmit={onAddLink} />
      </CardContent>
    </Card>
  );
}
