import { Category, Link } from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed: ${res.status}`);
  }
  return res.json();
}

export function getCategories(): Promise<Category[]> {
  return request<Category[]>("/api/categories");
}

export function createCategory(name: string): Promise<Category> {
  return request<Category>("/api/categories", {
    method: "POST",
    body: JSON.stringify({ name }),
  });
}

export function deleteCategory(id: number): Promise<void> {
  return request("/api/categories/" + id, { method: "DELETE" });
}

export function getLinks(categoryId?: number): Promise<Link[]> {
  const query = categoryId != null ? `?category_id=${categoryId}` : "";
  return request<Link[]>("/api/links" + query);
}

export function createLink(data: {
  name: string;
  url: string;
  category_id: number;
}): Promise<Link> {
  return request<Link>("/api/links", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateLink(
  id: number,
  data: Partial<Pick<Link, "name" | "url" | "position">>
): Promise<Link> {
  return request<Link>("/api/links/" + id, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteLink(id: number): Promise<void> {
  return request("/api/links/" + id, { method: "DELETE" });
}
