import { profile } from "@/data";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <div className="rounded-xl bg-[var(--dark)] p-10 text-white sm:p-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            Contact
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight">
            Let&apos;s work together
          </h2>
          <p className="mb-8 max-w-xl text-slate-300">
            I&apos;m open to new opportunities and interesting projects. The quickest
            way to reach me is by email.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-[var(--dark)] transition hover:-translate-y-0.5 hover:bg-slate-100"
            >
              {profile.email}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-slate-600 px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-white"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-slate-600 px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-white"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
