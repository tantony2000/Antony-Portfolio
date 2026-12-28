import { notFound } from "next/navigation";
import Link from "next/link";
import { projectPath, projects } from "@/data/projects";
import { pageMeta } from "@/lib/site";
import { ProjectVisual } from "@/components/ProjectVisual";
import { ProjectLinks } from "@/components/Projects";
import { ModelExplanation } from "@/components/CaseFigures";
import { SocialModel, SleepFactors } from "@/components/CaseInteractions";
import { ModelComparison } from "@/components/ModelComparison";
import "../case.css";
import { Pipeline, ThesisCharts } from "@/components/ProjectAnalysis";
import { Tags } from "@/components/Section";
import { Reveal } from "@/components/Motion";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  return pageMeta(project.title + " | Antony Cyriac Thekkedath", project.description, projectPath(slug));
}

export default async function ProjectCase({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return (
    <article className={"case wrap case-" + project.visual}>
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link className="text-link" href="/#projects">
          Projects
        </Link>
        <span>/</span> Case study
      </nav>
      <header className="case-heading">
        <div>
          <div className="eyebrow">{project.context}</div>
          <h1>
            {project.title}
            <span>.</span>
          </h1>
          <p>{project.description}</p>
          <div className="status-text">{project.status}</div>
          {(project.source || project.demo) && (
            <div className="project-actions">
              <ProjectLinks project={project} />
            </div>
          )}
        </div>
        {project.slug === "patient-no-show" ? <ModelComparison /> : <ProjectVisual project={project} />}
      </header>
      <div className="case-content">
        <Reveal className="case-block">
          <h2>{project.question}</h2>
          <p>{project.problem}</p>
        </Reveal>
        <Reveal className="case-block">
          <h2>Technical approach</h2>
          <p>{project.approach}</p>
          <Tags items={project.stack} />
        </Reveal>
        <Pipeline flow={project.flow} />
        {project.slug === "postify" && <SocialModel />}
        <Reveal className="case-block">
          <h2>{project.visual === "social" ? "Core features" : "Analysis and evaluation"}</h2>
          <ul className="bullets">
            {project.features.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="case-block">
          <h2>{project.challenge}</h2>
          <p>{project.solution}</p>
        </Reveal>
        {project.slug === "patient-no-show" && (
          <>
            <ModelExplanation />
            <ThesisCharts />
          </>
        )}
        {project.slug === "sleep-health" && <SleepFactors />}
        <Reveal className="case-block">
          <h2>{project.visual === "social" ? "Where the build stands" : "What I learned"}</h2>
          <p>{project.outcome}</p>
        </Reveal>
      </div>
      <nav className="case-end" aria-label="More projects">
        {projects.length > 1 && (
          <Link href={projectPath(next.slug)}>
            <small>Next case study</small>
            <span>{next.title}</span>
          </Link>
        )}
        <Link className="text-link" href="/#projects">
          All projects
        </Link>
      </nav>
    </article>
  );
}
