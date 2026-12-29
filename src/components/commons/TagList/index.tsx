import React from 'react';

interface TagListProps {
  items: string[];
}

export const TagList: React.FC<TagListProps> = ({ items }) => {
  if (items.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tecnologias">
      {items.map((item) => (
        <li key={item} className="rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-link ring-1 ring-inset ring-primary/30">
          {item}
        </li>
      ))}
    </ul>
  );
};
