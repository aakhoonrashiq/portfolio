import { jsPDF } from "jspdf";
import {
  AlignmentType,
  BorderStyle,
  Document,
  Packer,
  Paragraph,
  TextRun,
} from "docx";
import defaultResumeJson from "@/data/resume.json";

export type ResumeTemplate = "classic" | "modern" | "compact";

export interface ResumeExperienceEntry {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export interface ResumeProjectEntry {
  title: string;
  description: string;
  tags: string[];
}

export interface ResumeSkillGroup {
  group: string;
  items: string[];
}

export interface StructuredResume {
  name: string;
  title: string;
  phone: string;
  email: string;
  location: string;
  linkedin: string;
  github: string;
  about: string;
  experience: ResumeExperienceEntry[];
  projects: ResumeProjectEntry[];
  skills: ResumeSkillGroup[];
  education: {
    degree: string;
    institution: string;
    period: string;
  };
}

export const DEFAULT_RESUME: StructuredResume = defaultResumeJson as StructuredResume;

export function safeFileStem(name: string): string {
  const cleaned = name
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return cleaned || "Rashiq_Ashfaq";
}

/**
 * Generates a real text-selectable, multi-page safe A4 PDF resume
 * matching Classic, Modern (#e8553a accent), or Compact templates.
 */
export function exportResumeToPdf(
  data: StructuredResume,
  options?: { template?: ResumeTemplate; fontSize?: number }
) {
  const template: ResumeTemplate = options?.template ?? "classic";
  const baseSize = options?.fontSize ?? (template === "compact" ? 8.8 : 9.5);
  const accentRgb: [number, number, number] =
    template === "modern" ? [232, 85, 58] : [20, 20, 24];

  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = template === "compact" ? 38 : 44; // ~15mm A4 margins
  const contentWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 42;
  const lineHeight = baseSize * (template === "compact" ? 1.32 : 1.42);

  let y = template === "compact" ? 42 : 48;

  const ensureSpace = (needed: number) => {
    if (y + needed > bottomLimit) {
      doc.addPage();
      y = 44;
    }
  };

  const sectionHeading = (title: string) => {
    // Keep heading with at least 2 lines of content below it (no orphaned headings)
    ensureSpace(46);
    y += template === "compact" ? 7 : 10;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(baseSize + 1.1);
    doc.setTextColor(...accentRgb);
    doc.text(title.toUpperCase(), marginX, y);
    y += 4;
    doc.setDrawColor(...accentRgb);
    doc.setLineWidth(template === "modern" ? 1.1 : 0.75);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += lineHeight;
  };

  const writeWrapped = (
    text: string,
    opts?: {
      size?: number;
      style?: "normal" | "bold";
      color?: [number, number, number];
      indent?: number;
    }
  ) => {
    const size = opts?.size ?? baseSize;
    const style = opts?.style ?? "normal";
    const color = opts?.color ?? [32, 32, 36];
    const indent = opts?.indent ?? 0;

    doc.setFont("helvetica", style);
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, contentWidth - indent);
    const gap = size * (template === "compact" ? 1.32 : 1.4);
    for (const line of lines) {
      ensureSpace(gap);
      doc.text(line, marginX + indent, y);
      y += gap;
    }
  };

  // Header
  doc.setFont("helvetica", "bold");
  doc.setFontSize(template === "compact" ? 18 : 22);
  doc.setTextColor(12, 12, 14);
  doc.text(data.name.toUpperCase(), pageWidth / 2, y, { align: "center" });
  y += template === "compact" ? 15 : 18;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(baseSize + 1.3);
  doc.setTextColor(...accentRgb);
  doc.text(data.title, pageWidth / 2, y, { align: "center" });
  y += 14;

