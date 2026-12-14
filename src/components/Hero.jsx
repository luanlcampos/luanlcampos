import { HERO_METRICS, PROFILE } from "../data/portfolioData";
import { ArrowUpRightIcon } from "./Icons";

export default function Hero() {
  return (
    <section
      id="top"
      className="max-w-[1160px] mx-auto px-6 md:px-10 pt-10 pb-12 lg:pt-12 lg:pb-14"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-ink-muted mb-4">
            {PROFILE.location} · {PROFILE.title}
          </p>

          <h1 className="text-[2.35rem] sm:text-[2.85rem] lg:text-[3.25rem] font-extrabold text-ink leading-[1.08] tracking-[-0.03em] mb-5">
            Building end-to-end systems across web, mobile, and AI.
          </h1>

          <p className="text-base sm:text-[17px] text-ink-muted leading-[1.6] max-w-[54ch] mb-7">
            Software Engineer at {PROFILE.currentRole.company}. 4+ years shipping
            production web, mobile, .NET BFF, AWS cloud, and AI-enabled
            systems—from Generative UI and MCP integrations to offline-first
            architecture.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#experience"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-accent-solid hover:bg-accent-hover text-white text-sm font-semibold transition-colors no-underline"
            >
              View Experience
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-surface border border-stone-350 hover:border-ink text-ink text-sm font-semibold transition-colors no-underline"
            >
              Explore Projects
            </a>
            <div className="flex items-center gap-5 sm:ml-2 pt-1 sm:pt-0">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-ink hover:text-accent transition-colors no-underline"
              >
                <span>GitHub</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-ink hover:text-accent transition-colors no-underline"
              >
                <span>LinkedIn</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0">
            {HERO_METRICS.map((metric, idx) => (
              <div
                key={metric.value}
                className={
                  idx > 0
                    ? "sm:border-l sm:border-stone-250 sm:pl-6"
                    : "sm:pr-6"
                }
              >
                <div className="text-[26px] font-bold text-accent tracking-tight tabular-nums leading-tight">
                  {metric.value}
                </div>
                <p className="text-xs text-ink-muted leading-snug mt-1">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-surface border border-stone-250 rounded-xl p-4 shadow-[0_1px_3px_rgba(23,22,20,0.04)] max-w-[420px] lg:max-w-none mx-auto">
            <div className="overflow-hidden rounded-lg bg-stone-150 aspect-[4/3.6]">
              <img
                src={PROFILE.portrait}
                alt={PROFILE.name}
                className="w-full h-full object-cover object-[center_18%]"
              />
            </div>
            <div className="pt-4 pb-1 px-1">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-accent font-medium">
                <span
                  className="w-2 h-2 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <span>Current Role</span>
              </div>
              <div className="text-[15px] font-semibold text-ink mt-1">
                {PROFILE.currentRole.company} — {PROFILE.currentRole.role}
              </div>
              <div className="font-mono text-xs text-ink-subtle mt-0.5">
                {PROFILE.currentRole.period}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
