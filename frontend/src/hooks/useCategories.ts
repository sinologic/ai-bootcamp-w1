"use client";

import { useState, useEffect, useCallback } from "react";
import type { Category } from "@/lib/types";
import * as api from "@/lib/api";

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const data = await api.getCategories();
      setCategories(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addCategory = async (name: string) => {
    await api.createCategory(name);
    await refresh();
  };

  const removeCategory = async (id: number) => {
    await api.deleteCategory(id);
    await refresh();
  };

  const addLink = async (data: {
    name: string;
    url: string;
    category_id: number;
  }) => {
    await api.createLink(data);
    await refresh();
  };

  const removeLink = async (id: number) => {
    await api.deleteLink(id);
    await refresh();
  };

  const editLink = async (
    id: number,
    data: { name?: string; url?: string }
  ) => {
    await api.updateLink(id, data);
    await refresh();
  };

  return {
    categories,
    loading,
    error,
    addCategory,
    removeCategory,
    addLink,
    removeLink,
    editLink,
  };
}
