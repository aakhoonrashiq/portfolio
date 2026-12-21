"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mic,
  PhoneCall,
  Sparkles,
  BarChart3,
  TrendingUp,
  FileText,
  ShieldCheck,
  ShieldAlert,
  Globe,
  ArrowRight,
  Database,
  CheckCircle2,
  Wallet,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

function DemoBadge({ label = "Illustrative Demo Data" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/25 bg-amber-500/10 px-2 py-0.5 text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-amber-200/90">
      <span className="h-1 w-1 rounded-full bg-amber-300" />
      {label}
    </span>
  );
}

/* 1. AI-Powered Voice Receptionist */
const VOICE_DOMAINS = {
  Healthcare: {
    user: "Hi, I need to reschedule my dental appointment to Friday morning.",
    ai: "Sure! I found your slot on Thursday at 3:00 PM. Friday at 10:30 AM is open — shall I confirm?",
    meta: "Intent: reschedule_appointment • DB: MongoDB",
  },
  Education: {
    user: "When does the next AI & Python bootcamp orientation start?",
    ai: "Orientation begins Monday at 11:00 AM. I can reserve a seat and send the schedule to your email.",
    meta: "Intent: course_inquiry • Memory: Active",
  },
  Wholesale: {
    user: "Can you check the status of bulk order #WH-482?",
    ai: "Order #WH-482 is packed and scheduled for dispatch tomorrow morning. Want SMS tracking updates?",
    meta: "Intent: order_status • API: FastAPI",
  },
} as const;

export function VoiceReceptionistPreview() {
  const [domain, setDomain] = useState<keyof typeof VOICE_DOMAINS>("Healthcare");
  const current = VOICE_DOMAINS[domain];
  const bars = [14, 26, 38, 22, 44, 30, 18, 36, 48, 24, 34, 20, 40, 16];

  return (
    <div className="rounded-2xl border border-[#235347] bg-[#0B2B26]/90 p-4 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-medium text-[#8EB69B]">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#235347]/65 border border-[#8EB69B]/40">
            <PhoneCall className="h-3.5 w-3.5" />
          </span>
          Voice Assistant
        </div>
        <DemoBadge />
      </div>

      {/* Domain selector */}
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(VOICE_DOMAINS) as Array<keyof typeof VOICE_DOMAINS>).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDomain(d)}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
              domain === d
                ? "bg-[#235347] text-[#DAF1DE] border border-[#8EB69B]/55"
                : "bg-[#163832]/80 text-[#8EB69B] border border-[#235347]/90 hover:text-[#DAF1DE]"
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Waveform */}
      <div className="flex items-center justify-center gap-1 rounded-xl border border-[#235347]/85 bg-[#0B2B26]/85 py-3 px-4">
        <Mic className="h-3.5 w-3.5 text-[#8EB69B] mr-2 shrink-0" />
        <div className="flex items-center gap-1 h-9">
          {bars.map((h, i) => (
            <motion.span
              key={i}
              animate={{ height: [Math.max(8, h * 0.45), h * 0.85, Math.max(8, h * 0.45)] }}
              transition={{
                duration: 1.2 + (i % 4) * 0.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.06,
              }}
              className="w-1 rounded-full bg-gradient-to-t from-[#235347] via-[#8EB69B] to-[#DAF1DE]"
            />
          ))}
        </div>
        <span className="ml-2 text-[10px] font-[family-name:var(--font-jetbrains-mono)] text-emerald-300 shrink-0">
          LIVE
        </span>
      </div>

      {/* Chat bubbles */}
      <div className="space-y-2 text-xs">
        <div className="ml-auto max-w-[90%] rounded-xl rounded-tr-sm bg-[#163832] px-3 py-2 text-slate-200 border border-[#235347]">
          {current.user}
        </div>
        <div className="mr-auto max-w-[92%] rounded-xl rounded-tl-sm bg-gradient-to-r from-[#235347]/65 to-[#163832]/80 px-3 py-2 text-slate-100 border border-[#8EB69B]/35">
          <div className="flex items-center gap-1 text-[10px] font-[family-name:var(--font-jetbrains-mono)] text-[#8EB69B] mb-1">
            <Sparkles className="h-3 w-3" />
            AI Receptionist
          </div>
          {current.ai}
        </div>
      </div>

      <div className="text-[10px] font-[family-name:var(--font-jetbrains-mono)] text-[#8EB69B]/70 pt-1 border-t border-[#235347]/75">
        {current.meta}
      </div>
    </div>
  );
}

