"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  Plus,
  Trash2,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
  FileText,
} from "lucide-react";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import {
  EMPTY_RESUME_DATA,
  SAMPLE_RESUME_PLACEHOLDER,
  type ResumeData,
} from "@/lib/resume-schema";
import { downloadResumePdf } from "@/lib/resume-pdf";

const inputClass =
  "w-full rounded-xl border border-slate-800 bg-slate-950/75 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-1 focus:ring-cyan-400/40 transition-colors";

const labelClass = "block text-xs font-medium text-slate-300 mb-1.5";

export default function ResumeBuilderPage() {
  const [form, setForm] = useState<ResumeData>(EMPTY_RESUME_DATA);
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<
    | { type: "idle" }
    | { type: "submitting" }
    | { type: "success"; message: string }
    | { type: "error"; message: string }
  >({ type: "idle" });

  const updateField = <K extends keyof ResumeData>(key: K, value: ResumeData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const addExperience = () => {
    setForm((prev) => ({
      ...prev,
      experiences: [
        ...prev.experiences,
        { role: "", company: "", period: "", bullets: "" },
      ],
    }));
  };

  const removeExperience = (index: number) => {
    setForm((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((_, i) => i !== index),
    }));
  };

  const addProject = () => {
    setForm((prev) => ({
      ...prev,
      projects: [...prev.projects, { title: "", description: "" }],
    }));
  };

  const removeProject = (index: number) => {
    setForm((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index),
    }));
  };

  const fillSample = () => {
    setForm(SAMPLE_RESUME_PLACEHOLDER);
    setStatus({ type: "idle" });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!consent) {
      setStatus({
        type: "error",
        message: "Please check the consent box before generating your resume.",
      });
      return;
    }

    setStatus({ type: "submitting" });
    try {
      const res = await fetch("/api/resume-submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resume: form,
          consent,
          website: honeypot,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        // Still allow client validation errors (400) to stop, otherwise let PDF download proceed
        if (res.status === 400) {
          setStatus({
            type: "error",
            message: json.error || "Please check your entries and try again.",
          });
          return;
        }
        downloadResumePdf(form);
        setStatus({
          type: "error",
          message:
            "Your PDF downloaded, but the server could not save your submission right now.",
        });
        return;
      }

      downloadResumePdf(form);
      setStatus({
        type: "success",
        message:
          "Your PDF resume has been generated and downloaded! You can tweak any field and download again.",
      });
    } catch {
      downloadResumePdf(form);
      setStatus({
        type: "error",
        message:
          "Your PDF downloaded, but a network error prevented saving your submission to the server.",
      });
    }
  };

  const previewData: ResumeData = {
    fullName: form.fullName || SAMPLE_RESUME_PLACEHOLDER.fullName,
    title: form.title || SAMPLE_RESUME_PLACEHOLDER.title,
    email: form.email || SAMPLE_RESUME_PLACEHOLDER.email,
    phone: form.phone || SAMPLE_RESUME_PLACEHOLDER.phone,
    location: form.location || SAMPLE_RESUME_PLACEHOLDER.location,
    linkedin: form.linkedin,
    summary: form.summary || SAMPLE_RESUME_PLACEHOLDER.summary,
    experiences: form.experiences.some((e) => e.role || e.company || e.bullets)
      ? form.experiences
      : SAMPLE_RESUME_PLACEHOLDER.experiences,
    skillsProgramming:
      form.skillsProgramming || SAMPLE_RESUME_PLACEHOLDER.skillsProgramming,
    skillsMl: form.skillsMl || SAMPLE_RESUME_PLACEHOLDER.skillsMl,
    skillsEngineering:
      form.skillsEngineering || SAMPLE_RESUME_PLACEHOLDER.skillsEngineering,
    skillsSoft: form.skillsSoft || SAMPLE_RESUME_PLACEHOLDER.skillsSoft,
    projects: form.projects.some((p) => p.title || p.description)
      ? form.projects
      : SAMPLE_RESUME_PLACEHOLDER.projects,
    education:
      form.education.institution || form.education.degree || form.education.period
        ? form.education
        : SAMPLE_RESUME_PLACEHOLDER.education,
  };

  return (
    <div className="relative min-h-screen bg-[#050811] text-slate-100">
      <BackgroundEffects />

      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#050811]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-cyan-300 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={fillSample}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/70 px-3.5 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200 transition-colors cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              Fill Sample
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="max-w-2xl mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-widest text-cyan-300 mb-4">
            <FileText className="h-3.5 w-3.5" />
            Free ATS-Friendly Template
          </div>
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Build Your <span className="text-gradient-animated">Resume</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-400 leading-relaxed">
            Enter your details below to generate and download a clean, ATS-friendly PDF using the exact same layout as Rashiq Ashfaq&apos;s resume.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          {/* Form Column */}
          <form
            onSubmit={handleSubmit}
            className="xl:col-span-6 space-y-6"
            noValidate
          >
            {/* Honeypot */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="rb-website">Website</label>
              <input
                id="rb-website"
                type="text"
                tabIndex={-1}
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            {/* Personal Details */}
            <section className="glass-card rounded-2xl p-5 sm:p-6 space-y-4">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-white">
                1. Personal Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="rb-name" className={labelClass}>
                    Full Name *
                  </label>
                  <input
                    id="rb-name"
                    required
                    value={form.fullName}
                    onChange={(e) => updateField("fullName", e.target.value)}
                    placeholder="Your full name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="rb-title" className={labelClass}>
                    Professional Title *
                  </label>
                  <input
                    id="rb-title"
                    required
                    value={form.title}
                    onChange={(e) => updateField("title", e.target.value)}
                    placeholder="e.g. Data Scientist | AI/ML Engineer"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="rb-email" className={labelClass}>
                    Email *
                  </label>
                  <input
                    id="rb-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="rb-phone" className={labelClass}>
                    Phone
                  </label>
                  <input
                    id="rb-phone"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="+91 98765 43210"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="rb-location" className={labelClass}>
                    Location
                  </label>
                  <input
                    id="rb-location"
                    value={form.location}
                    onChange={(e) => updateField("location", e.target.value)}
                    placeholder="City, Country"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="rb-linkedin" className={labelClass}>
                    LinkedIn URL (optional)
                  </label>
                  <input
                    id="rb-linkedin"
                    value={form.linkedin}
                    onChange={(e) => updateField("linkedin", e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="rb-summary" className={labelClass}>
                  About Me / Summary
                </label>
                <textarea
                  id="rb-summary"
                  rows={3}
                  value={form.summary}
                  onChange={(e) => updateField("summary", e.target.value)}
                  placeholder="Brief 2–4 line summary of your experience, core skills, and focus areas..."
                  className={inputClass}
                />
              </div>
            </section>

            {/* Work Experience */}
            <section className="glass-card rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-white">
                  2. Work Experience
                </h2>
                <button
                  type="button"
                  onClick={addExperience}
                  className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-cyan-200 hover:bg-cyan-500/20 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Role
                </button>
              </div>
              <div className="space-y-4">
                {form.experiences.map((exp, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-800 bg-slate-950/50 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-[family-name:var(--font-jetbrains-mono)] text-slate-400">
                        Role #{idx + 1}
                      </span>
                      {form.experiences.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeExperience(idx)}
                          className="text-xs text-rose-400 hover:text-rose-300 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Remove
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        placeholder="Role title"
                        value={exp.role}
                        onChange={(e) => {
                          const next = [...form.experiences];
                          next[idx] = { ...exp, role: e.target.value };
                          updateField("experiences", next);
                        }}
                        className={inputClass}
                      />
                      <input
                        placeholder="Company"
                        value={exp.company}
                        onChange={(e) => {
                          const next = [...form.experiences];
                          next[idx] = { ...exp, company: e.target.value };
                          updateField("experiences", next);
                        }}
                        className={inputClass}
                      />
                      <input
                        placeholder="e.g. Jan 2025 – Present"
                        value={exp.period}
                        onChange={(e) => {
                          const next = [...form.experiences];
                          next[idx] = { ...exp, period: e.target.value };
                          updateField("experiences", next);
                        }}
                        className={inputClass}
                      />
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Responsibilities (one bullet per line)..."
                      value={exp.bullets}
                      onChange={(e) => {
                        const next = [...form.experiences];
                        next[idx] = { ...exp, bullets: e.target.value };
                        updateField("experiences", next);
                      }}
                      className={inputClass}
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Skills */}
            <section className="glass-card rounded-2xl p-5 sm:p-6 space-y-4">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-white">
                3. Skills
              </h2>
              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className={labelClass}>Programming &amp; Data</label>
                  <input
                    value={form.skillsProgramming}
                    onChange={(e) => updateField("skillsProgramming", e.target.value)}
                    placeholder="Python, Pandas, NumPy, SQL, MongoDB, Power BI, Excel"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Machine Learning / Core Domain</label>
                  <input
                    value={form.skillsMl}
                    onChange={(e) => updateField("skillsMl", e.target.value)}
                    placeholder="Machine Learning, Scikit-learn, Regression, Classification, NLP"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Development &amp; Engineering</label>
                  <input
                    value={form.skillsEngineering}
                    onChange={(e) => updateField("skillsEngineering", e.target.value)}
                    placeholder="FastAPI, Docker, Git, GitHub, Jupyter, VS Code"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Soft Skills</label>
                  <input
                    value={form.skillsSoft}
                    onChange={(e) => updateField("skillsSoft", e.target.value)}
                    placeholder="Problem Solving, Communication, Team Collaboration"
                    className={inputClass}
                  />
                </div>
              </div>
            </section>

            {/* Projects */}
            <section className="glass-card rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-white">
                  4. Projects
                </h2>
                <button
                  type="button"
                  onClick={addProject}
                  className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-cyan-200 hover:bg-cyan-500/20 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Project
                </button>
              </div>
              <div className="space-y-3">
                {form.projects.map((proj, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-800 bg-slate-950/50 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-[family-name:var(--font-jetbrains-mono)] text-slate-400">
                        Project #{idx + 1}
                      </span>
                      {form.projects.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeProject(idx)}
                          className="text-xs text-rose-400 hover:text-rose-300 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Remove
                        </button>
                      )}
                    </div>
                    <input
                      placeholder="Project title"
                      value={proj.title}
                      onChange={(e) => {
                        const next = [...form.projects];
                        next[idx] = { ...proj, title: e.target.value };
                        updateField("projects", next);
                      }}
                      className={inputClass}
                    />
                    <textarea
                      rows={2}
                      placeholder="Short description of what you built and the tools used..."
                      value={proj.description}
                      onChange={(e) => {
                        const next = [...form.projects];
                        next[idx] = { ...proj, description: e.target.value };
                        updateField("projects", next);
                      }}
                      className={inputClass}
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="glass-card rounded-2xl p-5 sm:p-6 space-y-4">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-white">
                5. Education
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  placeholder="University / College"
                  value={form.education.institution}
                  onChange={(e) =>
                    updateField("education", {
                      ...form.education,
                      institution: e.target.value,
                    })
                  }
                  className={inputClass}
                />
                <input
                  placeholder="Degree (e.g. B.Tech in CS)"
                  value={form.education.degree}
                  onChange={(e) =>
                    updateField("education", {
                      ...form.education,
                      degree: e.target.value,
                    })
                  }
                  className={inputClass}
                />
                <input
                  placeholder="e.g. 2021 – 2026"
                  value={form.education.period}
                  onChange={(e) =>
                    updateField("education", {
                      ...form.education,
                      period: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>
            </section>

            {/* Consent & Submit */}
            <section className="glass-card rounded-2xl p-5 sm:p-6 space-y-4">
              <label className="flex items-start gap-3 cursor-pointer text-xs sm:text-sm text-slate-300 leading-relaxed">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-600 bg-slate-900 text-cyan-500 focus:ring-cyan-400"
                />
                <span>
                  I understand that the resume details I enter here will be saved and shared with{" "}
                  <strong className="text-white">Rashiq Ashfaq</strong> (portfolio owner) when I generate and download my PDF.
                </span>
              </label>

              {status.type === "success" && (
                <div className="flex items-start gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-3.5 text-sm text-emerald-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-400" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === "error" && (
                <div className="flex items-start gap-2 rounded-xl border border-rose-400/35 bg-rose-500/10 p-3.5 text-sm text-rose-200">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-400" />
                  <span>{status.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status.type === "submitting"}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/35 transition-all hover:opacity-95 disabled:opacity-60 cursor-pointer"
              >
                {status.type === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Generating PDF...
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    Generate &amp; Download Resume PDF
                  </>
                )}
              </button>
            </section>
          </form>

          {/* Live Preview Column */}
          <div className="xl:col-span-6 xl:sticky xl:top-24">
            <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
              <span className="font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider">
                Live Template Preview
              </span>
              {!form.fullName && (
                <span className="text-amber-300/90">
                  Showing sample placeholder until you type
                </span>
              )}
            </div>

            {/* White A4 Resume Sheet */}
            <div className="rounded-2xl bg-white text-slate-900 p-7 sm:p-9 shadow-2xl shadow-black/50 border border-slate-200/80 space-y-5 font-sans">
              {/* Header */}
              <div className="text-center space-y-1">
                <h2 className="text-2xl sm:text-[26px] font-extrabold tracking-wide uppercase text-slate-900">
                  {previewData.fullName}
                </h2>
                <p className="text-sm font-bold text-slate-700">
                  {previewData.title}
                </p>
                <p className="text-[11px] text-slate-600 flex flex-wrap justify-center gap-x-3 gap-y-0.5 pt-0.5">
                  {previewData.phone && <span>{previewData.phone}</span>}
                  {previewData.email && <span>{previewData.email}</span>}
                  {previewData.location && <span>{previewData.location}</span>}
                </p>
                {previewData.linkedin && (
                  <p className="text-[10.5px] text-blue-700 truncate">
                    {previewData.linkedin}
                  </p>
                )}
              </div>

              {/* About */}
              <div>
                <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-700 pb-1 mb-2">
                  About Me
                </h3>
                <p className="text-[11.5px] leading-relaxed text-slate-700">
                  {previewData.summary}
                </p>
              </div>

              {/* Experience */}
              <div>
                <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-700 pb-1 mb-2">
                  Work Experience
                </h3>
                <div className="space-y-3">
                  {previewData.experiences.map((exp, i) => {
                    const bullets = exp.bullets
                      .split("\n")
                      .map((b) => b.replace(/^[-•*]\s*/, "").trim())
                      .filter(Boolean);
                    return (
                      <div key={i}>
                        <p className="text-xs font-bold text-slate-900">
                          {exp.role || "Role"}
                        </p>
                        <p className="text-[11px] font-semibold text-slate-700">
                          {[exp.company, exp.period].filter(Boolean).join(" | ")}
                        </p>
                        {bullets.length > 0 && (
                          <ul className="mt-1 list-disc list-inside space-y-0.5 text-[11px] text-slate-700 leading-snug">
                            {bullets.map((b, bi) => (
                              <li key={bi}>{b}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Skills */}
              <div>
                <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-700 pb-1 mb-2">
                  Skills
                </h3>
                <div className="space-y-1 text-[11px] text-slate-700 leading-snug">
                  {previewData.skillsProgramming && (
                    <p>
                      <strong className="text-slate-900">Programming &amp; Data:</strong>{" "}
                      {previewData.skillsProgramming}
                    </p>
                  )}
                  {previewData.skillsMl && (
                    <p>
                      <strong className="text-slate-900">Machine Learning / Core:</strong>{" "}
                      {previewData.skillsMl}
                    </p>
                  )}
                  {previewData.skillsEngineering && (
                    <p>
                      <strong className="text-slate-900">Development &amp; Engineering:</strong>{" "}
                      {previewData.skillsEngineering}
                    </p>
                  )}
                  {previewData.skillsSoft && (
                    <p>
                      <strong className="text-slate-900">Soft Skills:</strong>{" "}
                      {previewData.skillsSoft}
                    </p>
                  )}
                </div>
              </div>

              {/* Projects */}
              <div>
                <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-700 pb-1 mb-2">
                  Projects
                </h3>
                <div className="space-y-2">
                  {previewData.projects.map((p, i) => (
                    <div key={i}>
                      <p className="text-[11.5px] font-bold text-slate-900">
                        • {p.title || "Project"}
                      </p>
                      {p.description && (
                        <p className="text-[11px] text-slate-700 pl-3 leading-snug">
                          {p.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div>
                <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-700 pb-1 mb-2">
                  Education
                </h3>
                <p className="text-[11px] text-slate-600">
                  {[previewData.education.institution, previewData.education.period]
                    .filter(Boolean)
                    .join(" | ")}
                </p>
                <p className="text-xs font-bold text-slate-900">
                  {previewData.education.degree}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
