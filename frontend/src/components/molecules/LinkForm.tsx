"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface LinkFormProps {
  categoryId: number;
  onSubmit: (data: { name: string; url: string; category_id: number }) => void;
}

export function LinkForm({ categoryId, onSubmit }: LinkFormProps) {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !url.trim()) return;
    onSubmit({ name: name.trim(), url: url.trim(), category_id: categoryId });
    setName("");
    setUrl("");
  };

  return (
    <form onSubmit={handleSubmit} className="d-flex gap-2">
      <Input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Link name"
        aria-label="Link name"
        className="flex-grow-1"
      />
      <Input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://..."
        aria-label="URL"
        className="flex-grow-1"
      />
      <Button type="submit" size="sm">
        Add
      </Button>
    </form>
  );
}
