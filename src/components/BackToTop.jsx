import { useEffect, useState } from 'react';
import { HiArrowUp } from 'react-icons/hi';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 h-12 w-12 rounded-full glass glass-border-glow flex items-center justify-center text-violet-neon shadow-glow-sm transition-transform duration-200 hover:scale-105 active:scale-95"
    >
      <HiArrowUp className="text-lg" />
    </button>
  );
}
