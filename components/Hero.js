import { profile } from "@/data";

export default function Hero() {
  return (
    <section id="top" className="border-b border-[var(--border)]">
      <div className="mx-auto flex max-w-5xl flex-col-reverse items-center gap-12 px-6 pb-24 pt-16 sm:pt-24 md:flex-row md:justify-between">
        <div className="max-w-xl">
          <p
            className="fade-up section-label mb-5"
            style={{ animationDelay: "0.05s" }}
          >
            {profile.title}
          </p>
          <h1
            className="fade-up text-4xl font-bold tracking-tight sm:text-5xl"
            style={{ animationDelay: "0.15s" }}
          >
            {profile.name}
          </h1>
          <p
            className="fade-up mt-6 text-lg leading-relaxed text-[var(--muted)]"
            style={{ animationDelay: "0.3s" }}
          >
            {profile.tagline}
          </p>
          <div
            className="fade-up mt-10 flex flex-wrap gap-3"
            style={{ animationDelay: "0.45s" }}
          >
            <a
              href="#projects"
              className="btn-primary rounded-md px-6 py-3 text-sm font-medium"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="btn-secondary rounded-md px-6 py-3 text-sm font-medium"
            >
              Contact me
            </a>
          </div>
        </div>

        <div className="fade-up" style={{ animationDelay: "0.25s" }}>
          <img
            src={profile.photo}
            alt={profile.name}
            className="photo h-52 w-52 object-cover sm:h-64 sm:w-64"
          />
        </div>
      </div>
    </section>
  );
}
