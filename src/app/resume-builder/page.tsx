"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Download,
  FileJson,
  FileText,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import {
  DEFAULT_RESUME,
  exportResumeToDocx,
  exportResumeToPdf,
  safeFileStem,
  type ResumeTemplate,
  type StructuredResume,
} from "@/lib/resume-export";

const STORAGE_KEY = "portfolio_resume_builder_v2";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s\-()]{6,22}$/;

const inputCls =
  "w-full border border-white/15 bg-[#121214] px-3 py-2 text-sm text-[#f4f4f2] placeholder-white/35 focus:border-[#e8553a] focus:outline-none";
const labelCls =
  "block text-[11px] uppercase tracking-[0.12em] text-white/60 mb-1";

export default function ResumeBuilderPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [resume, setResume] = useState<StructuredResume>(DEFAULT_RESUME);
  const [hydrated, setHydrated] = useState(false);
  const [template, setTemplate] = useState<ResumeTemplate>("classic");
  const [fontSize, setFontSize] = useState<number>(9.5);
  const [errors, setErrors] = useState<{ email?: string; phone?: string }>({});
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Load autosaved draft from localStorage on mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<StructuredResume>;
        if (parsed && typeof parsed.name === "string") {
          setResume({ ...DEFAULT_RESUME, ...parsed });
        }
      }
    } catch {
      // ignore corrupted draft
    } finally {
      setHydrated(true);
    }
  }, []);

  // Autosave draft
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(resume));
    } catch {
      // ignore storage quota errors
    }
  }, [resume, hydrated]);

  // Esc key closes back to portfolio
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        router.push("/");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  const validate = (): boolean => {
    const next: { email?: string; phone?: string } = {};
    if (!EMAIL_RE.test(resume.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (resume.phone.trim() && !PHONE_RE.test(resume.phone.trim())) {
      next.phone = "Please enter a valid phone number (digits, +, spaces, or dashes).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const persistToOwnerDashboard = async () => {
    // Non-blocking background sync to /api/resume-submissions (Upstash Redis)
    try {
      const flat = {
        fullName: resume.name,
        title: resume.title,
        email: resume.email,
        phone: resume.phone,
        location: resume.location,
        linkedin: resume.linkedin,
        summary: resume.about,
        experiences: resume.experience.map((e) => ({
          role: e.role,
          company: e.company,
          period: e.period,
          bullets: e.bullets.join("\n"),
        })),
        skillsProgramming: resume.skills[0]?.items.join(", ") ?? "",
        skillsMl: resume.skills[1]?.items.join(", ") ?? "",
        skillsEngineering: resume.skills[2]?.items.join(", ") ?? "",
        skillsSoft: resume.skills[3]?.items.join(", ") ?? "",
        projects: resume.projects.map((p) => ({
          title: p.title,
          description: `${p.description}${p.tags.length ? ` [${p.tags.join(", ")}]` : ""}`,
        })),
        education: {
          institution: resume.education.institution,
          degree: resume.education.degree,
          period: resume.education.period,
        },
      };
      await fetch("/api/resume-submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume: flat }),
      });
    } catch {
      // Never block user downloads
    }
  };

  const handleDownloadPdf = async () => {
    if (!validate()) {
      setNotice({ type: "err", text: "Please fix the highlighted contact fields first." });
      return;
    }
    exportResumeToPdf(resume, { template, fontSize });
    setNotice({
      type: "ok",
      text: `Downloaded ${safeFileStem(resume.name)}_Resume.pdf (${template} template).`,
    });
    void persistToOwnerDashboard();
  };

  const handleDownloadDocx = async () => {
    if (!validate()) {
      setNotice({ type: "err", text: "Please fix the highlighted contact fields first." });
      return;
    }
    await exportResumeToDocx(resume, { template });
    setNotice({
      type: "ok",
      text: `Downloaded ${safeFileStem(resume.name)}_Resume.docx.`,
    });
    void persistToOwnerDashboard();
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(resume, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${safeFileStem(resume.name)}_Resume.json`;
    a.click();
    URL.revokeObjectURL(url);
    setNotice({ type: "ok", text: "Exported resume JSON backup." });
  };

  const handleImportJson = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<StructuredResume>;
        if (!parsed || typeof parsed.name !== "string") {
          throw new Error("Invalid schema");
        }
        setResume({ ...DEFAULT_RESUME, ...parsed });
        setNotice({ type: "ok", text: "Imported resume JSON successfully." });
      } catch {
        setNotice({ type: "err", text: "Invalid JSON file. Please import a valid exported resume JSON." });
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleReset = () => {
    setResume(DEFAULT_RESUME);
    setErrors({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setNotice({ type: "ok", text: "Reset all fields to default resume data." });
  };

  const moveItem = <T,>(arr: T[], idx: number, dir: -1 | 1): T[] => {
    const target = idx + dir;
    if (target < 0 || target >= arr.length) return arr;
    const copy = [...arr];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    return copy;
  };

  const accentHex = template === "modern" ? "#e8553a" : "#18181b";
  const previewScale = fontSize / 9.5;

  return (
    <div className="min-h-screen bg-[#161618] text-[#f4f4f2]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#101012]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 py-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-white/80 hover:text-[#e8553a]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back (Esc)
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 border border-white/20 px-3 py-1.5 text-[11px] uppercase tracking-[0.08em] text-white/80 hover:border-white cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" /> Reset
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 border border-white/20 px-3 py-1.5 text-[11px] uppercase tracking-[0.08em] text-white/80 hover:border-white cursor-pointer"
            >
              <Upload className="h-3 w-3" /> Import JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportJson}
              className="hidden"
            />
            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-1.5 border border-white/20 px-3 py-1.5 text-[11px] uppercase tracking-[0.08em] text-white/80 hover:border-white cursor-pointer"
            >
              <FileJson className="h-3 w-3" /> JSON
            </button>
            <button
              type="button"
              onClick={handleDownloadDocx}
              className="inline-flex items-center gap-1.5 border border-white/30 px-3 py-1.5 text-[11px] uppercase tracking-[0.08em] text-white hover:border-[#e8553a] cursor-pointer"
            >
              <FileText className="h-3 w-3" /> DOCX
            </button>
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-1.5 bg-[#e8553a] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-white hover:opacity-90 cursor-pointer"
            >
              <Download className="h-3 w-3" /> Download PDF
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-white/55">
              ATS-Friendly Builder · Autosaved Locally
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-medium uppercase tracking-[0.01em] text-white">
              Build Resume.
            </h1>
          </div>

          {/* Template + Font-Size Controls */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1">
              {(["classic", "modern", "compact"] as ResumeTemplate[]).map((tpl) => (
                <button
                  key={tpl}
                  type="button"
                  onClick={() => setTemplate(tpl)}
                  className={`px-3 py-1.5 text-[11px] uppercase tracking-[0.1em] border cursor-pointer ${
                    template === tpl
                      ? "border-[#e8553a] bg-[#e8553a] text-white"
                      : "border-white/20 text-white/75 hover:border-white"
                  }`}
                >
                  {tpl}
                </button>
              ))}
            </div>

            <label className="flex items-center gap-2 text-[11px] uppercase tracking-[0.1em] text-white/70">
              <span>Font {fontSize.toFixed(1)}pt</span>
              <input
                type="range"
                min={8.5}
                max={11}
                step={0.5}
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="accent-[#e8553a] w-24"
              />
            </label>
          </div>
        </div>

        {notice && (
          <div
            role="status"
            className={`mb-6 flex items-center gap-2 border px-4 py-2.5 text-xs ${
              notice.type === "ok"
                ? "border-white/25 bg-white/5 text-white"
                : "border-[#e8553a] bg-[#e8553a]/15 text-white"
            }`}
          >
            {notice.type === "ok" ? (
              <CheckCircle2 className="h-4 w-4 text-white" />
            ) : (
              <AlertCircle className="h-4 w-4 text-[#e8553a]" />
            )}
            <span>{notice.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          {/* EDITOR */}
          <div className="xl:col-span-6 space-y-6">
            {/* Personal Info */}
            <section className="surface-panel p-5 space-y-4">
              <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-white">
                01. Personal Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Full Name</label>
                  <input
                    value={resume.name}
                    onChange={(e) => setResume({ ...resume, name: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Title</label>
                  <input
                    value={resume.title}
                    onChange={(e) => setResume({ ...resume, title: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Email *</label>
                  <input
                    type="email"
                    value={resume.email}
                    onChange={(e) => {
                      setResume({ ...resume, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    className={inputCls}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#e8553a]">{errors.email}</p>
                  )}
                </div>
                <div>
                  <label className={labelCls}>Phone</label>
                  <input
                    value={resume.phone}
                    onChange={(e) => {
                      setResume({ ...resume, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    className={inputCls}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-[#e8553a]">{errors.phone}</p>
                  )}
                </div>
                <div>
                  <label className={labelCls}>Location</label>
                  <input
                    value={resume.location}
                    onChange={(e) => setResume({ ...resume, location: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>LinkedIn</label>
                  <input
                    value={resume.linkedin}
                    onChange={(e) => setResume({ ...resume, linkedin: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls}>GitHub</label>
                  <input
                    value={resume.github}
                    onChange={(e) => setResume({ ...resume, github: e.target.value })}
                    className={inputCls}
                  />
                </div>
              </div>
              <div>
                <label className={labelCls}>Summary / About Me</label>
                <textarea
                  rows={4}
                  value={resume.about}
                  onChange={(e) => setResume({ ...resume, about: e.target.value })}
                  className={inputCls}
                />
              </div>
            </section>

            {/* Experience (add, remove, reorder, bullets) */}
            <section className="surface-panel p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-white">
                  02. Work Experience
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    setResume({
                      ...resume,
                      experience: [
                        ...resume.experience,
                        { role: "", company: "", period: "", bullets: [""] },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 border border-white/25 px-2.5 py-1 text-[11px] uppercase tracking-[0.1em] hover:border-[#e8553a] cursor-pointer"
                >
                  <Plus className="h-3 w-3" /> Add
                </button>
              </div>
              <div className="space-y-4">
                {resume.experience.map((exp, i) => (
                  <div key={i} className="border border-white/10 bg-[#0d0d0f] p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] text-white/55">
                      <span>Role {i + 1}</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setResume({ ...resume, experience: moveItem(resume.experience, i, -1) })
                          }
                          disabled={i === 0}
                          aria-label="Move experience up"
                          className="p-1 border border-white/15 disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowUp className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setResume({ ...resume, experience: moveItem(resume.experience, i, 1) })
                          }
                          disabled={i === resume.experience.length - 1}
                          aria-label="Move experience down"
                          className="p-1 border border-white/15 disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowDown className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setResume({
                              ...resume,
                              experience: resume.experience.filter((_, idx) => idx !== i),
                            })
                          }
                          aria-label="Remove experience"
                          className="p-1 border border-[#e8553a]/50 text-[#e8553a] cursor-pointer"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        placeholder="Role"
                        value={exp.role}
                        onChange={(e) => {
                          const next = [...resume.experience];
                          next[i] = { ...exp, role: e.target.value };
                          setResume({ ...resume, experience: next });
                        }}
                        className={inputCls}
                      />
                      <input
                        placeholder="Company"
                        value={exp.company}
                        onChange={(e) => {
                          const next = [...resume.experience];
                          next[i] = { ...exp, company: e.target.value };
                          setResume({ ...resume, experience: next });
                        }}
                        className={inputCls}
                      />
                      <input
                        placeholder="Period"
                        value={exp.period}
                        onChange={(e) => {
                          const next = [...resume.experience];
                          next[i] = { ...exp, period: e.target.value };
                          setResume({ ...resume, experience: next });
                        }}
                        className={inputCls}
                      />
                    </div>
                    <textarea
                      rows={4}
                      placeholder="One bullet per line..."
                      value={exp.bullets.join("\n")}
                      onChange={(e) => {
                        const next = [...resume.experience];
                        next[i] = { ...exp, bullets: e.target.value.split("\n") };
                        setResume({ ...resume, experience: next });
                      }}
                      className={inputCls}
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Projects (add, remove, reorder) */}
            <section className="surface-panel p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-white">
                  03. Projects
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    setResume({
                      ...resume,
                      projects: [
                        ...resume.projects,
                        { title: "", description: "", tags: [] },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 border border-white/25 px-2.5 py-1 text-[11px] uppercase tracking-[0.1em] hover:border-[#e8553a] cursor-pointer"
                >
                  <Plus className="h-3 w-3" /> Add
                </button>
              </div>
              <div className="space-y-3">
                {resume.projects.map((p, i) => (
                  <div key={i} className="border border-white/10 bg-[#0d0d0f] p-3.5 space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-white/55">
                      <span>Project {i + 1}</span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setResume({ ...resume, projects: moveItem(resume.projects, i, -1) })
                          }
                          disabled={i === 0}
                          aria-label="Move project up"
                          className="p-1 border border-white/15 disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowUp className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setResume({ ...resume, projects: moveItem(resume.projects, i, 1) })
                          }
                          disabled={i === resume.projects.length - 1}
                          aria-label="Move project down"
                          className="p-1 border border-white/15 disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowDown className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setResume({
                              ...resume,
                              projects: resume.projects.filter((_, idx) => idx !== i),
                            })
                          }
                          aria-label="Remove project"
                          className="p-1 border border-[#e8553a]/50 text-[#e8553a] cursor-pointer"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    <input
                      placeholder="Project title"
                      value={p.title}
                      onChange={(e) => {
                        const next = [...resume.projects];
                        next[i] = { ...p, title: e.target.value };
                        setResume({ ...resume, projects: next });
                      }}
                      className={inputCls}
                    />
                    <textarea
                      rows={2}
                      placeholder="Description"
                      value={p.description}
                      onChange={(e) => {
                        const next = [...resume.projects];
                        next[i] = { ...p, description: e.target.value };
                        setResume({ ...resume, projects: next });
                      }}
                      className={inputCls}
                    />
                    <input
                      placeholder="Tags (comma separated)"
                      value={p.tags.join(", ")}
                      onChange={(e) => {
                        const next = [...resume.projects];
                        next[i] = {
                          ...p,
                          tags: e.target.value
                            .split(",")
                            .map((t) => t.trim())
                            .filter(Boolean),
                        };
                        setResume({ ...resume, projects: next });
                      }}
                      className={inputCls}
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Skills */}
            <section className="surface-panel p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-white">
                  04. Skills
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    setResume({
                      ...resume,
                      skills: [...resume.skills, { group: "New Category", items: [] }],
                    })
                  }
                  className="inline-flex items-center gap-1 border border-white/25 px-2.5 py-1 text-[11px] uppercase tracking-[0.1em] hover:border-[#e8553a] cursor-pointer"
                >
                  <Plus className="h-3 w-3" /> Add Group
                </button>
              </div>
              {resume.skills.map((grp, i) => (
                <div key={i} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                  <input
                    value={grp.group}
                    onChange={(e) => {
                      const next = [...resume.skills];
                      next[i] = { ...grp, group: e.target.value };
                      setResume({ ...resume, skills: next });
                    }}
                    className={`${inputCls} sm:col-span-4`}
                  />
                  <input
                    value={grp.items.join(", ")}
                    onChange={(e) => {
                      const next = [...resume.skills];
                      next[i] = {
                        ...grp,
                        items: e.target.value
                          .split(",")
                          .map((x) => x.trim())
                          .filter(Boolean),
                      };
                      setResume({ ...resume, skills: next });
                    }}
                    placeholder="Comma-separated skills"
                    className={`${inputCls} sm:col-span-7`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setResume({
                        ...resume,
                        skills: resume.skills.filter((_, idx) => idx !== i),
                      })
                    }
                    aria-label="Remove skill group"
                    className="sm:col-span-1 flex items-center justify-center p-2 border border-[#e8553a]/50 text-[#e8553a] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </section>

            {/* Education */}
            <section className="surface-panel p-5 space-y-3">
              <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-white">
                05. Education
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  placeholder="Degree"
                  value={resume.education.degree}
                  onChange={(e) =>
                    setResume({
                      ...resume,
                      education: { ...resume.education, degree: e.target.value },
                    })
                  }
                  className={inputCls}
                />
                <input
                  placeholder="Institution"
                  value={resume.education.institution}
                  onChange={(e) =>
                    setResume({
                      ...resume,
                      education: { ...resume.education, institution: e.target.value },
                    })
                  }
                  className={inputCls}
                />
                <input
                  placeholder="Period"
                  value={resume.education.period}
                  onChange={(e) =>
                    setResume({
                      ...resume,
                      education: { ...resume.education, period: e.target.value },
                    })
                  }
                  className={inputCls}
                />
              </div>
            </section>
          </div>

          {/* LIVE A4 PREVIEW (strictly black text on white, zero 3D) */}
          <div className="xl:col-span-6 xl:sticky xl:top-20">
            <p className="mb-2 text-[11px] uppercase tracking-[0.16em] text-white/55">
              Live A4 Preview — {template.toUpperCase()}
            </p>
            <article
              className="mx-auto bg-white text-neutral-900 shadow-2xl border border-neutral-300"
              style={{
                padding: template === "compact" ? "26px 28px" : "34px 36px",
                fontSize: `${11.2 * previewScale}px`,
                lineHeight: template === "compact" ? 1.32 : 1.44,
              }}
            >
              <header className="text-center mb-4">
                <h2
                  className="font-bold uppercase tracking-wide text-black"
                  style={{ fontSize: `${(template === "compact" ? 20 : 24) * previewScale}px` }}
                >
                  {resume.name}
                </h2>
                <p className="font-semibold mt-0.5" style={{ color: accentHex }}>
                  {resume.title}
                </p>
                <p className="text-[0.88em] text-neutral-600 mt-1">
                  {[resume.phone, resume.email, resume.location].filter(Boolean).join("  |  ")}
                </p>
                {(resume.linkedin || resume.github) && (
                  <p className="text-[0.82em] text-neutral-500 mt-0.5 break-all">
                    {[resume.linkedin, resume.github].filter(Boolean).join("  |  ")}
                  </p>
                )}
              </header>

              {resume.about.trim() && (
                <section className="mb-3.5">
                  <h3
                    className="font-bold uppercase tracking-wider pb-0.5 mb-1.5"
                    style={{ color: accentHex, borderBottom: `1px solid ${accentHex}` }}
                  >
                    About Me
                  </h3>
                  <p className="text-neutral-800">{resume.about}</p>
                </section>
              )}

              {resume.experience.length > 0 && (
                <section className="mb-3.5">
                  <h3
                    className="font-bold uppercase tracking-wider pb-0.5 mb-1.5"
                    style={{ color: accentHex, borderBottom: `1px solid ${accentHex}` }}
                  >
                    Work Experience
                  </h3>
                  <div className="space-y-2.5">
                    {resume.experience.map((exp, i) => (
                      <div key={i}>
                        <div className="flex justify-between gap-2 font-semibold text-black">
                          <span>
                            {exp.role}
                            {exp.company ? ` — ${exp.company}` : ""}
                          </span>
                          <span className="font-normal text-neutral-600 shrink-0">
                            {exp.period}
                          </span>
                        </div>
                        <ul className="list-disc list-inside mt-0.5 space-y-0.5 text-neutral-800">
                          {exp.bullets
                            .filter((b) => b.trim())
                            .map((b, bi) => (
                              <li key={bi}>{b}</li>
                            ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {resume.projects.length > 0 && (
                <section className="mb-3.5">
                  <h3
                    className="font-bold uppercase tracking-wider pb-0.5 mb-1.5"
                    style={{ color: accentHex, borderBottom: `1px solid ${accentHex}` }}
                  >
                    Projects
                  </h3>
                  <div className="space-y-1.5">
                    {resume.projects.map((p, i) => (
                      <div key={i}>
                        <span className="font-semibold text-black">• {p.title}</span>
                        {p.tags.length > 0 && (
                          <span className="text-neutral-500 text-[0.88em]">
                            {" "}
                            [{p.tags.join(", ")}]
                          </span>
                        )}
                        <p className="pl-3 text-neutral-800">{p.description}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {resume.skills.some((s) => s.items.length > 0) && (
                <section className="mb-3.5">
                  <h3
                    className="font-bold uppercase tracking-wider pb-0.5 mb-1.5"
                    style={{ color: accentHex, borderBottom: `1px solid ${accentHex}` }}
                  >
                    Skills
                  </h3>
                  <div className="space-y-0.5 text-neutral-800">
                    {resume.skills.map(
                      (g, i) =>
                        g.items.length > 0 && (
                          <p key={i}>
                            <strong className="text-black">{g.group}:</strong>{" "}
                            {g.items.join(", ")}
                          </p>
                        )
                    )}
                  </div>
                </section>
              )}

              {(resume.education.degree || resume.education.institution) && (
                <section>
                  <h3
                    className="font-bold uppercase tracking-wider pb-0.5 mb-1.5"
                    style={{ color: accentHex, borderBottom: `1px solid ${accentHex}` }}
                  >
                    Education
                  </h3>
                  <p className="font-semibold text-black">
                    {resume.education.degree}
                    {resume.education.institution
                      ? ` — ${resume.education.institution}`
                      : ""}
                    {resume.education.period ? ` (${resume.education.period})` : ""}
                  </p>
                </section>
              )}
            </article>
          </div>
        </div>
      </main>
    </div>
  );
}
