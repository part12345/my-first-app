import FavoriteButton from "./favorite-button";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Demo delay from class so the loading screen can appear.
  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (slug === "broken") {
    throw new Error("This project could not be loaded. Please try again.");
  }

  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">{project.name}</h1>

      <p className="mt-2">{project.description}</p>

      <FavoriteButton />

      <Link
        href="/projects"
        className="mt-4 inline-block text-blue-700 underline"
      >
        Back to Projects
      </Link>
    </main>
  );
}
