import React, { useState, useEffect } from "react";
import CloudScene from "./CloudScene";
import portfolio from "./data";

export default function App() {
  const [activeStage, setActiveStage] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % portfolio.pipeline.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* 3D Background Canvas */}
      <div className="pointer-events-none fixed inset-0 z-0 opacity-75">
        <CloudScene />
      </div>

      {/* Subtle Radial Vignette */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.12),transparent_55%)]" />

      {/* Sticky Glassmorphic Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="flex items-center gap-3 font-semibold tracking-tight">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20">
              {portfolio.initials}
            </span>
            <span className="text-base sm:text-lg">{portfolio.name}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-white/10 px-3 py-1.5 text-sm text-slate-300 md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>

          <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
            <a href="#about" className="transition hover:text-cyan-300">About</a>
            <a href="#skills" className="transition hover:text-cyan-300">Skills</a>
            <a href="#projects" className="transition hover:text-cyan-300">Projects</a>
            <a href="#contact" className="transition hover:text-cyan-300">Contact</a>
            <a
              href={portfolio.links.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-cyan-400 px-4 py-2 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              GitHub
            </a>
          </nav>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-slate-950/95 px-5 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm text-slate-300">
              <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
              <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
              <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
              <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
              <a
                href={portfolio.links.github}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-block rounded-lg bg-cyan-400 px-4 py-2 text-center font-semibold text-slate-950"
              >
                GitHub
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="relative z-10 mx-auto max-w-6xl px-5">
        {/* Hero Section */}
        <section className="py-20 sm:py-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 text-xs font-medium text-cyan-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
            {portfolio.role}
          </div>

          <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Building dependable{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
              cloud infrastructure
            </span>{" "}
            &amp; automated pipelines.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {portfolio.intro}
          </p>

          {/* Interactive CI/CD Pipeline Pill Bar */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {portfolio.pipeline.map((stage, idx) => (
              <button
                key={stage}
                type="button"
                onClick={() => setActiveStage(idx)}
                className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold tracking-wide transition ${
                  activeStage === idx
                    ? "border-cyan-400 bg-cyan-400/20 text-cyan-200 shadow-sm shadow-cyan-500/20"
                    : "border-white/10 bg-white/5 text-slate-400 hover:border-white/20"
                }`}
              >
                {idx + 1}. {stage}
              </button>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-xl bg-gradient-to-r from-cyan-400 to-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
            >
              Explore Projects
            </a>
            <a
              href={portfolio.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:border-cyan-400/50 hover:bg-white/10"
            >
              LinkedIn Profile
            </a>
          </div>
        </section>

        {/* About, Education & Experience Bento */}
        <section id="about" className="py-16">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">Background</p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">About &amp; Credentials</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-md md:col-span-2">
              <h3 className="text-lg font-semibold text-white">Cloud &amp; DevOps Focus</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {portfolio.about.description}
              </p>
              <div className="mt-6 grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400">Education</p>
                  <p className="mt-1 font-medium text-white">{portfolio.about.degree}</p>
                  <p className="text-xs text-slate-400">
                    {portfolio.about.institution} • {portfolio.about.years} • CGPA {portfolio.about.cgpa}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400">{portfolio.experience.title}</p>
                  <p className="mt-1 text-xs text-cyan-300">{portfolio.experience.dates}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {portfolio.experience.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-md">
              <h3 className="text-lg font-semibold text-white">Certifications</h3>
              <ul className="mt-4 space-y-3">
                {portfolio.certifications.map((cert) => (
                  <li
                    key={cert}
                    className="flex items-start gap-2.5 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-3 text-sm text-cyan-100"
                  >
                    <span className="mt-0.5 text-cyan-400">✓</span>
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Skills Matrix */}
        <section id="skills" className="py-16">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">Tech Stack</p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Skills &amp; Tooling</h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {portfolio.skills.map((group) => (
              <div
                key={group.name}
                className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-md transition hover:-translate-y-1 hover:border-cyan-400/40"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-white">{group.name}</h3>
                  <span className="font-mono text-xs font-bold text-cyan-400">{group.mark}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-16">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">Hands-On Work</p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Featured Projects</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {portfolio.projects.map((project) => (
              <article
                key={project.number}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-md transition hover:-translate-y-1 hover:border-cyan-400/50"
              >
                <div>
                  <div className="flex items-center justify-between text-cyan-400">
                    <span className="font-mono text-xs font-bold">PROJECT {project.number}</span>
                    <span className="text-lg transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      {project.icon}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-white">{project.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md bg-cyan-400/10 px-2.5 py-1 text-xs font-medium text-cyan-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Contact & Footer */}
        <section id="contact" className="py-16">
          <div className="rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-slate-900/90 to-slate-950/90 p-8 text-center backdrop-blur-md sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">Get In Touch</p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Open to Cloud &amp; DevOps Opportunities
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300">
              Looking for an entry-level DevOps or Cloud Engineer who loves automating workflows and building reliable systems? Let&apos;s connect.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <a
                href={portfolio.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Connect on LinkedIn
              </a>
              <a
                href={portfolio.links.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/50"
              >
                View GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {portfolio.name}. Built with React, Three.js &amp; Tailwind CSS.
      </footer>
    </div>
  );
}