  const contact = [data.phone, data.email, data.location].filter(Boolean).join("  |  ");
  if (contact) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(baseSize - 0.5);
    doc.setTextColor(75, 75, 82);
    doc.text(contact, pageWidth / 2, y, { align: "center" });
    y += 12;
  }

  const links = [data.linkedin, data.github].filter(Boolean).join("  |  ");
  if (links) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(baseSize - 1);
    doc.setTextColor(65, 65, 72);
    doc.text(links, pageWidth / 2, y, { align: "center" });
    y += 10;
  }

  // About Me
  if (data.about.trim()) {
    sectionHeading("About Me");
    writeWrapped(data.about.trim());
  }

  // Work Experience
  if (data.experience.length > 0) {
    sectionHeading("Work Experience");
    for (const exp of data.experience) {
      if (!exp.role && !exp.company) continue;
      // Avoid orphaned job headers
      ensureSpace(lineHeight * 3);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(baseSize + 0.3);
      doc.setTextColor(15, 15, 18);
      doc.text(`${exp.role}${exp.company ? ` — ${exp.company}` : ""}`, marginX, y);
      if (exp.period) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(baseSize - 0.5);
        doc.setTextColor(82, 82, 90);
        doc.text(exp.period, pageWidth - marginX, y, { align: "right" });
      }
      y += lineHeight;

      for (const bullet of exp.bullets.filter((b) => b.trim())) {
        const wrapped = doc.splitTextToSize(bullet.trim(), contentWidth - 14);
        // Keep a single bullet together on the same page
        ensureSpace(wrapped.length * (baseSize * 1.36) + 2);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(baseSize);
        doc.setTextColor(32, 32, 36);
        doc.text("•", marginX + 3, y);
        for (const line of wrapped) {
          doc.text(line, marginX + 13, y);
          y += baseSize * (template === "compact" ? 1.28 : 1.36);
        }
      }
      y += template === "compact" ? 3 : 5;
    }
  }

  // Projects
  if (data.projects.length > 0) {
    sectionHeading("Projects");
    for (const proj of data.projects) {
      if (!proj.title && !proj.description) continue;
      const descLines = doc.splitTextToSize(
        `${proj.description}${proj.tags.length ? ` (${proj.tags.join(", ")})` : ""}`,
        contentWidth - 10
      );
      ensureSpace(lineHeight + descLines.length * (baseSize * 1.34));
      writeWrapped(`• ${proj.title}`, { style: "bold", color: [15, 15, 18] });
      if (proj.description || proj.tags.length) {
        writeWrapped(
          `${proj.description}${proj.tags.length ? ` [${proj.tags.join(", ")}]` : ""}`,
          { indent: 10, color: [48, 48, 54] }
        );
      }
      y += template === "compact" ? 2 : 3;
    }
  }

  // Skills
  if (data.skills.some((s) => s.items.length > 0)) {
    sectionHeading("Skills");
    for (const group of data.skills) {
      if (!group.items.length) continue;
      writeWrapped(`${group.group}: ${group.items.join(", ")}`, {
        size: baseSize - 0.1,
      });
      y += 2;
    }
  }

  // Education
  if (data.education.degree || data.education.institution) {
    sectionHeading("Education");
    writeWrapped(
      `${data.education.degree}${data.education.institution ? ` — ${data.education.institution}` : ""}${data.education.period ? ` (${data.education.period})` : ""}`,
      { style: "bold", color: [15, 15, 18] }
    );
  }

  doc.save(`${safeFileStem(data.name)}_Resume.pdf`);
}

/**
 * Generates a real Microsoft Word (.docx) resume matching the same ATS-friendly structure.
 */
