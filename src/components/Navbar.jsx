import { useEffect, useState } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';
import { navLinks, profile } from '../data/siteData';

const sectionIds = navLinks.map((l) => l.href.replace('#', ''));

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={`h-full flex flex-col justify-between ${scrolled ? 'opacity-100' : 'opacity-95'}`}>
      <div>
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="font-display text-2xl font-bold tracking-wide text-mist block mb-8"
        >
          <span className="text-violet-neon">&lt;</span>
          {profile.name.split(' ')[0]}
          <span className="text-violet-neon">/&gt;</span>
        </a>

        <nav className="space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="block px-4 py-3 rounded-lg text-sm text-smoke hover:bg-white/3 hover:text-mist transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="text-smoke text-xs">Designed with purpose — unique layout</div>
    </div>
  );
}
