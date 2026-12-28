import { BookOpen, Github, Globe } from "lucide-react";
import Link from "next/link";
import { projects, projectPath, type Project } from "@/data/projects";
import { SectionTitle, Tags } from "./Section";
import { ProjectFilters } from "./ProjectFilters";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.source && (
        <a className="source-link" href={project.source} target="_blank" rel="noreferrer">
          <Github size={18} /> Source code
        </a>
      )}
      {project.demo && (
        <a className="source-link" href={project.demo} target="_blank" rel="noreferrer">
          <Globe size={18} /> Live demo
        </a>
      )}
    </>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const url = projectPath(project.slug);
  return (
    <>
      <Link href={url} tabIndex={-1} aria-label={"Explore " + project.title} className="visual-link">
        <ProjectVisual project={project} />
      </Link>
      <div className="project-copy">
        <div className="eyebrow">{project.context}</div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <Tags items={project.stack} />
        <div className="status-text">{project.status}</div>
        <div className="project-actions">
          <Link className="button secondary" href={url}>
            <BookOpen size={18} />
            Case study<span className="sr-only"> for {project.title}</span>
          </Link>
          <ProjectLinks project={project} />
        </div>
      </div>
    </>
  );
}

export function Projects() {
  const items = projects.map((project) => ({
    slug: project.slug,
    tags: project.categories,
    content: <ProjectCard project={project} />,
  }));
  return (
    <section className="section wrap" id="projects" aria-labelledby="projects-title">
      <SectionTitle number="04" label="Selected work" title="Featured projects" id="projects-title" />
      <ProjectFilters items={items} />
    </section>
  );
}
