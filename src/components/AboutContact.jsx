import { ABOUT_PARAGRAPHS, PROFILE } from "../data/portfolioData";
import { ArrowUpRightIcon, GitHubIcon, LinkedInIcon } from "./Icons";

export default function AboutContact() {
  return (
    <>
      <section
        id="about"
        className="border-t border-stone-250 max-w-[1160px] mx-auto px-6 md:px-10 py-14 md:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
              About
            </h2>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-ink-subtle mt-2">
              {PROFILE.location}
            </p>
          </div>

          <div className="lg:col-span-8 space-y-4 text-base text-ink-muted leading-[1.7]">
            {ABOUT_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="border-t border-stone-250 max-w-[1160px] mx-auto px-6 md:px-10 py-14 md:py-20"
      >
        <div className="bg-surface border border-stone-250 rounded-xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent font-medium">
              Get in touch
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight mt-2">
              Let&apos;s build something reliable.
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-2 max-w-[52ch]">
              Based in {PROFILE.location}. Connect with me on LinkedIn or
              explore my repositories on GitHub.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="Connect on LinkedIn"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-accent-solid hover:bg-accent-hover text-white text-sm font-semibold transition-colors no-underline"
            >
              <LinkedInIcon className="w-4 h-4" />
              <span>Connect on LinkedIn</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-paper hover:bg-stone-150 border border-stone-350 text-sm font-semibold text-ink transition-colors no-underline"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>GitHub</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5 text-ink-muted" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
