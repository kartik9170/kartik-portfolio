import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  MessageCircle,
  Send,
  Check,
  Copy,
  ArrowUpRight,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { PERSONAL } from '../data/portfolioData';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sent'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback: silent no-op if clipboard API unavailable
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Project Inquiry from ${name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${PERSONAL.email}?subject=${mailSubject}&body=${mailBody}`;
    setStatus('sent');
  };

  const whatsappPrefill = encodeURIComponent(
    name.trim()
      ? `Hi Kartik, I'm ${name.trim()}. ${message.trim() || "I'd like to discuss a project."}`
      : "Hi Kartik, I saw your portfolio and would like to connect about a project."
  );

  return (
    <section id="contact" className="relative py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Have an Idea? Let's Build Something Great."
          description="Whether you are a business owner, startup founder, recruiter, or someone with an interesting idea, I'd love to connect and explore opportunities."
          align="center"
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Contact info column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            {/* Direct details card */}
            <div className="glass-panel rounded-3xl p-6 sm:p-7">
              <div className="mb-5">
                <div className="font-display text-xl font-bold text-slate-900">
                  {PERSONAL.name}
                </div>
                <div className="mt-1 text-sm text-slate-600">
                  Full-Stack Developer &amp; Product Builder
                </div>
              </div>

              <div className="space-y-3">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5">
                  <a
                    href={PERSONAL.emailHref}
                    className="flex min-w-0 items-center gap-3 text-slate-800 transition-colors hover:text-blue-700"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-700">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Email
                      </div>
                      <div className="truncate text-sm font-semibold">
                        {PERSONAL.email}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 shadow-sm transition-colors hover:bg-slate-100 hover:text-slate-900"
                    aria-label="Copy email address"
                    title={copiedEmail ? 'Copied!' : 'Copy email'}
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <a
                  href={PERSONAL.phoneHref}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-slate-800 transition-colors hover:border-blue-200 hover:bg-blue-50/40 hover:text-blue-700"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-700">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Phone
                    </div>
                    <div className="text-sm font-semibold">{PERSONAL.phone}</div>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-slate-800">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-200 bg-violet-50 text-violet-700">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Location
                    </div>
                    <div className="text-sm font-semibold">{PERSONAL.location}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick action buttons: WhatsApp & GitHub */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <a
                href={`https://wa.me/918975208988?text=${whatsappPrefill}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-emerald-800 shadow-sm transition-all hover:border-emerald-300 hover:bg-emerald-100"
              >
                <span className="flex items-center gap-2.5 text-sm font-semibold">
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  WhatsApp
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={PERSONAL.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 text-slate-900 shadow-sm transition-all hover:border-slate-300 hover:bg-slate-50"
              >
                <span className="flex items-center gap-2.5 text-sm font-semibold">
                  <Github className="h-4 w-4" />
                  GitHub
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Contact form column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              <div className="mb-6">
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Send a Message
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Submitting opens your email client pre-filled with your message to{' '}
                  <span className="font-semibold text-slate-900">{PERSONAL.email}</span>.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (status === 'sent') setStatus('idle');
                    }}
                    placeholder="John Doe"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'sent') setStatus('idle');
                    }}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (status === 'sent') setStatus('idle');
                  }}
                  placeholder="Web application, business website, or opportunity"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Project Details / Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (status === 'sent') setStatus('idle');
                  }}
                  placeholder="Tell me about what you're building, your timeline, or how we can work together..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              {status === 'sent' && (
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800 sm:text-sm">
                  <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>
                    Email draft prepared! You can also reach out directly on WhatsApp or copy{' '}
                    <strong>{PERSONAL.email}</strong>.
                  </span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 sm:flex-none"
                >
                  <Send className="h-4 w-4" />
                  Send via Email
                </button>
                <a
                  href={`https://wa.me/918975208988?text=${whatsappPrefill}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3.5 text-sm font-semibold text-emerald-800 transition-all hover:border-emerald-300 hover:bg-emerald-100 sm:flex-none"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  Chat on WhatsApp
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
