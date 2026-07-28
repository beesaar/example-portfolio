import { FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi';
import { profile } from '../data/siteData';

export default function Footer() {
  const socials = [
    { icon: FiGithub, href: profile.social.github, label: 'GitHub' },
    { icon: FiLinkedin, href: profile.social.linkedin, label: 'LinkedIn' },
    { icon: FiInstagram, href: profile.social.instagram, label: 'Instagram' },
  ];

  return (
    <footer className="relative border-t border-white/5 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-smoke">
          &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <div className="flex gap-4">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="text-smoke hover:text-violet-neon transition-colors text-lg"
            >
              <s.icon />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
