import { about } from '../data/siteData';
import SectionHeading from '../components/SectionHeading';

const aboutItems = [
  { label: 'Education', value: about.education },
  { label: 'Internship', value: about.internship },
  { label: 'Passion', value: about.passion },
  { label: 'Career objective', value: about.objective },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Who I am"
          title="About Me"
          subtitle="A thoughtful developer who balances user experiences with robust engineering."
          align="left"
        />

        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] items-start min-w-0">
          <div className="glass rounded-[2.5rem] border border-white/10 p-10 shadow-glow min-w-0">
            <p className="text-smoke text-base leading-relaxed break-words whitespace-normal">
              {about.intro}
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {aboutItems.map((item) => (
                <div key={item.label} className="rounded-3xl border border-white/10 bg-white/5 p-6 min-w-0">
                  <p className="text-xs uppercase tracking-[0.3em] text-smoke/70 mb-3">{item.label}</p>
                  <p className="text-mist text-sm leading-relaxed break-words whitespace-normal">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 transition-all duration-700 ease-out min-w-0">
            <div className="glass rounded-[2.5rem] border border-white/10 p-10 shadow-glow">
              <p className="text-xs uppercase tracking-[0.3em] text-violet-neon/80 mb-4">My approach</p>
              <ul className="space-y-4 text-smoke text-sm leading-relaxed">
                <li>• Build interfaces that feel intuitive and polished on every device.</li>
                <li>• Keep code maintainable with strong structure and reusable patterns.</li>
                <li>• Ship features quickly while keeping performance and accessibility in mind.</li>
              </ul>
            </div>

            <div className="grid gap-4">
              <div className="glass rounded-[2.5rem] border border-white/10 p-8">
                <p className="text-xs uppercase tracking-[0.3em] text-smoke/70 mb-3">Fast delivery</p>
                <p className="text-mist text-lg font-semibold">Modern UI systems built for speed and clarity.</p>
              </div>
              <div className="glass rounded-[2.5rem] border border-white/10 p-8">
                <p className="text-xs uppercase tracking-[0.3em] text-smoke/70 mb-3">Design-forward</p>
                <p className="text-mist text-lg font-semibold">A clean visual hierarchy with motion that feels intentional.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
