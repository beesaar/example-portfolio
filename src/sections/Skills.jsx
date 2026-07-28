import { skills } from '../data/siteData';
import SectionHeading from '../components/SectionHeading';

function SkillBar({ name, level }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1.5">
        <span className="text-mist">{name}</span>
        <span className="text-smoke">{level}%</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
        <div className="h-full w-full rounded-full bg-gradient-to-r from-violet via-violet-royal to-violet-neon" style={{ width: `${level}%` }} />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="My toolkit"
          title="Skills & Technologies"
          subtitle="These are the languages, frameworks, and tools I use to build fast interfaces and strong systems."
          align="left"
        />

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] min-w-0">
          <div className="glass rounded-[2.5rem] border border-white/10 p-10 shadow-glow transition-all duration-700 ease-out min-w-0">
            <p className="text-smoke text-base leading-relaxed break-words whitespace-normal">
              I keep development environments clean, predictable, and enjoyable. This lets me ship quality interfaces faster while staying flexible to new design changes.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-smoke/70 mb-2">Velocity</p>
                <p className="text-mist font-semibold">Fast prototyping and polished handoff.</p>
              </div>
              <div className="rounded-3xl bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-smoke/70 mb-2">Reliability</p>
                <p className="text-mist font-semibold">Reusable components and resilient API patterns.</p>
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            {skills.map((group) => (
              <div
                key={group.category}
                className="glass glass-border-glow rounded-[2rem] border border-white/10 p-8 hover:shadow-glow transition-shadow duration-300 min-w-0"
              >
                <h3 className="font-display text-xl font-semibold text-mist mb-6">
                  {group.category}
                </h3>
                <div className="space-y-5">
                  {group.items.map((item) => (
                    <SkillBar key={item.name} name={item.name} level={item.level} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
