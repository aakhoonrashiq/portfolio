"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";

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
        body: JSON.stringify({ name, email, subject, message, website: honeypot }),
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
        message: data.message || "Thank you — your message has been sent.",
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setState({
        status: "error",
        message:
          "Network error while submitting. Please reach out via email directly.",
        fallbackMailto: `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
          subject || "Portfolio Inquiry"
        )}`,
      });
    }
  };

  return (
    <section
      id="contact"
      className="px-5 sm:px-8 lg:px-12 py-20 md:py-28 scroll-mt-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Headline & Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 space-y-8"
        >
          <div>
            <p className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.24em] text-[#777777] mb-5 flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#C83E37]" />
              06 — Contact
            </p>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold uppercase tracking-[-0.03em] leading-[0.98] text-[#F2F0EC]">
              Let&apos;s Build
              <br />
              Something
              <br />
              <span className="text-[#A5A5A5]">Meaningful</span>
              <span className="text-[#C83E37]">.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A5A5A5]">
            Open to Data Science, AI/ML Engineering, and software development opportunities, technical collaborations, and ambitious product ideas.
          </p>

          <div className="border-t border-[#F2F0EC]/12 divide-y divide-[#F2F0EC]/10 max-w-md">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="group flex items-center justify-between py-4 text-sm text-[#F2F0EC] hover:text-[#C83E37] transition-colors"
            >
              <span className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] text-[#777777]">
                Email
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                {SITE_CONFIG.email}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>

            <a
              href={SITE_CONFIG.phoneHref}
              className="group flex items-center justify-between py-4 text-sm text-[#F2F0EC] hover:text-[#C83E37] transition-colors"
            >
              <span className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] text-[#777777]">
                Phone
              </span>
              <span className="font-medium">{SITE_CONFIG.phone}</span>
            </a>

            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between py-4 text-sm text-[#F2F0EC] hover:text-[#C83E37] transition-colors"
            >
              <span className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] text-[#777777]">
                LinkedIn
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                Connect
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>

            {SITE_CONFIG.githubUrl && (
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-4 text-sm text-[#F2F0EC] hover:text-[#C83E37] transition-colors"
              >
                <span className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] text-[#777777]">
                  GitHub
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  @aakhoonrashiq
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            )}
          </div>
        </motion.div>

        {/* Right Minimal Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-6 surface-panel p-6 sm:p-8"
        >
          <p className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.22em] text-[#777777] mb-6">
            Direct Inquiry
          </p>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] text-[#777777] mb-2"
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
                  className="w-full border-b border-[#F2F0EC]/20 bg-transparent py-2.5 text-sm text-[#F2F0EC] placeholder-[#555555] focus:border-[#C83E37] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] text-[#777777] mb-2"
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
                  className="w-full border-b border-[#F2F0EC]/20 bg-transparent py-2.5 text-sm text-[#F2F0EC] placeholder-[#555555] focus:border-[#C83E37] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] text-[#777777] mb-2"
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
                placeholder="Role, project, or collaboration"
                className="w-full border-b border-[#F2F0EC]/20 bg-transparent py-2.5 text-sm text-[#F2F0EC] placeholder-[#555555] focus:border-[#C83E37] focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] text-[#777777] mb-2"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                required
                minLength={10}
                maxLength={2000}
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a brief note..."
                className="w-full resize-y border-b border-[#F2F0EC]/20 bg-transparent py-2.5 text-sm text-[#F2F0EC] placeholder-[#555555] focus:border-[#C83E37] focus:outline-none transition-colors"
              />
            </div>

            {state.status === "success" && (
              <div
                role="status"
                className="flex items-start gap-2.5 border-l-2 border-[#F2F0EC] pl-3.5 py-1 text-xs text-[#F2F0EC]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{state.message}</span>
              </div>
            )}

            {state.status === "error" && (
              <div
                role="alert"
                className="space-y-2 border-l-2 border-[#C83E37] pl-3.5 py-1 text-xs text-[#F2F0EC]"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#C83E37]" />
                  <span>{state.message}</span>
                </div>
                {state.fallbackMailto && (
                  <a
                    href={state.fallbackMailto}
                    className="inline-flex items-center gap-1 text-[#C83E37] hover:underline pl-6"
                  >
                    Open in email client <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={state.status === "submitting"}
              className="inline-flex items-center gap-2.5 bg-[#F2F0EC] px-6 py-3 text-xs font-[family-name:var(--font-jetbrains-mono)] font-semibold uppercase tracking-[0.2em] text-[#0B0B0B] transition-colors hover:bg-[#C83E37] hover:text-[#F2F0EC] disabled:opacity-50 cursor-pointer"
            >
              {state.status === "submitting" ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Sending
                </>
              ) : (
                <>
                  <Send className="h-3.5 w-3.5" />
                  Send Message
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
