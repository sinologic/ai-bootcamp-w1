"use client";

import { useCategories } from "@/hooks/useCategories";
import { CategoryGroup } from "./CategoryGroup";
import { CategoryForm } from "@/components/molecules/CategoryForm";

export function Dashboard() {
  const {
    categories,
    loading,
    error,
    addCategory,
    removeCategory,
    addLink,
    removeLink,
    editLink,
  } = useCategories();

  if (loading) return <p className="text-center text-muted-foreground">Loading...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="space-y-6">
      <CategoryForm onSubmit={addCategory} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <CategoryGroup
            key={cat.id}
            category={cat}
            onDeleteCategory={removeCategory}
            onAddLink={addLink}
            onDeleteLink={removeLink}
            onUpdateLink={editLink}
          />
        ))}
      </div>
      {categories.length === 0 && (
        <p className="text-center text-muted-foreground">
          No categories yet. Add one above to get started.
        </p>
      )}
    </div>
  );
}
