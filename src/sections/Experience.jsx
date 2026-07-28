import { experience } from '../data/siteData';
import SectionHeading from '../components/SectionHeading';

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Professional journey"
          title="Experience"
          subtitle="A concise timeline of the projects and roles that shaped my craft."
          align="left"
        />

        <div className="grid gap-10 lg:grid-cols-[0.95fr_1fr] items-start">
          <div className="glass rounded-[2.5rem] border border-white/10 p-10 shadow-glow transition-all duration-700 ease-out">
            <p className="text-smoke leading-relaxed">
              I focus on roles that let me move quickly from concept to production, while keeping interfaces polished and maintainable.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-smoke/70 mb-2">Perspective</p>
                <p className="text-mist font-semibold">Balanced front-end and full-stack delivery.</p>
              </div>
              <div className="rounded-3xl bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-smoke/70 mb-2">Growth</p>
                <p className="text-mist font-semibold">Working in teams that ship meaningful products.</p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {experience.map((item) => (
              <div
                key={item.title}
                className="glass rounded-[2rem] border border-white/10 p-8 shadow-glow transition-all duration-700 ease-out"
              >
                <div className="flex flex-wrap items-center gap-4 text-sm text-smoke mb-3">
                  <span className="rounded-full bg-violet-neon/10 px-3 py-1 uppercase tracking-[0.24em] text-violet-neon text-[11px]">
                    {item.type}
                  </span>
                  <span>{item.period}</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-mist mb-2">
                  {item.title}
                </h3>
                <p className="text-xs uppercase tracking-[0.24em] text-smoke/70 mb-3">{item.org}</p>
                <p className="text-smoke text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
