"use client";

import { Button } from "@/components/ui/button";

interface DeleteButtonProps {
  onClick: () => void;
  label?: string;
}

export function DeleteButton({ onClick, label = "Delete" }: DeleteButtonProps) {
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onClick}
      className="text-danger"
    >
      {label}
    </Button>
  );
}
