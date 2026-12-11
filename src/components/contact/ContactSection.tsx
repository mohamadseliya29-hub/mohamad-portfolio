import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, ArrowUpRight, Send, Download } from 'lucide-react';
import { personal } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons';

type FormState = {
  name: string;
  email: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

export function ContactSection() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'ready'>('idle');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // fallback
      const ta = document.createElement('textarea');
      ta.value = personal.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const validate = () => {
    const next: Errors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) next.email = 'Please enter your email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email address.';
    if (!form.message.trim()) next.message = 'Please write a message.';
    else if (form.message.trim().length < 10) next.message = 'A little more detail would help (at least 10 characters).';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus('idle');
    if (!validate()) return;
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(
      `Hi Mohamad,\n\n${form.message}\n\n— ${form.name}\n${form.email}`
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setStatus('ready');
  };

  const onChange = (field: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  return (
    <section id="contact" className="relative py-24 md:py-36 bg-[color-mix(in_srgb,var(--bg)_96%,#04050a)] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute bottom-[-10%] left-[10%] w-[40vw] h-[40vw] rounded-full bg-[#526BFF] opacity-[0.06] blur-[140px]" />
        <div className="absolute top-[10%] right-[5%] w-[20vw] h-[20vw] rounded-full bg-[#C7FF4D] opacity-[0.04] blur-[100px]" />
      </div>

      <div className="container-shell relative">
        <SectionHeading
          label="Contact"
          title="Have an idea? Let's build something."
          description="Whether it's a project, a collaboration, or just a hello — my inbox is open."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left: contact info */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="space-y-5">
              <div className="group rounded-2xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--panel)_55%,transparent)] p-5 md:p-6 hover:border-[var(--border-strong)] transition-colors duration-300">
                <p className="font-mono text-[10px] tracking-[0.25em] text-[var(--muted)] uppercase mb-3">Email</p>
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <a
                    href={`mailto:${personal.email}`}
                    className="font-display text-[16px] md:text-[18px] text-[var(--fg)] hover:text-[var(--accent)] transition-colors duration-300 break-all"
                  >
                    {personal.email}
                  </a>
                  <button
                    onClick={copyEmail}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-[var(--border)] text-[12px] font-mono text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-all duration-300 shrink-0"
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={14} className="text-[#C7FF4D]" /> : <Copy size={14} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--panel)_55%,transparent)] p-5 md:p-6 hover:border-[var(--accent)] transition-colors duration-300"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] text-[var(--accent)] border border-[color-mix(in_srgb,var(--accent)_25%,transparent)]">
                    <LinkedInIcon size={18} />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.25em] text-[var(--muted)] uppercase mb-1">LinkedIn</p>
                    <p className="text-[14px] text-[var(--fg)]">Connect with me</p>
                  </div>
                </div>
                <ArrowUpRight size={18} className="text-[var(--muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--panel)_55%,transparent)] p-5 md:p-6 hover:border-[var(--accent)] transition-colors duration-300"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] text-[var(--accent)] border border-[color-mix(in_srgb,var(--accent)_25%,transparent)]">
                    <GitHubIcon size={18} />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.25em] text-[var(--muted)] uppercase mb-1">GitHub</p>
                    <p className="text-[14px] text-[var(--fg)]">See my code</p>
                  </div>
                </div>
                <ArrowUpRight size={18} className="text-[var(--muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
              </a>

              <div className="pt-4">
                <a
                  href={personal.resumeUrl}
                  download="Mohamad-Seliya-Resume.pdf"
                  className="inline-flex items-center gap-3 text-[14px] font-medium text-[var(--fg)] hover:text-[var(--accent)] transition-colors duration-300 group"
                >
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border)] group-hover:border-[var(--accent)] transition-colors duration-300">
                    <Download size={16} />
                  </span>
                  <span>Download my resume</span>
                </a>
                <p className="mt-3 text-[12px] text-[var(--muted)] ml-[52px]">
                  Replace <span className="font-mono text-[11px]">public/resume.pdf</span> with your real resume.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <form
              onSubmit={onSubmit}
              className="rounded-2xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--panel)_45%,transparent)] p-6 md:p-8"
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block font-mono text-[10px] tracking-[0.2em] text-[var(--muted)] uppercase mb-2">
                    Your name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => onChange('name', e.target.value)}
                    className={`w-full px-4 py-3.5 rounded-lg border bg-[color-mix(in_srgb,var(--bg)_70%,transparent)] text-[14px] text-[var(--fg)] placeholder:text-[var(--muted)]/60 transition-colors duration-300 ${
                      errors.name ? 'border-[#ff6b6b]' : 'border-[var(--border)] hover:border-[var(--border-strong)]'
                    }`}
                    placeholder="Your name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && <p id="name-error" className="mt-2 text-[12px] text-[#ff8a8a]">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block font-mono text-[10px] tracking-[0.2em] text-[var(--muted)] uppercase mb-2">
                    Your email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => onChange('email', e.target.value)}
                    className={`w-full px-4 py-3.5 rounded-lg border bg-[color-mix(in_srgb,var(--bg)_70%,transparent)] text-[14px] text-[var(--fg)] placeholder:text-[var(--muted)]/60 transition-colors duration-300 ${
                      errors.email ? 'border-[#ff6b6b]' : 'border-[var(--border)] hover:border-[var(--border-strong)]'
                    }`}
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && <p id="email-error" className="mt-2 text-[12px] text-[#ff8a8a]">{errors.email}</p>}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="message" className="block font-mono text-[10px] tracking-[0.2em] text-[var(--muted)] uppercase mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={(e) => onChange('message', e.target.value)}
                  className={`w-full px-4 py-3.5 rounded-lg border bg-[color-mix(in_srgb,var(--bg)_70%,transparent)] text-[14px] text-[var(--fg)] placeholder:text-[var(--muted)]/60 transition-colors duration-300 resize-y min-h-[140px] ${
                    errors.message ? 'border-[#ff6b6b]' : 'border-[var(--border)] hover:border-[var(--border-strong)]'
                  }`}
                  placeholder="Tell me about your idea..."
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && <p id="message-error" className="mt-2 text-[12px] text-[#ff8a8a]">{errors.message}</p>}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="group inline-flex items-center gap-3 px-7 py-4 bg-[var(--accent)] text-white rounded-full font-display text-[14px] font-semibold tracking-[0.01em] hover:bg-[#6a80ff] transition-colors duration-300"
                >
                  <span>Send message</span>
                  <Send size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <p className="text-[12px] text-[var(--muted)]">
                  This opens your email app with the message pre-filled.
                </p>
              </div>

              {status === 'ready' && (
                <p className="mt-5 text-[13px] text-[#C7FF4D]">
                  Your email app should open with the message ready to send.
                </p>
              )}
            </form>
          </motion.div>
        </div>

        {/* Closing line */}
        <motion.div
          className="mt-20 md:mt-28 pt-10 border-t border-[var(--border)] flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-display text-[clamp(1.5rem,4vw,3.2rem)] leading-[1.1] tracking-[-0.03em] text-[var(--fg)] max-w-[800px]">
            Built with curiosity.
            <span className="text-[var(--muted)]"> Designed to be remembered.</span>
          </p>
          <p className="font-mono text-[10px] tracking-[0.25em] text-[var(--muted)] uppercase">
            Mumbai, India
          </p>
        </motion.div>
      </div>
    </section>
  );
}
