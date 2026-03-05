"use client";

interface LinkItemProps {
  name: string;
  url: string;
}

export function LinkItem({ name, url }: LinkItemProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="d-block small text-truncate text-primary"
    >
      {name}
    </a>
  );
}
