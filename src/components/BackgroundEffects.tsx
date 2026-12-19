import { useEffect, useState } from 'react';

export function BackgroundEffects() {
  const [cursor, setCursor] = useState({ x: -500, y: -500, active: false });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const handleMove = (e: MouseEvent) => {
      setCursor({ x: e.clientX, y: e.clientY, active: true });
    };
    const handleLeave = () => {
      setCursor((prev) => ({ ...prev, active: false }));
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-subtle mask-radial-fade opacity-70" />

      {/* Top electric blue aura */}
      <div className="animate-pulse-slow absolute -top-48 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full bg-gradient-to-b from-blue-600/20 via-indigo-600/10 to-transparent blur-[120px]" />

      {/* Secondary violet glow */}
      <div className="absolute top-[38%] -right-40 h-[420px] w-[420px] rounded-full bg-violet-600/10 blur-[120px]" />

      {/* Subtle cyan ambient accent */}
      <div className="absolute top-[68%] -left-40 h-[380px] w-[380px] rounded-full bg-cyan-500/8 blur-[120px]" />

      {/* Interactive desktop cursor spotlight */}
      <div
        className="hidden md:block fixed h-[480px] w-[480px] rounded-full transition-opacity duration-500"
        style={{
          left: cursor.x - 240,
          top: cursor.y - 240,
          opacity: cursor.active ? 1 : 0,
          background:
            'radial-gradient(circle, rgba(59,130,246,0.08) 0%, rgba(139,92,246,0.03) 38%, transparent 70%)',
        }}
      />
    </div>
  );
}

