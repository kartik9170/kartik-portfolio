import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PERSONAL } from '../data/portfolioData';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setProgress(100);
      setVisible(false);
      onComplete();
      return;
    }

    let current = 0;
    const stepMs = 24;
    const increment = 4;

    const timer = window.setInterval(() => {
      current = Math.min(100, current + increment);
      setProgress(current);
      if (current >= 100) {
        window.clearInterval(timer);
        window.setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 160);
      }
    }, stepMs);

    return () => {
      window.clearInterval(timer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex min-h-screen w-full flex-col items-center justify-center bg-[#f8fafc]"
          aria-label="Loading portfolio"
        >
          <div className="relative flex flex-col items-center gap-6">
            {/* Soft blue-indigo halo */}
            <div className="pointer-events-none absolute -inset-16 rounded-full bg-blue-500/10 blur-3xl" />

            {/* Animated monogram mark */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/[0.06]"
            >
              <svg
                className="absolute inset-0 h-full w-full -rotate-90"
                viewBox="0 0 80 80"
                fill="none"
              >
                <rect
                  x="2"
                  y="2"
                  width="76"
                  height="76"
                  rx="15"
                  stroke="url(#preloaderGrad)"
                  strokeWidth="2"
                  strokeDasharray="300"
                  strokeDashoffset={300 - (progress / 100) * 300}
                />
                <defs>
                  <linearGradient id="preloaderGrad" x1="0" y1="0" x2="80" y2="80">
                    <stop offset="0%" stopColor="#2563eb" />
                    <stop offset="50%" stopColor="#4f46e5" />
                    <stop offset="100%" stopColor="#7c3aed" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="font-display text-2xl font-bold tracking-tight text-slate-900">
                {PERSONAL.monogram}
              </span>
            </motion.div>

            {/* Name & progress */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.32 }}
              className="flex flex-col items-center gap-3"
            >
              <div className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-slate-700">
                {PERSONAL.name}
              </div>
              <div className="h-[3px] w-44 overflow-hidden rounded-full bg-slate-200">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="font-mono text-[11px] font-medium tabular-nums text-slate-500">
                {progress}%
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
