import { projects } from "@/lib/projects";
import ProjectSearch from "./project-search";

export const metadata = {
  title: "Projects | John Patrick Gallego's Site",
};

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">My Projects</h1>
      <p className="mt-2">
        Here are some of the projects I have created or worked on during my IT studies.
      </p>

      <ProjectSearch projects={projects} />
    </main>
  );
}
