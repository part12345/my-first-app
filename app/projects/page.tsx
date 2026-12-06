import { projects } from "@/lib/projects";
import Link from "next/link";

export const metadata = {
  title: "Projects | John Patrick Gallego's Site",
};

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">My Projects</h1>
      <p className="mt-2">Here are some of the projects I have created or worked on during my IT studies.</p>

      <ul className="mt-4 space-y-3">
        {projects.map((project) => (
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
    </main>
  );
}
