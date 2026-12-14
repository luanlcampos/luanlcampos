import { PROFILE } from "../data/portfolioData";

const FOOTER_LINKS = [
  { href: "#top", label: "Top" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
];

export default function Footer() {
  return (
    <footer className="border-t border-stone-250 bg-paper">
      <div className="max-w-[1160px] mx-auto px-6 md:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-xs text-ink-subtle">
          © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
        </p>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-5">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-ink-muted hover:text-ink transition-colors no-underline"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