/* 2. AI Chart Generation & Description APIs */
const QUERY_PRESETS = [
  {
    id: "revenue",
    query: "Show monthly revenue trend for Q1–Q2",
    insight:
      "Illustrative insight: Revenue rises steadily across the 6-month sample, accelerating between April and June.",
    data: [
      { label: "Jan", value: 42 },
      { label: "Feb", value: 48 },
      { label: "Mar", value: 55 },
      { label: "Apr", value: 61 },
      { label: "May", value: 74 },
      { label: "Jun", value: 86 },
    ],
  },
  {
    id: "queries",
    query: "Compare API requests by category",
    insight:
      "Illustrative insight: Analytics and SQL retrieval account for the highest share of sample API requests.",
    data: [
      { label: "SQL", value: 78 },
      { label: "Charts", value: 64 },
      { label: "Summary", value: 52 },
      { label: "Druid", value: 45 },
    ],
  },
];

export function ChartApisPreview() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [chartType, setChartType] = useState<"bar" | "line">("bar");
  const preset = QUERY_PRESETS[presetIdx];

  return (
    <div className="rounded-2xl border border-[#235347] bg-[#0B2B26]/90 p-4 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setChartType("bar")}
            className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium cursor-pointer ${
              chartType === "bar"
                ? "bg-[#235347] text-[#DAF1DE] border border-[#8EB69B]/45"
                : "bg-[#163832] text-[#8EB69B] border border-[#235347]/90"
            }`}
          >
            <BarChart3 className="h-3 w-3" /> Bar
          </button>
          <button
            type="button"
            onClick={() => setChartType("line")}
            className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium cursor-pointer ${
              chartType === "line"
                ? "bg-[#235347] text-[#DAF1DE] border border-[#8EB69B]/55"
                : "bg-[#163832] text-[#8EB69B] border border-[#235347]/90"
            }`}
          >
            <TrendingUp className="h-3 w-3" /> Line
          </button>
        </div>
        <DemoBadge />
      </div>

      {/* Natural-language query selector */}
      <div className="flex flex-wrap gap-1.5">
        {QUERY_PRESETS.map((q, idx) => (
          <button
            key={q.id}
            type="button"
            onClick={() => setPresetIdx(idx)}
            className={`text-left rounded-lg border px-2.5 py-1.5 text-[11px] font-[family-name:var(--font-jetbrains-mono)] transition-colors cursor-pointer ${
              presetIdx === idx
                ? "border-[#8EB69B]/55 bg-[#163832]/75 text-[#DAF1DE]"
                : "border-[#235347]/90 bg-[#0B2B26]/75 text-[#8EB69B] hover:text-[#DAF1DE]"
            }`}
          >
            &quot;{q.query}&quot;
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="h-40 w-full rounded-xl border border-[#235347]/75 bg-[#0B2B26]/70 p-2">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === "bar" ? (
            <BarChart data={preset.data}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(142,182,155,0.16)" />
              <XAxis dataKey="label" tick={{ fill: "#8EB69B", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#8EB69B", fontSize: 10 }} axisLine={false} tickLine={false} width={28} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0B2B26",
                  border: "1px solid rgba(142,182,155,0.4)",
                  borderRadius: "10px",
                  fontSize: "11px",
                  color: "#DAF1DE",
                }}
              />
              <Bar dataKey="value" fill="#8EB69B" radius={[6, 6, 0, 0]} />
            </BarChart>
          ) : (
            <LineChart data={preset.data}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(142,182,155,0.16)" />
              <XAxis dataKey="label" tick={{ fill: "#8EB69B", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#8EB69B", fontSize: 10 }} axisLine={false} tickLine={false} width={28} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0B2B26",
                  border: "1px solid rgba(142,182,155,0.45)",
                  borderRadius: "10px",
                  fontSize: "11px",
                  color: "#DAF1DE",
                }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#8EB69B"
                strokeWidth={2.5}
                dot={{ fill: "#DAF1DE", r: 3.5 }}
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* AI Description */}
      <div className="rounded-xl border border-[#8EB69B]/25 bg-[#163832]/70 px-3 py-2 text-[11px] leading-relaxed text-[#DAF1DE]/90">
        <span className="inline-flex items-center gap-1 font-semibold text-[#DAF1DE] mr-1.5">
          <Sparkles className="h-3 w-3" />
          AI Summary:
        </span>
        {preset.insight}
      </div>
    </div>
  );
}

/* 3. AI-Based Resume Screening System */
const SAMPLE_CANDIDATES = [
  { name: "Candidate A", match: "High Match", score: 88, skills: ["Python", "SQL", "ML"] },
  { name: "Candidate B", match: "Strong Match", score: 74, skills: ["Python", "Pandas", "NLP"] },
  { name: "Candidate C", match: "Partial Match", score: 56, skills: ["SQL", "Excel"] },
];

export function ResumeScreeningPreview() {
  return (
    <div className="rounded-2xl border border-[#235347] bg-[#0B2B26]/90 p-4 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-medium text-[#8EB69B]">
          <FileText className="h-3.5 w-3.5" />
          JD → Resume Ranker
        </div>
        <DemoBadge />
      </div>

      <div className="rounded-xl border border-dashed border-[#8EB69B]/35 bg-[#0B2B26]/70 px-3 py-2 text-[11px] text-[#8EB69B]">
        Target JD: <span className="text-slate-200 font-medium">Data Scientist (Python, SQL, NLP, ML)</span>
      </div>

      <div className="space-y-2.5">
        {SAMPLE_CANDIDATES.map((c, idx) => (
          <div
            key={c.name}
            className="rounded-xl border border-[#235347]/85 bg-[#0B2B26]/75 p-2.5"
          >
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-white">
                #{idx + 1} {c.name}
              </span>
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] text-[#8EB69B]">
                {c.match}
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#235347] overflow-hidden mb-2">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${c.score}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.1 }}
                className="h-full rounded-full bg-gradient-to-r from-[#235347] via-[#8EB69B] to-[#DAF1DE]"
              />
            </div>
            <div className="flex flex-wrap gap-1">
              {c.skills.map((s) => (
                <span
                  key={s}
                  className="rounded bg-[#163832] border border-[#235347]/90 px-1.5 py-0.5 text-[10px] text-slate-300"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 4. Fake Review Detection Model */
const SAMPLE_REVIEWS = [
  {
    id: "r1",
    text: "Battery lasts two days under normal use and the screen is easy to read outdoors. Packaging arrived intact.",
    label: "Genuine",
    isFake: false,
    signal: "Balanced detail, specific product usage cues",
  },
  {
    id: "r2",
    text: "BEST PRODUCT EVER!! Buy now!! 10/10 life changing miracle item, everyone must order 5 today!!!",
    label: "Flagged Suspicious",
    isFake: true,
    signal: "Excessive exclamation, promotional phrasing",
  },
];

export function FakeReviewPreview() {
  const [selected, setSelected] = useState(0);
  const active = SAMPLE_REVIEWS[selected];

  return (
    <div className="rounded-2xl border border-[#235347] bg-[#0B2B26]/90 p-4 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#DAF1DE]">TF-IDF + Logistic Classifier</span>
        <DemoBadge />
      </div>

      <div className="flex gap-1.5">
        {SAMPLE_REVIEWS.map((r, i) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setSelected(i)}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-medium cursor-pointer border transition-colors ${
              selected === i
                ? "border-[#8EB69B]/55 bg-[#235347]/65 text-[#DAF1DE]"
                : "border-[#235347]/90 bg-[#163832]/80 text-[#8EB69B]"
            }`}
          >
            Sample {i + 1}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[#235347]/85 bg-[#0B2B26]/75 p-3 text-xs leading-relaxed text-slate-200">
        &quot;{active.text}&quot;
      </div>

      <div
        className={`flex items-start gap-2.5 rounded-xl border p-3 ${
          active.isFake
            ? "border-rose-400/30 bg-rose-500/10 text-rose-200"
            : "border-emerald-400/30 bg-emerald-500/10 text-emerald-200"
        }`}
      >
        {active.isFake ? (
          <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5 text-rose-400" />
        ) : (
          <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-emerald-400" />
        )}
        <div className="text-xs">
          <p className="font-semibold">Predicted: {active.label}</p>
          <p className="text-[11px] opacity-85 mt-0.5">{active.signal}</p>
        </div>
      </div>
    </div>
  );
}

/* 5. Web Scraping Project */
const PIPELINE_STEPS = [
  { label: "Fetch HTML", tool: "Requests", icon: Globe },
  { label: "Parse DOM", tool: "BeautifulSoup", icon: Database },
  { label: "Clean Data", tool: "Normalize", icon: CheckCircle2 },
];

export function WebScraperPreview() {
  return (
    <div className="rounded-2xl border border-[#235347] bg-[#0B2B26]/90 p-4 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-emerald-300">Extraction Pipeline</span>
        <DemoBadge label="Architecture Preview" />
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
        {PIPELINE_STEPS.map((step, i) => {
          const Icon = step.icon;
          return (
            <div key={step.label} className="flex items-center gap-2 flex-1">
              <div className="flex-1 rounded-xl border border-[#235347]/90 bg-[#0B2B26]/85 p-3 text-center">
                <Icon className="h-4 w-4 mx-auto text-[#8EB69B] mb-1" />
                <p className="text-[11px] font-semibold text-white">{step.label}</p>
                <p className="text-[10px] text-[#8EB69B]">{step.tool}</p>
              </div>
              {i < PIPELINE_STEPS.length - 1 && (
                <ArrowRight className="hidden sm:block h-3.5 w-3.5 text-[#235347] shrink-0" />
              )}
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-[#235347]/85 bg-[#0B2B26]/95 p-3 font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-[#8EB69B] space-y-1">
        <p>
          <span className="text-[#8EB69B]">soup</span>.select(<span className="text-amber-200">&quot;.record-card&quot;</span>) → <span className="text-emerald-300">structured rows</span>
        </p>
        <p>
          Output: <span className="text-slate-200">cleaned_dataset.csv</span> (nulls stripped, trimmed)
        </p>
      </div>
    </div>
  );
}

/* 6. Expense Tracker */
const EXPENSE_DATA = [
  { name: "Food", value: 34, color: "#DAF1DE" },
  { name: "Housing", value: 40, color: "#8EB69B" },
  { name: "Travel", value: 14, color: "#4E8A74" },
  { name: "Other", value: 12, color: "#235347" },
];

export function ExpenseTrackerPreview() {
  return (
    <div className="rounded-2xl border border-[#235347] bg-[#0B2B26]/90 p-4 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-[#8EB69B]">
          <Wallet className="h-3.5 w-3.5" />
          Category Breakdown
        </div>
        <DemoBadge />
      </div>

      <div className="grid grid-cols-2 gap-3 items-center">
        <div className="h-32 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={EXPENSE_DATA}
                dataKey="value"
                innerRadius={28}
                outerRadius={50}
                paddingAngle={3}
              >
                {EXPENSE_DATA.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0B2B26",
                  border: "1px solid rgba(142,182,155,0.35)",
                  borderRadius: "8px",
                  fontSize: "11px",
                  color: "#DAF1DE",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-1.5">
          {EXPENSE_DATA.map((item) => (
            <div key={item.name} className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 text-slate-300">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                {item.name}
              </span>
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[#8EB69B]">
                {item.value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
