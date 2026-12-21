"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Send,
  AlertCircle,
  CheckCircle2,
  Loader2,
  ExternalLink,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string; fallbackMailto?: string };

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [state, setState] = useState<SubmitState>({ status: "idle" });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState({ status: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          website: honeypot,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setState({
          status: "error",
          message:
            data.error ||
            "Unable to deliver your message right now. Please email me directly.",
          fallbackMailto: `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
            subject || "Portfolio Inquiry"
          )}&body=${encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\n${message}`
          )}`,
        });
        return;
      }

      setState({
        status: "success",
        message: data.message || "Thank you! Your message has been sent.",
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setState({
        status: "error",
        message:
          "Network error while submitting the form. Please reach out via email directly.",
        fallbackMailto: `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
          subject || "Portfolio Inquiry"
        )}`,
      });
    }
  };

  return (
    <section id="contact" className="relative py-20 md:py-28 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Have an Interesting Project or"
          highlight="Opportunity?"
          description="I'm always interested in exploring new opportunities, building innovative solutions, and collaborating on exciting AI and data-driven projects."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Info Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-7 space-y-5">
              <div>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white">
                  Let&apos;s Connect
                </h3>
                <p className="mt-1.5 text-sm text-[#8EB69B] leading-relaxed">
                  Reach out for AI/ML roles, data science internships, freelance projects, or technical collaborations.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#235347]/90 bg-[#0B2B26]/70 p-3.5 transition-all hover:border-[#8EB69B]/55 group"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#235347]/65 border border-[#8EB69B]/35 text-[#8EB69B]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-[#8EB69B]/70">
                      Email
                    </p>
                    <p className="text-sm font-medium text-slate-200 truncate group-hover:text-[#8EB69B] transition-colors">
                      {SITE_CONFIG.email}
                    </p>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#235347]/90 bg-[#0B2B26]/70 p-3.5 transition-all hover:border-[#8EB69B]/45 group"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#235347]/60 border border-[#8EB69B]/30 text-[#8EB69B]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-[#8EB69B]/70">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-slate-200 group-hover:text-[#8EB69B] transition-colors">
                      {SITE_CONFIG.phone}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-[#235347]/90 bg-[#0B2B26]/70 p-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#235347]/55 border border-[#8EB69B]/30 text-[#DAF1DE]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-[#8EB69B]/70">
                      Location
                    </p>
                    <p className="text-sm font-medium text-slate-200">
                      {SITE_CONFIG.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#235347] to-[#8EB69B] px-5 py-2.5 text-xs font-semibold text-white hover:opacity-95 transition-opacity"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Email Me
                </a>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#8EB69B]/35 bg-[#163832]/80 px-5 py-2.5 text-xs font-semibold text-slate-200 hover:border-[#8EB69B]/55 hover:text-[#8EB69B] transition-colors"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
                {SITE_CONFIG.githubUrl && (
                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#8EB69B]/35 bg-[#163832]/80 px-5 py-2.5 text-xs font-semibold text-slate-200 hover:border-[#8EB69B]/55 hover:text-[#DAF1DE] transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {/* Honeypot spam trap */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-[#235347]/90 bg-[#0B2B26]/80 px-4 py-2.5 text-sm text-white placeholder-[#8EB69B]/55 focus:border-[#DAF1DE]/60 focus:outline-none focus:ring-1 focus:ring-[#8EB69B]/35 transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#235347]/90 bg-[#0B2B26]/80 px-4 py-2.5 text-sm text-white placeholder-[#8EB69B]/55 focus:border-[#DAF1DE]/60 focus:outline-none focus:ring-1 focus:ring-[#8EB69B]/35 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-slate-300 mb-1.5"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  minLength={3}
                  maxLength={150}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Hiring inquiry, collaboration, or project idea"
                  className="w-full rounded-xl border border-[#235347]/90 bg-[#0B2B26]/80 px-4 py-2.5 text-sm text-white placeholder-[#8EB69B]/55 focus:border-[#DAF1DE]/60 focus:outline-none focus:ring-1 focus:ring-[#8EB69B]/35 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300 mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  minLength={10}
                  maxLength={2000}
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or question..."
                  className="w-full resize-y rounded-xl border border-[#235347]/90 bg-[#0B2B26]/80 px-4 py-2.5 text-sm text-white placeholder-[#8EB69B]/55 focus:border-[#DAF1DE]/60 focus:outline-none focus:ring-1 focus:ring-[#8EB69B]/35 transition-colors"
                />
              </div>

              {state.status === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-3.5 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-400" />
                  <span>{state.message}</span>
                </div>
              )}

              {state.status === "error" && (
                <div
                  role="alert"
                  className="space-y-2 rounded-xl border border-rose-400/35 bg-rose-500/10 p-3.5 text-sm text-rose-200"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-400" />
                    <span>{state.message}</span>
                  </div>
                  {state.fallbackMailto && (
                    <a
                      href={state.fallbackMailto}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8EB69B] hover:underline pl-6"
                    >
                      Open in your email client
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={state.status === "submitting"}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#235347] via-[#4E8A74] to-[#8EB69B] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#051F20]/70 transition-all hover:opacity-95 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                {state.status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
