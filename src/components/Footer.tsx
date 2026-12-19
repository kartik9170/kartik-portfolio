import { ArrowUp, Github, Mail, MessageCircle } from 'lucide-react';
import { NAV_LINKS, PERSONAL } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-200 bg-white/85 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 font-display text-sm font-bold text-white shadow-sm">
                {PERSONAL.monogram}
              </span>
              <div>
                <div className="font-display text-base font-bold text-slate-900">
                  {PERSONAL.name}
                </div>
                <div className="text-xs font-medium text-slate-500">
                  Full-Stack Developer &amp; Product Builder
                </div>
              </div>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              Building scalable web applications, automation systems, and business-focused
              digital products from {PERSONAL.location}.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Navigation
            </div>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-medium text-slate-600 transition-colors hover:text-blue-700"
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
                  className="font-medium text-slate-600 transition-colors hover:text-blue-700"
                >
                  Resume
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3">
            <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Connect
            </div>
            <div className="flex items-center gap-2.5">
              <a
                href={PERSONAL.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL.emailHref}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-all hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={PERSONAL.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-all hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-4 text-xs text-slate-500">
              <a href={PERSONAL.emailHref} className="font-medium hover:text-blue-700">
                {PERSONAL.email}
              </a>
              <div className="mt-1">{PERSONAL.phone}</div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row">
          <p className="text-xs text-slate-500">
            &copy; {year} {PERSONAL.name}. All rights reserved.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
