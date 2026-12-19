import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Download, Copy, Check, ArrowUpRight, Send } from "lucide-react";
import { Github, Linkedin } from "./Icons";
import { PROFILE } from "../data/portfolioData";
import Magnetic from "./Magnetic";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [draft, setDraft] = useState({ subject: "", body: "" });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleComposeMail = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(draft.subject || "Portfolio Inquiry");
    const body = encodeURIComponent(draft.body || "Hi Karna,");
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 sm:py-28 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65 }}
        className="glass-card rounded-[2rem] p-7 sm:p-10 lg:p-12 relative overflow-hidden"
      >
        {/* Subtle ambient corner glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column — Direct Contact Channels */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-400 block">
                07 / Contact
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.08]">
                LET&apos;S BUILD SOMETHING <span className="text-gradient-accent">MEANINGFUL.</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                I&apos;m always interested in connecting with people, exploring new ideas and working on meaningful technology projects.
              </p>
            </div>

            {/* Direct Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/25 flex items-center justify-center text-cyan-300 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Email
                    </span>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-xs sm:text-sm font-medium text-white hover:text-cyan-300 transition-colors truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg bg-white/[0.05] hover:bg-cyan-400/15 text-slate-300 hover:text-cyan-200 transition-colors shrink-0"
                  title={copied ? "Copied!" : "Copy email"}
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-400/10 border border-violet-400/25 flex items-center justify-center text-violet-300 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Phone
                  </span>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                    className="text-xs sm:text-sm font-medium text-white hover:text-violet-300 transition-colors"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              <span>{PROFILE.location}</span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <Magnetic strength={0.26} maxOffset={9}>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-fluid inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-sm font-medium text-white hover:border-[#00e5ff]/55 hover:bg-cyan-400/10 hover:shadow-[0_0_20px_rgba(0,229,255,0.2)] transition-all"
                >
                  <Linkedin className="w-4 h-4 text-cyan-300" />
                  LinkedIn
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                </a>
              </Magnetic>

              <Magnetic strength={0.26} maxOffset={9}>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-fluid inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-sm font-medium text-white hover:border-violet-400/55 hover:bg-violet-400/10 hover:shadow-[0_0_20px_rgba(139,92,246,0.22)] transition-all"
                >
                  <Github className="w-4 h-4 text-violet-300" />
                  GitHub
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                </a>
              </Magnetic>

              <Magnetic strength={0.26} maxOffset={9}>
                <a
                  href={PROFILE.resumeUrl}
                  download="Karna_Vignesh_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-fluid inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#00e5ff] to-blue-500 text-slate-950 font-semibold text-sm hover:shadow-[0_0_26px_rgba(0,229,255,0.42)] hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Right Column — Honest Mailto Composer (No Fake Submission) */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleComposeMail}
              className="p-6 rounded-2xl bg-slate-950/65 border border-white/[0.08] space-y-4"
            >
              <div>
                <h3 className="text-base font-bold text-white">Quick Email Draft</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Opens directly in your default email client addressed to {PROFILE.email}.
                </p>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="font-mono text-[11px] uppercase tracking-wider text-slate-400 block"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={draft.subject}
                  onChange={(e) => setDraft((d) => ({ ...d, subject: e.target.value }))}
                  placeholder="Internship / Project Collaboration"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-cyan-400/60 text-sm text-white placeholder:text-slate-500 outline-none transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-body"
                  className="font-mono text-[11px] uppercase tracking-wider text-slate-400 block"
                >
                  Message
                </label>
                <textarea
                  id="contact-body"
                  rows={4}
                  value={draft.body}
                  onChange={(e) => setDraft((d) => ({ ...d, body: e.target.value }))}
                  placeholder="Hi Karna, I'd love to connect about..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-cyan-400/60 text-sm text-white placeholder:text-slate-500 outline-none resize-none transition-colors"
                />
              </div>

              <Magnetic strength={0.14} maxOffset={6} className="w-full">
                <button
                  type="submit"
                  className="btn-fluid w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-white/[0.08] hover:bg-[#00e5ff] hover:text-slate-950 border border-white/12 hover:border-[#00e5ff] hover:shadow-[0_0_24px_rgba(0,229,255,0.35)] text-sm font-semibold text-white transition-all"
                >
                  <Send className="w-4 h-4" />
                  Open in Email Client
                </button>
              </Magnetic>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
