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
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#f8fafc]" aria-hidden="true">
      {/* Subtle architectural slate grid */}
      <div className="absolute inset-0 bg-grid-subtle mask-radial-fade opacity-90" />

      {/* Top soft cobalt aura */}
      <div className="animate-pulse-slow absolute -top-52 left-1/2 h-[540px] w-[1040px] -translate-x-1/2 rounded-full bg-gradient-to-b from-blue-500/[0.12] via-indigo-400/[0.08] to-transparent blur-[110px]" />

      {/* Secondary soft violet wash */}
      <div className="absolute top-[36%] -right-44 h-[440px] w-[440px] rounded-full bg-violet-400/[0.10] blur-[120px]" />

      {/* Soft sky accent on left */}
      <div className="absolute top-[66%] -left-44 h-[420px] w-[420px] rounded-full bg-sky-400/[0.10] blur-[120px]" />

      {/* Subtle desktop cursor glow */}
      <div
        className="fixed hidden h-[460px] w-[460px] rounded-full transition-opacity duration-500 md:block"
        style={{
          left: cursor.x - 230,
          top: cursor.y - 230,
          opacity: cursor.active ? 1 : 0,
          background:
            'radial-gradient(circle, rgba(37,99,235,0.06) 0%, rgba(124,58,237,0.025) 40%, transparent 70%)',
        }}
      />
    </div>
  );
}
