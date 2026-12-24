import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Download, Copy, Check, ArrowUpRight, Send } from "lucide-react";
import { Github, Linkedin } from "./Icons";
import { PROFILE } from "../data/portfolioData";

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
    <section id="contact" className="py-20 sm:py-24 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55 }}
        className="studio-card rounded-3xl p-7 sm:p-10 lg:p-12 relative overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column — Direct Contact Channels */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500 block">
                06 / Contact
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-[-0.025em] leading-[1.1]">
                Let&apos;s build something meaningful.
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl">
                Open to data analytics, SQL/backend, and interactive development internships or collaborations.
              </p>
            </div>

            {/* Direct Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <div className="p-4 rounded-2xl bg-[#09090b] border border-white/[0.08] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-300 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Email
                    </span>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-xs sm:text-sm font-medium text-zinc-100 hover:text-white transition-colors truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 hover:text-white transition-colors shrink-0"
                  title={copied ? "Copied!" : "Copy email"}
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-[#09090b] border border-white/[0.08] flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-300 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Phone
                  </span>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                    className="text-xs sm:text-sm font-medium text-zinc-100 hover:text-white transition-colors"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
              <MapPin className="w-3.5 h-3.5 text-zinc-400" />
              <span>{PROFILE.location}</span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-studio inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.09] text-sm font-medium text-zinc-100"
              >
                <Linkedin className="w-4 h-4 text-zinc-300" />
                LinkedIn
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-studio inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.09] text-sm font-medium text-zinc-100"
              >
                <Github className="w-4 h-4 text-zinc-300" />
                GitHub
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download="Karna_Vignesh_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-studio inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-sm"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </div>
          </div>

          {/* Right Column — Mailto Composer */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleComposeMail}
              className="p-6 rounded-2xl bg-[#09090b] border border-white/[0.08] space-y-4"
            >
              <div>
                <h3 className="text-base font-semibold text-white">Quick Email Draft</h3>
                <p className="text-xs text-zinc-500 mt-1">
                  Opens directly in your email client addressed to {PROFILE.email}.
                </p>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 block"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={draft.subject}
                  onChange={(e) => setDraft((d) => ({ ...d, subject: e.target.value }))}
                  placeholder="Internship / Project Collaboration"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111114] border border-white/[0.09] focus:border-white/30 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-body"
                  className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 block"
                >
                  Message
                </label>
                <textarea
                  id="contact-body"
                  rows={4}
                  value={draft.body}
                  onChange={(e) => setDraft((d) => ({ ...d, body: e.target.value }))}
                  placeholder="Hi Karna, I'd love to connect about..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111114] border border-white/[0.09] focus:border-white/30 text-sm text-white placeholder:text-zinc-600 outline-none resize-none transition-colors"
                />
              </div>

              <button
                type="submit"
                className="btn-studio w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 text-sm font-semibold"
              >
                <Send className="w-4 h-4" />
                Open in Email Client
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
