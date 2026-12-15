import { Link } from "@tanstack/react-router";

import type { projects } from "@/lib/portfolio-data";

type Project = (typeof projects)[number];

export function ProjectPreview({ project }: { project: Project }) {
  return (
    <div className="group flex items-center justify-center">
      <div className="project-preview relative flex items-center justify-center overflow-hidden bg-hero">
        <Link to="/projects" hash={project.slug} aria-label={`View ${project.title}`}>
          <img
            alt={`${project.title} illustration`}
            src={project.image}
            className="h-[300px] w-full object-contain p-8 transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <Link
          to="/projects"
          hash={project.slug}
          className="absolute inset-0 flex items-center justify-center bg-overlay opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          <span className="rounded-md bg-purple px-4 py-2 font-montserrat text-lg text-on-dark">
            View Project
          </span>
        </Link>
      </div>
    </div>
  );
}
