import { profile, skills } from "@/data";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <p className="section-label mb-3">About</p>
        <h2 className="mb-10 text-3xl font-bold tracking-tight">
          Building reliable software, end to end
        </h2>
      </Reveal>
      <div className="grid gap-12 md:grid-cols-5">
        <Reveal delay={100} className="md:col-span-3">
          <div className="space-y-4 leading-relaxed text-[var(--muted)]">
            {profile.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={200} className="md:col-span-2">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--fg)]">
            Skills
          </h3>
          <ul className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <li
                key={s}
                className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--fg)]"
              >
                {s}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
