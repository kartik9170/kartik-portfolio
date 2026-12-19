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
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            {/* Direct details card */}
            <div className="glass-panel rounded-3xl p-6 sm:p-7">
              <div className="mb-5">
                <div className="font-display text-xl font-bold text-white">
                  {PERSONAL.name}
                </div>
                <div className="mt-1 text-sm text-zinc-400">
                  Full-Stack Developer &amp; Product Builder
                </div>
              </div>

              <div className="space-y-3">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5">
                  <a
                    href={PERSONAL.emailHref}
                    className="flex min-w-0 items-center gap-3 text-zinc-200 transition-colors hover:text-white"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] uppercase tracking-wider text-zinc-500">
                        Email
                      </div>
                      <div className="truncate text-sm font-medium">
                        {PERSONAL.email}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors hover:bg-white/[0.09] hover:text-white"
                    aria-label="Copy email address"
                    title={copiedEmail ? 'Copied!' : 'Copy email'}
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <a
                  href={PERSONAL.phoneHref}
                  className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5 text-zinc-200 transition-colors hover:border-white/18 hover:bg-white/[0.05] hover:text-white"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-300">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-zinc-500">
                      Phone
                    </div>
                    <div className="text-sm font-medium">{PERSONAL.phone}</div>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5 text-zinc-200">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-300">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-zinc-500">
                      Location
                    </div>
                    <div className="text-sm font-medium">{PERSONAL.location}</div>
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
                className="group flex items-center justify-between rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-5 py-4 text-emerald-200 transition-all hover:border-emerald-400/45 hover:bg-emerald-500/18"
              >
                <span className="flex items-center gap-2.5 text-sm font-semibold">
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  WhatsApp
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={PERSONAL.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.04] px-5 py-4 text-zinc-100 transition-all hover:border-white/25 hover:bg-white/[0.08]"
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
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              <div className="mb-6">
                <h3 className="font-display text-xl font-bold text-white">
                  Send a Message
                </h3>
                <p className="mt-1 text-sm text-zinc-400">
                  Submitting opens your email client pre-filled with your message to{' '}
                  <span className="text-zinc-200">{PERSONAL.email}</span>.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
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
                    className="w-full rounded-xl border border-white/10 bg-black/35 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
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
                    className="w-full rounded-xl border border-white/10 bg-black/35 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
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
                  className="w-full rounded-xl border border-white/10 bg-black/35 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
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
                  className="w-full resize-none rounded-xl border border-white/10 bg-black/35 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              {status === 'sent' && (
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200 sm:text-sm">
                  <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    Email draft prepared! You can also reach out directly on WhatsApp or copy{' '}
                    <strong>{PERSONAL.email}</strong>.
                  </span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-zinc-950 transition-all hover:bg-zinc-200 sm:flex-none"
                >
                  <Send className="h-4 w-4" />
                  Send via Email
                </button>
                <a
                  href={`https://wa.me/918975208988?text=${whatsappPrefill}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-5 py-3.5 text-sm font-semibold text-emerald-200 transition-all hover:border-emerald-400/45 hover:bg-emerald-500/15 sm:flex-none"
                >
                  <MessageCircle className="h-4 w-4" />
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

