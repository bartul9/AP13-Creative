"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export type Project = {
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
};

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const categories = useMemo(() => ["All", ...Array.from(new Set(projects.map((p) => p.category)))], [projects]);
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div role="group" aria-label="Filter by category" className="mb-8 inline-flex gap-1 rounded-xl border border-line bg-secondary p-1">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={active === category}
            onClick={() => setActive(category)}
            className={cn(
              "min-h-10 rounded-lg px-4 text-sm font-semibold transition-[background,color,box-shadow] duration-150",
              active === category ? "bg-card text-foreground shadow-e2" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="card p-8 text-muted-foreground">Nothing in this category yet.</p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((project) => (
            <article key={project.title} className="card card-lift log-line group flex flex-col p-3">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[0.875rem] bg-[#0a141e]">
                <Image
                  src={project.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                  sizes="(min-width: 768px) 36rem, 100vw"
                />
                <span className="badge absolute left-3 top-3 bg-white/90 text-[var(--n-900)] backdrop-blur">{project.category}</span>
              </div>
              <div className="flex flex-1 flex-col px-4 pb-4 pt-6">
                <h3 className="h-card">{project.title}</h3>
                <p className="copy mt-2.5 flex-1">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
