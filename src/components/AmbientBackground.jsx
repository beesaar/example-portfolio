import { useMemo } from 'react';

/**
 * Fixed, full-viewport ambient backdrop: soft grid, glowing blobs, and a
 * handful of slow-drifting particles. Pure CSS animation (no per-frame JS)
 * so it stays cheap even with many sections mounted.
 */
export default function AmbientBackground() {
  const particles = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 20,
        duration: 16 + Math.random() * 14,
        opacity: Math.random() * 0.4 + 0.15,
      })),
    []
  );

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-obsidian" aria-hidden="true">
      <div className="absolute inset-0 bg-grid opacity-60" />

      {/* Glowing blobs */}
      <div className="absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full bg-violet/20 blur-[120px] animate-float" />
      <div className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-violet-neon/15 blur-[120px] animate-float-delay" />
      <div className="absolute bottom-0 left-1/4 h-[26rem] w-[26rem] rounded-full bg-violet-royal/15 blur-[110px] animate-float" />

      {/* Radial vignette to keep edges dark */}
      <div className="absolute inset-0 bg-radial-fade opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/0 via-obsidian/40 to-obsidian" />

      {/* Drifting particles */}
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute bottom-0 rounded-full bg-violet-neon animate-drift"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
