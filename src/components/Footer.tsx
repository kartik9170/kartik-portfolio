import { ArrowUp, Github, Mail, MessageCircle } from 'lucide-react';
import { NAV_LINKS, PERSONAL } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#040508]/90">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-blue-500/20 to-violet-500/20 font-display text-sm font-bold text-white">
                {PERSONAL.monogram}
              </span>
              <div>
                <div className="font-display text-base font-bold text-white">
                  {PERSONAL.name}
                </div>
                <div className="text-xs text-zinc-400">
                  Full-Stack Developer &amp; Product Builder
                </div>
              </div>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              Building scalable web applications, automation systems, and business-focused
              digital products from {PERSONAL.location}.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
              Navigation
            </div>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-zinc-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={PERSONAL.resumePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 transition-colors hover:text-white"
                >
                  Resume
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3">
            <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
              Connect
            </div>
            <div className="flex items-center gap-2.5">
              <a
                href={PERSONAL.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL.emailHref}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 transition-all hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-emerald-300"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-4 text-xs text-zinc-500">
              <a href={PERSONAL.emailHref} className="hover:text-zinc-300">
                {PERSONAL.email}
              </a>
              <div className="mt-1">{PERSONAL.phone}</div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row">
          <p className="text-xs text-zinc-500">
            &copy; {year} {PERSONAL.name}. All rights reserved.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

