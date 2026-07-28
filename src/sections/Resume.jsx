import { HiOutlineDownload, HiOutlineDocumentText } from 'react-icons/hi';
import { profile } from '../data/siteData';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';

export default function Resume() {
  return (
    <section id="resume" className="relative py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Resume"
          title="Take a copy"
          subtitle="Download a polished resume that summarizes my experience, skills, and education."
          align="left"
        />

        <div className="glass rounded-[2.5rem] border border-white/10 p-10 md:p-14 shadow-glow transition-all duration-700 ease-out min-w-0">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_0.65fr] items-center min-w-0">
            <div className="min-w-0">
              <HiOutlineDocumentText className="text-5xl text-violet-neon mb-6" />
              <h3 className="font-display text-3xl font-semibold text-mist mb-4 break-words whitespace-normal">
                {profile.name} — Resume
              </h3>
              <p className="text-smoke text-base leading-relaxed mb-8 break-words whitespace-normal">
                A one-page summary of my experience, skills, and education, crafted to highlight meaningful impact.
              </p>
              <ul className="space-y-4 text-smoke text-sm leading-relaxed">
                <li>• Experience delivering production-ready web apps for real users.</li>
                <li>• Strong focus on design systems, performance, and clarity.</li>
                <li>• Always keeping the resume concise and easy to scan.</li>
              </ul>
            </div>
            <div className="rounded-[2rem] bg-charcoal2 p-8 shadow-glow-sm">
              <p className="text-xs uppercase tracking-[0.3em] text-smoke/70 mb-3">Ready to share</p>
              <Button href={profile.resumeUrl} icon={HiOutlineDownload}>
                Download Resume
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
