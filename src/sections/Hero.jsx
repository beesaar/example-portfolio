import { HiOutlineDownload, HiOutlineArrowRight } from 'react-icons/hi';
import { profile } from '../data/siteData';
import Button from '../components/Button';

export default function Hero() {
  // Replaced custom typing hook with a concise, creative static focus line

  return (
    <section id="home" className="relative min-h-[calc(100vh-5rem)] py-24 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-16 top-24 h-72 w-72 rounded-full bg-violet-neon/15 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-violet/10 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-obsidian/90 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 grid gap-12 lg:grid-cols-[1.25fr_0.85fr] items-center min-w-0">
        <div className="space-y-8 min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full bg-violet-neon/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-violet-neon font-semibold shadow-glow-sm">
            Refreshed layout
          </span>

          <div className="space-y-6">
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold leading-tight text-mist">
              I design and build modern web experiences for ambitious brands.
            </h1>
            <p className="max-w-2xl text-smoke text-base sm:text-lg leading-relaxed">
              {profile.tagline}
            </p>
            <div className="inline-flex flex-wrap gap-4">
              <Button href="#projects" icon={HiOutlineArrowRight}>
                View Work
              </Button>
              <Button href={profile.resumeUrl} variant="outline" icon={HiOutlineDownload}>
                Download Resume
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 min-w-0">
            <div className="glass rounded-3xl border border-white/10 p-5 min-w-0">
              <p className="text-xs uppercase tracking-[0.3em] text-smoke/70">Primary role</p>
              <p className="mt-3 text-mist font-semibold break-words whitespace-normal">{profile.roles[0]}</p>
            </div>
            <div className="glass rounded-3xl border border-white/10 p-5 min-w-0">
              <p className="text-xs uppercase tracking-[0.3em] text-smoke/70">Location</p>
              <p className="mt-3 text-mist font-semibold break-words whitespace-normal">{profile.location}</p>
            </div>
            <div className="glass rounded-3xl border border-white/10 p-5 min-w-0">
              <p className="text-xs uppercase tracking-[0.3em] text-smoke/70">Email</p>
              <p className="mt-3 text-mist font-semibold break-words whitespace-normal break-all">{profile.email}</p>
            </div>
          </div>
        </div>

        <div className="relative transition-all duration-700 ease-out min-w-0">
          <div className="glass glass-border-glow rounded-[2.5rem] border border-white/10 p-8 shadow-glow overflow-hidden min-w-0">
            <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-violet-neon/15 blur-3xl" />
            <div className="relative rounded-[2rem] bg-charcoal2 p-8">
              <div className="aspect-square rounded-[2rem] bg-gradient-to-br from-violet to-violet-royal flex items-center justify-center text-5xl text-mist font-display">
                {profile.name
                  .split(' ')
                  .map((part) => part[0])
                  .join('')}
              </div>

              <div className="mt-8 space-y-5">
                <div className="flex items-center justify-between gap-4 rounded-3xl bg-white/5 p-5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-smoke/70">Active skill</p>
                    <p className="text-mist font-semibold">React + Tailwind</p>
                  </div>
                  <span className="rounded-full bg-violet-neon/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-violet-neon">
                    Expert
                  </span>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-smoke/70 mb-3">Currently shipping</p>
                  <p className="text-smoke leading-relaxed">
                    A fast portfolio with motion, responsive layout, and clear content hierarchy.
                  </p>
                </div>
                <div className="rounded-3xl bg-gradient-to-r from-violet to-violet-neon p-6 text-white">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/80 mb-3">Current focus</p>
                  <p className="text-xl font-display font-semibold">Crafting fast, human-centered interfaces that tell a story.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
