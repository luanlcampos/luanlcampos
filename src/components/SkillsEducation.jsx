import { EDUCATION, SKILL_GROUPS, SPOKEN_LANGUAGES } from "../data/portfolioData";

export default function SkillsEducation() {
  return (
    <section
      id="skills"
      className="border-t border-stone-250 max-w-[1160px] mx-auto px-6 md:px-10 py-14 md:py-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Technical Skills
          </h2>
          <p className="text-sm sm:text-base text-ink-muted mt-2 mb-8 max-w-[54ch]">
            Core technologies used across frontend architecture, mobile
            offline-first apps, AI-assisted engineering, backend APIs, and
            cloud infrastructure.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.title}
                className="bg-surface border border-stone-250 rounded-xl p-5"
              >
                <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-ink-subtle mb-3.5">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-lg bg-paper border border-stone-250 text-xs font-medium text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Education
          </h2>
          <p className="text-sm sm:text-base text-ink-muted mt-2 mb-8">
            Academic foundation and spoken languages.
          </p>

          <div className="space-y-4">
            <div className="bg-surface border border-stone-250 rounded-xl p-6">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent font-medium">
                {EDUCATION.period}
              </p>
              <h3 className="text-lg font-bold text-ink tracking-tight mt-2">
                {EDUCATION.institution}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed mt-1.5">
                {EDUCATION.degree}
              </p>

              <div className="mt-5 pt-4 border-t border-stone-250 flex items-center justify-between text-xs">
                <span className="text-ink-subtle">{EDUCATION.location}</span>
                <span className="font-mono font-medium text-accent bg-accent-tint px-2.5 py-1 rounded-lg tabular-nums">
                  GPA {EDUCATION.gpa}
                </span>
              </div>
            </div>

            <div className="bg-surface border border-stone-250 rounded-xl p-5">
              <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-ink-subtle mb-3">
                Languages
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {SPOKEN_LANGUAGES.map((lang) => (
                  <span
                    key={lang}
                    className="px-2.5 py-1 rounded-lg bg-paper border border-stone-250 text-xs font-medium text-ink"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
