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
  if (error) return <p className="text-center text-danger">{error}</p>;

  return (
    <div>
      <div className="mb-4">
        <CategoryForm onSubmit={addCategory} />
      </div>
      <div className="row g-4">
        {categories.map((cat) => (
          <div key={cat.id} className="col-12 col-md-6 col-lg-4 col-xl-3">
            <CategoryGroup
              category={cat}
              onDeleteCategory={removeCategory}
              onAddLink={addLink}
              onDeleteLink={removeLink}
              onUpdateLink={editLink}
            />
          </div>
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
