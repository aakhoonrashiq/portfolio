"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mic,
  BarChart3,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  ShieldAlert,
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

function DemoLabel({ text = "Illustrative Demo" }: { text?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] text-[#777777]">
      <span className="h-1 w-1 rounded-full bg-[#C83E37]" />
      {text}
    </span>
  );
}

/* 01 — AI-Powered Voice Receptionist */
const VOICE_DOMAINS = {
  Healthcare: {
    user: "Need to reschedule my appointment to Friday morning.",
    ai: "Thursday 3:00 PM found. Friday 10:30 AM is available — confirm?",
    meta: "intent: reschedule_appointment  /  store: mongodb",
  },
  Education: {
    user: "When does the next Python & AI orientation start?",
    ai: "Orientation begins Monday at 11:00 AM. Shall I reserve your seat?",
    meta: "intent: course_inquiry  /  memory: active",
  },
  Wholesale: {
    user: "Status check on bulk order #WH-482?",
    ai: "Order #WH-482 is packed and scheduled for dispatch tomorrow morning.",
    meta: "intent: order_status  /  api: fastapi",
  },
} as const;

export function VoiceReceptionistPreview() {
  const [domain, setDomain] = useState<keyof typeof VOICE_DOMAINS>("Healthcare");
  const current = VOICE_DOMAINS[domain];
  const bars = [12, 24, 42, 20, 52, 34, 18, 46, 56, 28, 38, 22, 48, 30, 16, 40, 24, 14];

  return (
    <div className="surface-panel p-6 sm:p-8 flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F2F0EC]/10 pb-4">
        <div className="flex items-center gap-2.5 text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] text-[#F2F0EC]">
          <Mic className="h-3.5 w-3.5 text-[#C83E37]" />
          Acoustic Pipeline
        </div>
        <DemoLabel />
      </div>

      {/* Domain selector */}
      <div className="flex flex-wrap gap-2">
        {(Object.keys(VOICE_DOMAINS) as Array<keyof typeof VOICE_DOMAINS>).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDomain(d)}
            className={`px-3 py-1 text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
              domain === d
                ? "border-[#C83E37] bg-[#C83E37]/15 text-[#F2F0EC]"
                : "border-[#F2F0EC]/12 text-[#777777] hover:text-[#F2F0EC]"
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Sculpted industrial audio waveform */}
      <div className="relative flex items-center justify-center gap-[5px] py-8 border border-[#F2F0EC]/8 bg-[#0B0B0B]">
        {bars.map((h, i) => (
          <motion.span
            key={i}
            animate={{
              height: [Math.max(10, h * 0.35), h, Math.max(10, h * 0.35)],
            }}
            transition={{
              duration: 1.4 + (i % 4) * 0.22,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.05,
            }}
            className={`w-[3px] ${
              i === 8 || i === 9 ? "bg-[#C83E37]" : "bg-[#F2F0EC]/75"
            }`}
          />
        ))}
      </div>

      {/* Transcript exchange */}
      <div className="space-y-3 text-xs sm:text-sm">
        <div className="border-l-2 border-[#F2F0EC]/25 pl-4 py-1 text-[#A5A5A5]">
          <span className="block text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-widest text-[#777777] mb-1">
            Caller
          </span>
          {current.user}
        </div>
        <div className="border-l-2 border-[#C83E37] pl-4 py-1 text-[#F2F0EC]">
          <span className="block text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-widest text-[#C83E37] mb-1">
            AI Receptionist
          </span>
          {current.ai}
        </div>
      </div>

      <p className="text-[10px] font-[family-name:var(--font-jetbrains-mono)] text-[#777777] border-t border-[#F2F0EC]/10 pt-3">
        {current.meta}
      </p>
    </div>
  );
}

/* 02 — AI-Powered Chart Generation & Description APIs */
const QUERY_PRESETS = [
  {
    id: "trend",
    query: "Show monthly metric trend Q1–Q2",
    insight: "Illustrative summary: Steady upward progression from Jan to Jun in sample dataset.",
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
    id: "mix",
    query: "Compare queries by endpoint",
    insight: "Illustrative summary: SQL retrieval and chart specs lead total sample API volume.",
    data: [
      { label: "SQL", value: 78 },
      { label: "Chart", value: 64 },
      { label: "Text", value: 52 },
      { label: "Druid", value: 45 },
    ],
  },
];

export function ChartApisPreview() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [chartType, setChartType] = useState<"bar" | "line">("bar");
  const preset = QUERY_PRESETS[presetIdx];

  return (
    <div className="surface-panel p-6 sm:p-8 flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F2F0EC]/10 pb-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setChartType("bar")}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider border cursor-pointer ${
              chartType === "bar"
                ? "border-[#C83E37] bg-[#C83E37]/15 text-[#F2F0EC]"
                : "border-[#F2F0EC]/12 text-[#777777]"
            }`}
          >
            <BarChart3 className="h-3 w-3" /> Bar
          </button>
          <button
            type="button"
            onClick={() => setChartType("line")}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider border cursor-pointer ${
              chartType === "line"
                ? "border-[#C83E37] bg-[#C83E37]/15 text-[#F2F0EC]"
                : "border-[#F2F0EC]/12 text-[#777777]"
            }`}
          >
            <TrendingUp className="h-3 w-3" /> Line
          </button>
        </div>
        <DemoLabel />
      </div>

      <div className="flex flex-wrap gap-2">
        {QUERY_PRESETS.map((q, idx) => (
          <button
            key={q.id}
            type="button"
            onClick={() => setPresetIdx(idx)}
            className={`px-3 py-1.5 text-[11px] font-[family-name:var(--font-jetbrains-mono)] border transition-colors cursor-pointer ${
              presetIdx === idx
                ? "border-[#F2F0EC]/45 bg-[#0B0B0B] text-[#F2F0EC]"
                : "border-[#F2F0EC]/10 text-[#777777] hover:text-[#F2F0EC]"
            }`}
          >
            &quot;{q.query}&quot;
          </button>
        ))}
      </div>

      <div className="h-52 w-full border border-[#F2F0EC]/8 bg-[#0B0B0B] p-3">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === "bar" ? (
            <BarChart data={preset.data}>
              <CartesianGrid strokeDasharray="2 4" stroke="rgba(242,240,236,0.08)" />
              <XAxis dataKey="label" tick={{ fill: "#777777", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#777777", fontSize: 10 }} axisLine={false} tickLine={false} width={28} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#141414",
                  border: "1px solid rgba(242,240,236,0.2)",
                  fontSize: "11px",
                  color: "#F2F0EC",
                }}
              />
              <Bar dataKey="value" fill="#F2F0EC" radius={[0, 0, 0, 0]} />
            </BarChart>
          ) : (
            <LineChart data={preset.data}>
              <CartesianGrid strokeDasharray="2 4" stroke="rgba(242,240,236,0.08)" />
              <XAxis dataKey="label" tick={{ fill: "#777777", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#777777", fontSize: 10 }} axisLine={false} tickLine={false} width={28} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#141414",
                  border: "1px solid rgba(242,240,236,0.2)",
                  fontSize: "11px",
                  color: "#F2F0EC",
                }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#F2F0EC"
                strokeWidth={2}
                dot={{ fill: "#C83E37", r: 4, strokeWidth: 0 }}
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      <p className="border-l-2 border-[#C83E37] pl-3.5 text-xs text-[#A5A5A5] leading-relaxed">
        {preset.insight}
      </p>
    </div>
  );
}

/* 03 — AI-Based Resume Screening System */
const SAMPLE_CANDIDATES = [
  { rank: "01", label: "Candidate A", tier: "High Match", fill: "88%", tags: ["Python", "SQL", "ML"] },
  { rank: "02", label: "Candidate B", tier: "Strong Match", fill: "74%", tags: ["Python", "NLP", "Pandas"] },
  { rank: "03", label: "Candidate C", tier: "Partial Match", fill: "52%", tags: ["SQL", "Excel"] },
];

export function ResumeScreeningPreview() {
  return (
    <div className="surface-panel p-6 sm:p-8 flex flex-col gap-5">
      <div className="flex items-center justify-between border-b border-[#F2F0EC]/10 pb-4">
        <span className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] text-[#F2F0EC]">
          NLP Ranking Output
        </span>
        <DemoLabel />
      </div>

      <div className="space-y-4">
        {SAMPLE_CANDIDATES.map((c, idx) => (
          <div key={c.rank} className="space-y-2 pb-4 border-b last:border-b-0 border-[#F2F0EC]/8">
            <div className="flex items-center justify-between text-xs">
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[#F2F0EC]">
                <span className="text-[#C83E37] mr-2">{c.rank}</span>
                {c.label}
              </span>
              <span className="text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-[#A5A5A5]">
                {c.tier}
              </span>
            </div>
            <div className="h-[2px] w-full bg-[#F2F0EC]/10">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: c.fill }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.1 }}
                className={`h-full ${idx === 0 ? "bg-[#C83E37]" : "bg-[#F2F0EC]/70"}`}
              />
            </div>
            <div className="flex flex-wrap gap-2 text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-[#777777]">
              {c.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 04 — Fake Review Detection Model */
const SAMPLE_REVIEWS = [
  {
    text: "Battery lasts two days under normal use and the screen reads clearly outdoors. Packaging arrived intact.",
    verdict: "Genuine",
    suspicious: false,
    note: "Balanced product-specific phrasing",
  },
  {
    text: "BEST PRODUCT EVER!! Buy now!! Miracle item, everyone must order 5 today!!!",
    verdict: "Flagged Suspicious",
    suspicious: true,
    note: "Excessive exclamation and promotional cues",
  },
];

export function FakeReviewPreview() {
  const [idx, setIdx] = useState(0);
  const current = SAMPLE_REVIEWS[idx];

  return (
    <div className="surface-panel p-6 sm:p-8 flex flex-col gap-5">
      <div className="flex items-center justify-between border-b border-[#F2F0EC]/10 pb-4">
        <span className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] text-[#F2F0EC]">
          TF-IDF + Logistic Classifier
        </span>
        <DemoLabel />
      </div>

      <div className="flex gap-2">
        {SAMPLE_REVIEWS.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIdx(i)}
            className={`px-3 py-1 text-[10px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.18em] border cursor-pointer ${
              idx === i
                ? "border-[#C83E37] bg-[#C83E37]/15 text-[#F2F0EC]"
                : "border-[#F2F0EC]/12 text-[#777777]"
            }`}
          >
            Sample 0{i + 1}
          </button>
        ))}
      </div>

      <p className="border border-[#F2F0EC]/8 bg-[#0B0B0B] p-4 text-sm leading-relaxed text-[#F2F0EC]/90">
        &quot;{current.text}&quot;
      </p>

      <div className="flex items-start gap-3 border-l-2 pl-4 py-1 border-[#C83E37]">
        {current.suspicious ? (
          <ShieldAlert className="h-4 w-4 text-[#C83E37] shrink-0 mt-0.5" />
        ) : (
          <ShieldCheck className="h-4 w-4 text-[#F2F0EC] shrink-0 mt-0.5" />
        )}
        <div className="text-xs">
          <p className="font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-wider text-[#F2F0EC]">
            {current.verdict}
          </p>
          <p className="text-[#A5A5A5] mt-0.5">{current.note}</p>
        </div>
      </div>
    </div>
  );
}

/* 05 — Web Scraping Project */
export function WebScraperPreview() {
  const stages = [
    { step: "01", label: "Fetch HTML", tool: "Requests" },
    { step: "02", label: "Parse DOM", tool: "BeautifulSoup" },
    { step: "03", label: "Clean Dataset", tool: "Structured Output" },
  ];

  return (
    <div className="surface-panel p-6 sm:p-8 flex flex-col gap-6">
      <div className="flex items-center justify-between border-b border-[#F2F0EC]/10 pb-4">
        <span className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] text-[#F2F0EC]">
          Extraction Schematic
        </span>
        <DemoLabel text="Architecture" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
        {stages.map((s, i) => (
          <div key={s.step} className="relative border border-[#F2F0EC]/10 bg-[#0B0B0B] p-4">
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-[#C83E37]">
              {s.step}
            </span>
            <p className="mt-2 font-[family-name:var(--font-space-grotesk)] text-sm font-semibold uppercase tracking-wide text-[#F2F0EC]">
              {s.label}
            </p>
            <p className="text-xs text-[#777777] mt-0.5">{s.tool}</p>
            {i < stages.length - 1 && (
              <ArrowRight className="hidden sm:block absolute -right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#777777] z-10" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* 06 — Expense Tracker */
const EXPENSE_DATA = [
  { name: "Housing", value: 40, color: "#F2F0EC" },
  { name: "Food", value: 34, color: "#8C8C8C" },
  { name: "Travel", value: 14, color: "#C83E37" },
  { name: "Other", value: 12, color: "#3A3A3A" },
];

export function ExpenseTrackerPreview() {
  return (
    <div className="surface-panel p-6 sm:p-8 flex flex-col gap-5">
      <div className="flex items-center justify-between border-b border-[#F2F0EC]/10 pb-4">
        <span className="text-[11px] font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.2em] text-[#F2F0EC]">
          Budget Allocation
        </span>
        <DemoLabel />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={EXPENSE_DATA}
                dataKey="value"
                innerRadius={38}
                outerRadius={62}
                paddingAngle={2}
              >
                {EXPENSE_DATA.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#141414",
                  border: "1px solid rgba(242,240,236,0.2)",
                  fontSize: "11px",
                  color: "#F2F0EC",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-3">
          {EXPENSE_DATA.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between border-b border-[#F2F0EC]/8 pb-2 text-xs"
            >
              <span className="flex items-center gap-2.5 text-[#A5A5A5]">
                <span
                  className="h-2.5 w-2.5"
                  style={{ backgroundColor: item.color }}
                />
                {item.name}
              </span>
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[#F2F0EC]">
                {item.value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
