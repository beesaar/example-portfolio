import { HiOutlineBadgeCheck } from 'react-icons/hi';
import { certifications } from '../data/siteData';
import SectionHeading from '../components/SectionHeading';

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Continuous learning"
          title="Certifications"
          subtitle="Evidence of the skills and knowledge I bring to every project."
          align="left"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 min-w-0">
          {certifications.map((cert) => (
            <div
              key={cert.name}
              className="glass rounded-[2rem] border border-white/10 p-6 hover:shadow-glow transition-shadow duration-300 min-w-0"
            >
              <div className="inline-flex items-center justify-center h-12 w-12 rounded-3xl bg-violet-neon/10 text-violet-neon mb-5">
                <HiOutlineBadgeCheck className="text-xl" />
              </div>
              <h3 className="font-display text-lg font-semibold text-mist mb-1">
                {cert.name}
              </h3>
              <p className="text-smoke text-sm mb-2">{cert.issuer}</p>
              <span className="text-xs uppercase tracking-[0.24em] text-smoke/70">{cert.year}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
