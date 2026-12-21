"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Lock,
  Download,
  FileSpreadsheet,
  Search,
  ChevronDown,
  AlertCircle,
  Loader2,
  Database,
  HardDrive,
} from "lucide-react";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import type { ResumeSubmission } from "@/lib/resume-schema";
import { downloadResumePdf } from "@/lib/resume-pdf";

function toCsvCell(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

export default function AdminResumesPage() {
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submissions, setSubmissions] = useState<ResumeSubmission[]>([]);
  const [storageMode, setStorageMode] = useState<"redis" | "local" | "tmp">("local");
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState("");

  const loadData = async (e?: FormEvent) => {
    e?.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/resume-submissions", {
        headers: { "x-admin-password": password },
        cache: "no-store",
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Unable to unlock dashboard.");
        setUnlocked(false);
        return;
      }
      setSubmissions(json.submissions || []);
      setStorageMode(json.storageMode || "local");
      setUnlocked(true);
    } catch {
      setError("Network error while loading submissions.");
    } finally {
      setLoading(false);
    }
  };

  const filtered = submissions.filter((s) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      s.data.fullName.toLowerCase().includes(q) ||
      s.data.email.toLowerCase().includes(q) ||
      s.data.title.toLowerCase().includes(q) ||
      s.data.location.toLowerCase().includes(q)
    );
  });

  const exportCsv = () => {
    const headers = [
      "Submitted At",
      "Full Name",
      "Title",
      "Email",
      "Phone",
      "Location",
      "LinkedIn",
      "Education",
      "Skills",
    ];
    const rows = submissions.map((s) => {
      const d = s.data;
      const edu = [d.education.degree, d.education.institution, d.education.period]
        .filter(Boolean)
        .join(" | ");
      const skills = [
        d.skillsProgramming,
        d.skillsMl,
        d.skillsEngineering,
        d.skillsSoft,
      ]
        .filter(Boolean)
        .join(" | ");
      return [
        s.createdAt,
        d.fullName,
        d.title,
        d.email,
        d.phone,
        d.location,
        d.linkedin,
        edu,
        skills,
      ]
        .map((c) => toCsvCell(c || ""))
        .join(",");
    });
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "resume_builder_submissions.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="relative min-h-screen bg-[#171717] text-[#F2F0EC]">
      <BackgroundEffects />

      <header className="sticky top-0 z-40 border-b border-[#F2F0EC]/10 bg-[#0B0B0B]/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#A5A5A5] hover:text-[#A5A5A5] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>
          <span className="inline-flex items-center gap-1.5 text-xs font-[family-name:var(--font-jetbrains-mono)] text-[#A5A5A5]">
            <Lock className="h-3.5 w-3.5 text-[#A5A5A5]" />
            Owner Dashboard
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        {!unlocked ? (
          <div className="mx-auto max-w-md surface-panel rounded-3xl p-7 sm:p-8 space-y-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C83E37]/15 border border-[#F2F0EC]/18 text-[#A5A5A5]">
              <Lock className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
                Resume Submissions
              </h1>
              <p className="mt-1.5 text-sm text-[#A5A5A5]">
                Enter your <code className="text-[#A5A5A5]">RESUME_ADMIN_PASSWORD</code> to view everyone who built a resume using your portfolio.
              </p>
            </div>

            <form onSubmit={loadData} className="space-y-4">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Admin passcode"
                className="w-full rounded-xl border border-[#F2F0EC]/12 bg-[#0B0B0B] px-4 py-2.5 text-sm text-white placeholder-[#555555] focus:border-[#DAF1DE]/60 focus:outline-none"
              />
              {error && (
                <div className="flex items-start gap-2 rounded-xl border border-rose-400/35 bg-rose-500/10 p-3 text-xs text-rose-200">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-400" />
                  <span>{error}</span>
                </div>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F2F0EC] px-5 py-2.5 text-sm font-semibold text-[#0B0B0B] hover:bg-[#C83E37] hover:text-[#F2F0EC] cursor-pointer disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Checking...
                  </>
                ) : (
                  "Unlock Dashboard"
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-white">
                  Resume Builder Submissions ({submissions.length})
                </h1>
                <div className="mt-2 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-[family-name:var(--font-jetbrains-mono)] border-[#F2F0EC]/15 bg-[#141414] text-[#A5A5A5]">
                  {storageMode === "redis" ? (
                    <>
                      <Database className="h-3.5 w-3.5 text-emerald-400" />
                      Storage: Persistent Upstash Redis
                    </>
                  ) : storageMode === "tmp" ? (
                    <>
                      <HardDrive className="h-3.5 w-3.5 text-amber-400" />
                      Storage: Temporary /tmp (connect Upstash Redis in Vercel for permanent storage)
                    </>
                  ) : (
                    <>
                      <HardDrive className="h-3.5 w-3.5 text-amber-400" />
                      Storage: Local file (.data)
                    </>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => loadData()}
                  className="rounded-xl border border-[#F2F0EC]/15 bg-[#141414] px-3.5 py-2 text-xs font-medium text-[#F2F0EC] hover:border-[#8EB69B]/65 cursor-pointer"
                >
                  Refresh
                </button>
                <button
                  type="button"
                  disabled={submissions.length === 0}
                  onClick={exportCsv}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#C83E37]/15 border border-[#C83E37]/50 px-3.5 py-2 text-xs font-semibold text-[#F2F0EC] hover:bg-[#C83E37] disabled:opacity-50 cursor-pointer"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  Export CSV
                </button>
              </div>
            </div>

            <div className="relative max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#777777]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, email, title, or location..."
                className="w-full rounded-xl border border-[#F2F0EC]/12 bg-[#0B0B0B] pl-10 pr-4 py-2.5 text-sm text-white placeholder-[#555555] focus:border-[#DAF1DE]/60 focus:outline-none"
              />
            </div>

            {filtered.length === 0 ? (
              <div className="surface-panel rounded-2xl p-10 text-center text-sm text-[#A5A5A5]">
                No resume submissions found yet.
              </div>
            ) : (
              <div className="space-y-4">
                {filtered.map((s) => {
                  const isOpen = expandedId === s.id;
                  return (
                    <div key={s.id} className="surface-panel rounded-2xl overflow-hidden">
                      <div className="p-5 flex flex-wrap items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setExpandedId(isOpen ? "" : s.id)}
                          className="text-left flex-1 min-w-[220px] cursor-pointer"
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
                              {s.data.fullName}
                            </h2>
                            <span className="text-xs text-[#A5A5A5] bg-[#141414] border border-[#F2F0EC]/15 px-2 py-0.5 rounded-full">
                              {s.data.title}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#A5A5A5]">
                            {s.data.email}
                            {s.data.phone ? ` • ${s.data.phone}` : ""}
                            {s.data.location ? ` • ${s.data.location}` : ""}
                          </p>
                          <p className="mt-1 text-[11px] font-[family-name:var(--font-jetbrains-mono)] text-[#777777]">
                            {new Date(s.createdAt).toLocaleString()}
                          </p>
                        </button>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => downloadResumePdf(s.data)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#F2F0EC]/18 bg-[#141414] px-3 py-1.5 text-xs font-medium text-[#F2F0EC] hover:bg-[#C83E37] cursor-pointer"
                          >
                            <Download className="h-3.5 w-3.5" />
                            PDF
                          </button>
                          <button
                            type="button"
                            onClick={() => setExpandedId(isOpen ? "" : s.id)}
                            aria-label="Toggle details"
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#F2F0EC]/15 text-[#A5A5A5] cursor-pointer"
                          >
                            <ChevronDown
                              className={`h-4 w-4 transition-transform ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        </div>
                      </div>

                      {isOpen && (
                        <div className="border-t border-[#F2F0EC]/10 bg-[#0E0E0E] p-5 text-xs sm:text-sm space-y-3 text-[#A5A5A5]">
                          {s.data.linkedin && (
                            <p>
                              <strong className="text-[#F2F0EC]">LinkedIn:</strong>{" "}
                              <a
                                href={s.data.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#A5A5A5] hover:underline"
                              >
                                {s.data.linkedin}
                              </a>
                            </p>
                          )}
                          {s.data.summary && (
                            <p>
                              <strong className="text-[#F2F0EC]">Summary:</strong>{" "}
                              {s.data.summary}
                            </p>
                          )}
                          {s.data.education.degree && (
                            <p>
                              <strong className="text-[#F2F0EC]">Education:</strong>{" "}
                              {[
                                s.data.education.degree,
                                s.data.education.institution,
                                s.data.education.period,
                              ]
                                .filter(Boolean)
                                .join(" — ")}
                            </p>
                          )}
                          <p>
                            <strong className="text-[#F2F0EC]">Skills:</strong>{" "}
                            {[
                              s.data.skillsProgramming,
                              s.data.skillsMl,
                              s.data.skillsEngineering,
                              s.data.skillsSoft,
                            ]
                              .filter(Boolean)
                              .join(" | ") || "—"}
                          </p>
                          {s.data.experiences.length > 0 && (
                            <div>
                              <strong className="text-[#F2F0EC]">Experience:</strong>
                              <ul className="mt-1 list-disc list-inside space-y-1 text-[#A5A5A5]">
                                {s.data.experiences.map((e, i) => (
                                  <li key={i}>
                                    <span className="text-[#F2F0EC]">{e.role}</span> at {e.company} ({e.period})
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {s.data.projects.length > 0 && (
                            <div>
                              <strong className="text-[#F2F0EC]">Projects:</strong>
                              <ul className="mt-1 list-disc list-inside space-y-1 text-[#A5A5A5]">
                                {s.data.projects.map((p, i) => (
                                  <li key={i}>
                                    <span className="text-[#F2F0EC]">{p.title}</span> — {p.description}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
