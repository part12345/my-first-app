export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "bitebuddy",
    name: "BiteBuddy",
    description:
      "A canteen ordering app that allows students to browse the menu, place food orders, choose a payment method, and track their orders until they are ready for pickup.",
  },
  {
    slug: "job-application-tracker",
    name: "Job Application Tracker",
    description:
      "A web-based system that helps users organize job applications, monitor application progress, and keep track of companies, positions, and interview updates.",
  },
  {
    slug: "personal-task-tracker",
    name: "Personal Task Tracker",
    description:
      "A simple task management website where users can add tasks, update their status, and organize their daily activities.",
  },
  {
    slug: "arduino-smoke-and-temperature-detector",
    name: "Arduino Smoke and Temperature Detector",
    description:
      "An Arduino project that monitors smoke and temperature, activates an alarm and fan when needed, displays information on an LCD, and controls an automatic door.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
