"use client";

import { useState, type ReactNode } from "react";
import { m } from "framer-motion";
import { categories, type CategoryName } from "@/data/projects";

type Item = { slug: string; tags: CategoryName[]; content: ReactNode };
export function ProjectFilters({ items }: { items: Item[] }) {
  const [filter, setFilter] = useState<CategoryName | "All">("All");
  const matches = items.filter((item) => filter === "All" || item.tags.includes(filter));
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {(["All", ...categories] as const).map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === filter}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <span className="sr-only" role="status">
        {matches.length} {matches.length === 1 ? "project" : "projects"}
      </span>
      <div className="showcase">
        {matches.map((item) => (
          <m.article
            className="project"
            key={item.slug}
            layout="position"
            transition={{ duration: 0.3 }}
          >
            {item.content}
          </m.article>
        ))}
      </div>
    </>
  );
}
