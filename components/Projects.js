import { projects } from "@/data";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-y border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="mx-auto max-w-5xl px-6 py-24">
        <Reveal>
          <p className="section-label mb-3">Selected work</p>
          <h2 className="mb-10 text-3xl font-bold tracking-tight">Projects</h2>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 120} className="h-full">
              <article className="card-hover flex h-full flex-col rounded-lg border border-[var(--border)] bg-[var(--bg)] p-6">
                <p className="mb-3 text-xs font-semibold text-[var(--muted)]">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                  {p.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded bg-[var(--accent-soft)] px-2 py-1 text-xs font-medium text-[var(--accent)]"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex gap-5 border-t border-[var(--border)] pt-4 text-sm font-medium">
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nav-link text-[var(--fg)]"
                    >
                      Code
                    </a>
                  )}
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nav-link text-[var(--fg)]"
                    >
                      Live demo
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
