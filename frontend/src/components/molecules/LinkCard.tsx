"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { LinkItem } from "@/components/atoms/LinkItem";
import { DeleteButton } from "@/components/atoms/DeleteButton";
import type { Link } from "@/lib/types";

interface LinkCardProps {
  link: Link;
  onDelete: (id: number) => void;
  onUpdate: (id: number, data: { name?: string; url?: string }) => void;
}

export function LinkCard({ link, onDelete, onUpdate }: LinkCardProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(link.name);
  const [url, setUrl] = useState(link.url);

  const handleSave = () => {
    onUpdate(link.id, { name, url });
    setEditing(false);
  };

  if (editing) {
    return (
      <Card className="p-3 d-flex flex-column gap-2">
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Link name"
          aria-label="Link name"
        />
        <Input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="URL"
          aria-label="URL"
        />
        <div className="d-flex gap-2">
          <Button size="sm" onClick={handleSave}>
            Save
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setEditing(false)}>
            Cancel
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-3 d-flex align-items-center justify-content-between gap-2">
      <LinkItem name={link.name} url={link.url} />
      <div className="d-flex gap-1 flex-shrink-0">
        <Button size="sm" variant="ghost" onClick={() => setEditing(true)}>
          Edit
        </Button>
        <DeleteButton onClick={() => onDelete(link.id)} />
      </div>
    </Card>
  );
}
