"use client";

import { useEffect, useRef, useState } from "react";
import { BookMarked, Github, GitCommitHorizontal } from "lucide-react";
import { profile } from "@/data/profile";

type Repo = { name: string; description: string | null; language: string | null };
type Contribution = { id: string; repo: { name: string }; type: string; created_at: string };
const user = profile.github.split("/").pop()!;
const api = "https://api.github.com/users/" + user;

// Featured links curated from the public profile. No guessed counters or activity.
const featured: Repo[] = [
  {
    name: "Postify",
    description: "Social networking backend with Express, Sequelize and PostgreSQL.",
    language: null,
  },
  { name: "LEAF_DISEASE", description: "Data science project", language: "Jupyter Notebook" },
  { name: "basic_js", description: null, language: "JavaScript" },
];
const eventLabels: Record<string, string> = {
  PushEvent: "Pushed to",
  CreateEvent: "Created a reference in",
  PullRequestEvent: "Pull request activity in",
  IssuesEvent: "Issue activity in",
  PullRequestReviewEvent: "Reviewed a pull request in",
  ReleaseEvent: "Released in",
};

async function loadList(endpoint: string, signal: AbortSignal) {
  const response = await fetch(api + endpoint, { signal, referrerPolicy: "no-referrer" });
  if (!response.ok) throw new Error("Cannot load public profile");
  const values: unknown = await response.json();
  if (!Array.isArray(values)) throw new Error("No public data");
  return values;
}

export function GitHub() {
  const section = useRef<HTMLElement>(null);
  const [repos, setRepos] = useState<Repo[]>([]);
  const [events, setEvents] = useState<Contribution[]>([]);
  const [latest, setLatest] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(6000)]);
        const safe = /^[a-z0-9._-]+$/i;
        void loadList("/repos?type=owner&sort=pushed&per_page=100", signal)
          .then((rows) =>
            setRepos(
              rows.filter(
                (r) => !r.private && safe.test(r.name) && r.owner?.login?.toLowerCase() === user,
              ),
            ),
          )
          .catch(() => {
            /* Keep the curated links. */
          });
        void loadList("/events/public?per_page=50", signal)
          .then((rows) =>
            setEvents(
              rows
                .filter(
                  (e) =>
                    eventLabels[e.type] &&
                    e.repo?.name?.split("/").length === 2 &&
                    e.repo.name.split("/").every((s: string) => safe.test(s)) &&
                    Number.isFinite(Date.parse(e.created_at)),
                )
                .slice(0, 3),
            ),
          )
          .catch(() => {
            /* The link to the public profile remains available. */
          });
      },
      { rootMargin: "350px" },
    );
    if (section.current) observer.observe(section.current);
    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, []);
  const featuredRepos = featured.flatMap((r) => {
    if (!repos.length) return [r];
    const repo = repos.find((t) => t.name.toLowerCase() === r.name.toLowerCase());
    return repo ? [{ ...repo, description: repo.description || r.description }] : [];
  });
  const visible = latest || !featuredRepos.length ? repos.slice(0, 6) : featuredRepos;

  return (
    <section className="github wrap" id="github" aria-labelledby="github-title" ref={section}>
      <div className="git-top">
        <h2 id="github-title">
          <Github size={27} />
          On GitHub
        </h2>
        <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
          @{user}
        </a>
      </div>
      {repos.length > 0 && featuredRepos.length > 0 ? (
        <div className="filters" role="group" aria-label="Repository view">
          <button type="button" aria-pressed={!latest} onClick={() => setLatest(false)}>
            Featured
          </button>
          <button type="button" aria-pressed={latest} onClick={() => setLatest(true)}>
            Recently updated
          </button>
        </div>
      ) : (
        <p className="git-label">{repos.length ? "Recently updated" : "Featured repositories"}</p>
      )}
      <div className="repo-grid">
        {visible.map((repo) => (
          <a
            key={repo.name}
            className="repo"
            href={profile.github + "/" + repo.name}
            target="_blank"
            rel="noreferrer"
          >
            <h3>
              <BookMarked size={18} />
              {repo.name}
            </h3>
            {repo.description && <p>{repo.description}</p>}
            {repo.language && <small>{repo.language}</small>}
          </a>
        ))}
      </div>
      {events.length > 0 && (
        <div className="events">
          <h3>Recent public activity</h3>
          <ul>
            {events.map((e) => (
              <li key={e.id}>
                <GitCommitHorizontal size={18} />
                <span>
                  {eventLabels[e.type]}{" "}
                  <a href={"https://github.com/" + e.repo.name} target="_blank" rel="noreferrer">
                    {e.repo.name}
                  </a>
                </span>
                <time dateTime={e.created_at}>
                  {new Date(e.created_at).toLocaleDateString("en-IE", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </time>
              </li>
            ))}
          </ul>
        </div>
      )}
      <a
        className="text-link"
        href={profile.github + "?tab=repositories"}
        target="_blank"
        rel="noreferrer"
      >
        All public repositories
      </a>
      {/* {!events.length && (
        <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
          Contribution activity on GitHub
        </a>
      )} */}
    </section>
  );
}
