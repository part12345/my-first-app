"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectSearch({ projects }: { projects: Project[] }) {
  const [searchText, setSearchText] = useState("");

  const filteredProjects = projects.filter((project) => {
    const search = searchText.toLowerCase();

    return (
      project.name.toLowerCase().includes(search) ||
      project.description.toLowerCase().includes(search)
    );
  });

  return (
    <section className="mt-6">
      <label htmlFor="project-search" className="mb-2 block font-medium">
        Search projects
      </label>

      <input
        id="project-search"
        type="text"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        placeholder="Type a project name..."
        className="w-full max-w-md rounded border border-gray-400 px-3 py-2"
      />

      {filteredProjects.length > 0 ? (
        <ul className="mt-4 space-y-3">
          {filteredProjects.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="font-medium text-blue-700 underline hover:text-blue-900"
              >
                {project.name}
              </Link>
              <p className="mt-1 text-sm">{project.description}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-gray-600">No projects found.</p>
      )}
    </section>
  );
}