export async function exportResumeToDocx(
  data: StructuredResume,
  options?: { template?: ResumeTemplate }
) {
  const accentHex = options?.template === "modern" ? "E8553A" : "18181B";

  const makeHeading = (text: string) =>
    new Paragraph({
      spacing: { before: 180, after: 80 },
      keepNext: true,
      border: {
        bottom: { style: BorderStyle.SINGLE, size: 6, color: accentHex },
      },
      children: [
        new TextRun({
          text: text.toUpperCase(),
          bold: true,
          size: 21,
          color: accentHex,
          font: "Calibri",
        }),
      ],
    });

  const children: Paragraph[] = [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: data.name.toUpperCase(),
          bold: true,
          size: 36,
          color: "0B0B0D",
          font: "Calibri",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: data.title,
          bold: true,
          size: 22,
          color: accentHex,
          font: "Calibri",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 100 },
      children: [
        new TextRun({
          text: [data.phone, data.email, data.location, data.linkedin, data.github]
            .filter(Boolean)
            .join("  |  "),
          size: 18,
          color: "4B4B52",
          font: "Calibri",
        }),
      ],
    }),
  ];

  if (data.about.trim()) {
    children.push(
      makeHeading("About Me"),
      new Paragraph({
        spacing: { after: 80 },
        children: [
          new TextRun({ text: data.about.trim(), size: 20, font: "Calibri" }),
        ],
      })
    );
  }

  if (data.experience.length > 0) {
    children.push(makeHeading("Work Experience"));
    for (const exp of data.experience) {
      children.push(
        new Paragraph({
          spacing: { before: 80, after: 40 },
          keepNext: true,
          children: [
            new TextRun({
              text: `${exp.role} — ${exp.company}`,
              bold: true,
              size: 21,
              font: "Calibri",
            }),
            new TextRun({
              text: exp.period ? `   (${exp.period})` : "",
              italics: true,
              size: 19,
              color: "55555E",
              font: "Calibri",
            }),
          ],
        })
      );
      for (const b of exp.bullets.filter((x) => x.trim())) {
        children.push(
          new Paragraph({
            bullet: { level: 0 },
            spacing: { after: 30 },
            children: [
              new TextRun({ text: b.trim(), size: 19, font: "Calibri" }),
            ],
          })
        );
      }
    }
  }

  if (data.projects.length > 0) {
    children.push(makeHeading("Projects"));
    for (const proj of data.projects) {
      children.push(
        new Paragraph({
          spacing: { before: 60, after: 20 },
          keepNext: true,
          children: [
            new TextRun({
              text: proj.title,
              bold: true,
              size: 20,
              font: "Calibri",
            }),
            new TextRun({
              text: proj.tags.length ? `  [${proj.tags.join(", ")}]` : "",
              size: 18,
              color: "55555E",
              font: "Calibri",
            }),
          ],
        }),
        new Paragraph({
          spacing: { after: 40 },
          children: [
            new TextRun({ text: proj.description, size: 19, font: "Calibri" }),
          ],
        })
      );
    }
  }

  if (data.skills.some((s) => s.items.length > 0)) {
    children.push(makeHeading("Skills"));
    for (const g of data.skills) {
      if (!g.items.length) continue;
      children.push(
        new Paragraph({
          spacing: { after: 40 },
          children: [
            new TextRun({
              text: `${g.group}: `,
              bold: true,
              size: 19,
              font: "Calibri",
            }),
            new TextRun({
              text: g.items.join(", "),
              size: 19,
              font: "Calibri",
            }),
          ],
        })
      );
    }
  }

  if (data.education.degree || data.education.institution) {
    children.push(
      makeHeading("Education"),
      new Paragraph({
        spacing: { after: 40 },
        children: [
          new TextRun({
            text: `${data.education.degree} — ${data.education.institution}`,
            bold: true,
            size: 20,
            font: "Calibri",
          }),
          new TextRun({
            text: data.education.period ? ` (${data.education.period})` : "",
            size: 19,
            color: "55555E",
            font: "Calibri",
          }),
        ],
      })
    );
  }

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 720, bottom: 720, left: 720, right: 720 },
          },
        },
        children,
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${safeFileStem(data.name)}_Resume.docx`;
  a.click();
  URL.revokeObjectURL(url);
}
