import { useEffect, useState } from 'react';

/**
 * Signature element: a vertical "energy conduit" fixed to the left edge of
 * the viewport on large screens. It fills with a glowing purple gradient as
 * the visitor scrolls, acting as a quiet progress indicator that reinforces
 * the futuristic-technology feel without any borrowed iconography.
 */
export default function EnergyConduit() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const total = document.body.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0);
    };

    update();
    window.addEventListener('scroll', update);
    window.addEventListener('resize', update);

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const fillHeight = `${progress * 100}%`;
  const dotTop = `${progress * 100}%`;

  return (
    <div
      className="hidden lg:block fixed left-6 top-0 h-screen w-px z-40 pointer-events-none"
      aria-hidden="true"
    >
      <div className="relative h-full w-full">
        <div className="absolute inset-0 bg-smoke/10" />
        <div
          style={{ height: fillHeight }}
          className="absolute bottom-0 left-0 right-0 bg-conduit-gradient shadow-glow-sm origin-bottom"
        />
        <div
          style={{ top: dotTop }}
          className="absolute left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-violet-neon shadow-glow"
        />
      </div>
    </div>
  );
}
