import { useState } from "react";
import { EXPERIENCE_FILTERS, EXPERIENCES } from "../data/portfolioData";

export default function Experience() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredExperiences =
    activeFilter === "all"
      ? EXPERIENCES
      : EXPERIENCES.filter((exp) => exp.categories.includes(activeFilter));

  return (
    <section
      id="experience"
      className="border-t border-stone-250 max-w-[1160px] mx-auto px-6 md:px-10 py-14 md:py-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Work Experience
          </h2>
          <p className="text-sm sm:text-base text-ink-muted mt-2 max-w-[58ch]">
            Production systems delivered across fintech micro-frontends,
            offline-first mobile apps, ERP integrations, and public-sector web
            platforms.
          </p>
        </div>

        <div
          className="inline-flex flex-wrap sm:flex-nowrap gap-1.5 bg-stone-150 p-1 rounded-lg border border-stone-250 self-start shrink-0"
          role="group"
          aria-label="Filter experience by focus"
        >
          {EXPERIENCE_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  isSelected
                    ? "bg-surface text-ink shadow-sm border border-stone-250"
                    : "text-ink-muted hover:text-ink border border-transparent"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-6">
        {filteredExperiences.map((exp, index) => (
          <article
            key={exp.id}
            className="bg-surface border border-stone-250 rounded-xl p-6 md:p-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
              <div className="lg:col-span-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h3 className="text-lg font-bold text-ink tracking-tight">
                      {exp.company}
                    </h3>
                    {index === 0 && activeFilter === "all" && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-lg bg-accent-tint text-accent font-mono text-[11px] font-medium">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-accent mt-1">
                    {exp.role}
                  </p>
                  <p className="font-mono text-xs text-ink-subtle mt-2">
                    {exp.period} · {exp.location}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-5">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-paper border border-stone-250 text-xs font-medium text-ink-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-8 lg:border-l lg:border-stone-250 lg:pl-8">
                <ul className="space-y-3 text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
