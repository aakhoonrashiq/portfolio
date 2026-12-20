import { jsPDF } from "jspdf";
import type { ResumeData } from "./resume-schema";

/**
 * Generates an ATS-friendly PDF matching Rashiq Ashfaq's clean resume layout:
 * Bold centered header, contact line, crisp horizontal dividers, and structured sections.
 */
export function downloadResumePdf(data: ResumeData) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 46;
  const contentWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 48;

  let y = 52;

  const ensureSpace = (needed: number) => {
    if (y + needed > bottomLimit) {
      doc.addPage();
      y = 48;
    }
  };

  const drawSectionHeader = (title: string) => {
    ensureSpace(34);
    y += 8;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(25, 25, 28);
    doc.text(title.toUpperCase(), marginX, y);
    y += 5;
    doc.setDrawColor(60, 60, 68);
    doc.setLineWidth(0.9);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 14;
  };

  const drawWrapped = (
    text: string,
    opts?: {
      size?: number;
      style?: "normal" | "bold" | "italic";
      color?: [number, number, number];
      indent?: number;
      lineGap?: number;
    }
  ) => {
    const size = opts?.size ?? 9.5;
    const style = opts?.style ?? "normal";
    const color = opts?.color ?? [45, 45, 52];
    const indent = opts?.indent ?? 0;
    const lineGap = opts?.lineGap ?? 13;

    doc.setFont("helvetica", style);
    doc.setFontSize(size);
    doc.setTextColor(...color);

    const lines = doc.splitTextToSize(text, contentWidth - indent);
    for (const line of lines) {
      ensureSpace(lineGap);
      doc.text(line, marginX + indent, y);
      y += lineGap;
    }
  };

  // --- HEADER ---
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(17, 24, 39);
  doc.text(data.fullName.toUpperCase(), pageWidth / 2, y, { align: "center" });
  y += 18;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11.5);
  doc.setTextColor(55, 65, 81);
  doc.text(data.title, pageWidth / 2, y, { align: "center" });
  y += 15;

  const contactParts = [
    data.phone,
    data.email,
    data.location,
  ].filter(Boolean);

  if (contactParts.length > 0) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(75, 85, 99);
    doc.text(contactParts.join("   |   "), pageWidth / 2, y, {
      align: "center",
    });
    y += 13;
  }

  if (data.linkedin) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(37, 99, 235);
    doc.text(data.linkedin, pageWidth / 2, y, { align: "center" });
    y += 12;
  }

  // --- ABOUT ME ---
  if (data.summary.trim()) {
    drawSectionHeader("About Me");
    drawWrapped(data.summary.trim(), { size: 9.5, lineGap: 13.5 });
    y += 4;
  }

  // --- WORK EXPERIENCE ---
  if (data.experiences.length > 0) {
    drawSectionHeader("Work Experience");
    for (const exp of data.experiences) {
      ensureSpace(32);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(17, 24, 39);
      doc.text(exp.role || "Role", marginX, y);
      y += 13;

      const subline = [exp.company, exp.period].filter(Boolean).join("  |  ");
      if (subline) {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(9.2);
        doc.setTextColor(55, 65, 81);
        doc.text(subline, marginX, y);
        y += 13;
      }

      const bulletLines = exp.bullets
        .split("\n")
        .map((l) => l.replace(/^[-•*]\s*/, "").trim())
        .filter(Boolean);

      for (const b of bulletLines) {
        ensureSpace(13);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9.2);
        doc.setTextColor(45, 45, 52);
        doc.text("•", marginX + 4, y);
        const wrapped = doc.splitTextToSize(b, contentWidth - 16);
        for (let i = 0; i < wrapped.length; i++) {
          ensureSpace(12.5);
          doc.text(wrapped[i], marginX + 14, y);
          y += 12.5;
        }
      }
      y += 6;
    }
  }

  // --- SKILLS ---
  const skillGroups = [
    { label: "Core Skills", value: data.skillsProgramming },
    { label: "Technical / Domain Skills", value: data.skillsMl },
    { label: "Tools & Software", value: data.skillsEngineering },
    { label: "Soft Skills", value: data.skillsSoft },
  ].filter((g) => g.value.trim());

  if (skillGroups.length > 0) {
    drawSectionHeader("Skills");
    for (const group of skillGroups) {
      drawWrapped(`${group.label}: ${group.value.trim()}`, {
        size: 9.2,
        lineGap: 13,
      });
      y += 2;
    }
  }

  // --- PROJECTS & ACHIEVEMENTS ---
  if (data.projects.length > 0) {
    drawSectionHeader("Projects & Achievements");
    for (const proj of data.projects) {
      ensureSpace(26);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.6);
      doc.setTextColor(17, 24, 39);
      doc.text(`• ${proj.title || "Project"}`, marginX, y);
      y += 12.5;

      if (proj.description.trim()) {
        drawWrapped(proj.description.trim(), {
          size: 9.1,
          indent: 10,
          lineGap: 12.5,
        });
      }
      y += 4;
    }
  }

  // --- EDUCATION ---
  if (
    data.education.institution.trim() ||
    data.education.degree.trim() ||
    data.education.period.trim()
  ) {
    drawSectionHeader("Education");
    const eduTop = [data.education.institution, data.education.period]
      .filter(Boolean)
      .join("  |  ");
    if (eduTop) {
      drawWrapped(eduTop, {
        size: 9.5,
        style: "normal",
        color: [75, 85, 99],
        lineGap: 13,
      });
    }
    if (data.education.degree.trim()) {
      drawWrapped(data.education.degree.trim(), {
        size: 10.5,
        style: "bold",
        color: [17, 24, 39],
        lineGap: 14,
      });
    }
  }

  const safeName = data.fullName
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, "_")
    .replace(/^_+|_+$/g, "");
  doc.save(`${safeName || "Resume"}_Resume.pdf`);
}
