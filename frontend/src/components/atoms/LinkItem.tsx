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
      className="text-sm text-blue-600 hover:text-blue-800 hover:underline truncate block"
    >
      {name}
    </a>
  );
}
