import { useEffect, useRef, useState } from "react";
import { PROJECT_FILTERS, PROJECTS } from "../data/portfolioData";
import { ArrowUpRightIcon, CloseIcon } from "./Icons";

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const closeBtnRef = useRef(null);

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  useEffect(() => {
    if (!selectedProject) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="border-t border-stone-250 max-w-[1160px] mx-auto px-6 md:px-10 py-14 md:py-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Selected Projects
          </h2>
          <p className="text-sm sm:text-base text-ink-muted mt-2 max-w-[58ch]">
            Full-stack, cloud, and web applications built end-to-end with
            documented architecture and live deployments.
          </p>
        </div>

        <div
          className="inline-flex flex-wrap sm:flex-nowrap gap-1.5 bg-stone-150 p-1 rounded-lg border border-stone-250 self-start shrink-0"
          role="group"
          aria-label="Filter projects by category"
        >
          {PROJECT_FILTERS.map((item) => {
            const isSelected = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setFilter(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  isSelected
                    ? "bg-surface text-ink shadow-sm border border-stone-250"
                    : "text-ink-muted hover:text-ink border border-transparent"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="bg-surface border border-stone-250 rounded-xl overflow-hidden flex flex-col"
          >
            <div className="aspect-[16/10] bg-stone-150 border-b border-stone-250 overflow-hidden">
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-5 flex-1 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="text-lg font-bold text-ink tracking-tight">
                  {project.name}
                </h3>
                <span className="font-mono text-[11px] text-ink-subtle shrink-0">
                  {project.categoryLabel}
                </span>
              </div>

              <p className="text-sm text-ink-muted leading-relaxed mb-4">
                {project.summary}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.keywords.slice(0, 4).map((kw) => (
                  <span
                    key={kw}
                    className="px-2 py-0.5 rounded-lg bg-paper border border-stone-250 text-xs font-medium text-ink-muted"
                  >
                    {kw}
                  </span>
                ))}
                {project.keywords.length > 4 && (
                  <span className="px-2 py-0.5 rounded-lg bg-paper border border-stone-250 text-xs font-mono text-ink-subtle">
                    +{project.keywords.length - 4}
                  </span>
                )}
              </div>

              <div className="mt-auto pt-4 border-t border-stone-250 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="px-3.5 py-2 rounded-lg bg-paper hover:bg-stone-150 border border-stone-350 text-xs font-semibold text-ink transition-colors"
                >
                  Details
                </button>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-accent-hover transition-colors no-underline"
                >
                  <span>{project.linkLabel}</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/45 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProject(null);
            }
          }}
        >
          <div className="bg-surface border border-stone-250 rounded-xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-xl">
            <div className="p-5 sm:px-7 sm:py-5 border-b border-stone-250 flex items-start justify-between gap-4 shrink-0">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent font-medium">
                  {selectedProject.categoryLabel}
                </p>
                <h3
                  id="project-modal-title"
                  className="text-xl sm:text-2xl font-bold text-ink tracking-tight mt-1"
                >
                  {selectedProject.name}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-stone-250 bg-paper text-ink-muted hover:text-ink hover:border-stone-350 transition-colors shrink-0"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-7 space-y-4 overflow-y-auto flex-1">
              <div className="h-[200px] sm:h-[220px] rounded-lg overflow-hidden border border-stone-250 bg-stone-150">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {selectedProject.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="px-2.5 py-1 rounded-lg bg-paper border border-stone-250 text-xs font-medium text-ink-muted"
                  >
                    {kw}
                  </span>
                ))}
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-[0.08em] text-ink-subtle mb-3">
                  Architecture &amp; Key Work
                </h4>
                <ul className="space-y-2.5 text-sm text-ink-muted leading-relaxed">
                  {selectedProject.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3">
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-5 sm:px-7 py-4 border-t border-stone-250 bg-paper flex items-center justify-end gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded-lg bg-surface border border-stone-350 hover:border-ink text-sm font-semibold text-ink transition-colors"
              >
                Close
              </button>
              <a
                href={selectedProject.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-accent-solid hover:bg-accent-hover text-white text-sm font-semibold transition-colors no-underline"
              >
                <span>{selectedProject.linkLabel}</span>
                <ArrowUpRightIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
