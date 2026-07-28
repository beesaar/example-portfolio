import { HiOutlineExternalLink } from 'react-icons/hi';
import { FiGithub } from 'react-icons/fi';
import { projects } from '../data/siteData';
import SectionHeading from '../components/SectionHeading';

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Featured work"
          title="Projects"
          subtitle="Clean, intentional product experiences built with React, modern tooling, and animation."
          align="left"
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] items-start min-w-0">
          <div className="glass rounded-[2.5rem] border border-white/10 p-10 shadow-glow transition-all duration-700 ease-out min-w-0">
            <p className="text-smoke leading-relaxed break-words whitespace-normal">
              These are the projects that show how I bring polished interfaces together with solid architecture.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-smoke/70 mb-2">Focus</p>
                <p className="text-mist font-semibold">Front-end performance and animations.</p>
              </div>
              <div className="rounded-3xl bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-smoke/70 mb-2">Impact</p>
                <p className="text-mist font-semibold">Apps designed for meaningful user journeys.</p>
              </div>
            </div>
          </div>

<div className="grid gap-6 min-w-0">
            {projects.map((project) => (
              <article
                key={project.title}
                className="glass glass-border-glow rounded-[2rem] border border-white/10 overflow-hidden hover:shadow-glow transition-shadow duration-300 min-w-0"
              >
                <div className="relative bg-charcoal2 p-6 min-w-0">
                  <div className="absolute inset-0 bg-gradient-to-br from-violet/20 via-transparent to-transparent opacity-80" />
                  <div className="relative z-10">
                    <h3 className="font-display text-2xl font-semibold text-mist mb-2 break-words whitespace-normal">
                      {project.title}
                    </h3>
                    <p className="text-smoke text-sm leading-relaxed break-words whitespace-normal">{project.description}</p>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] uppercase tracking-[0.24em] text-violet-neon/90 bg-violet-neon/5 rounded-full px-3 py-1"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-smoke hover:text-mist transition-colors"
                    >
                      <FiGithub className="inline-block mr-2" /> Code
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="text-smoke hover:text-violet-neon transition-colors"
                    >
                      <HiOutlineExternalLink className="inline-block mr-2" /> Live Demo
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
