import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Home } from 'lucide-react';
import { BackgroundEffects } from '../components/BackgroundEffects';
import { PERSONAL } from '../data/portfolioData';

export function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#05060a] px-4 text-center text-zinc-100">
      <BackgroundEffects />

      <motion.div
        initial={{ opacity: 1, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="glass-panel relative z-10 w-full max-w-lg rounded-3xl p-8 sm:p-12"
      >
        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-gradient-to-br from-blue-500/20 to-violet-500/20 font-display text-base font-bold text-white">
          {PERSONAL.monogram}
        </div>

        <div className="font-display text-7xl font-bold tracking-tighter text-gradient-accent sm:text-8xl">
          404
        </div>
        <h1 className="mt-4 font-display text-2xl font-bold text-white">
          Page Not Found
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
          The page you're looking for doesn't exist or has been moved. Let's get you
          back to the portfolio.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/[0.08] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </button>
        </div>
      </motion.div>
    </div>
  );
}

