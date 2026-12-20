export interface ResumeExperience {
  role: string;
  company: string;
  period: string;
  bullets: string;
}

export interface ResumeProject {
  title: string;
  description: string;
}

export interface ResumeEducation {
  institution: string;
  degree: string;
  period: string;
}

export interface ResumeData {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  summary: string;
  experiences: ResumeExperience[];
  skillsProgramming: string;
  skillsMl: string;
  skillsEngineering: string;
  skillsSoft: string;
  projects: ResumeProject[];
  education: ResumeEducation;
}

export interface ResumeSubmission {
  id: string;
  createdAt: string;
  data: ResumeData;
}

export const EMPTY_RESUME_DATA: ResumeData = {
  fullName: "",
  title: "",
  email: "",
  phone: "",
  location: "",
  linkedin: "",
  summary: "",
  experiences: [
    {
      role: "",
      company: "",
      period: "",
      bullets: "",
    },
  ],
  skillsProgramming: "",
  skillsMl: "",
  skillsEngineering: "",
  skillsSoft: "",
  projects: [
    {
      title: "",
      description: "",
    },
  ],
  education: {
    institution: "",
    degree: "",
    period: "",
  },
};

export const SAMPLE_RESUME_PLACEHOLDER: ResumeData = {
  fullName: "Aarav Sharma",
  title: "Project Coordinator | Operations & Analytics",
  email: "aarav.sharma@example.com",
  phone: "+91 98765 43210",
  location: "New Delhi, India",
  linkedin: "https://linkedin.com/in/aarav-sharma",
  summary:
    "Detail-oriented professional experienced in project planning, stakeholder communication, reporting, and process improvement. Passionate about solving real-world problems and delivering measurable results across teams.",
  experiences: [
    {
      role: "Operations Associate",
      company: "Horizon Solutions Pvt Ltd",
      period: "Jan 2025 – Present",
      bullets:
        "Coordinated cross-functional projects and kept deliverables on schedule.\nPrepared weekly performance reports and tracked key operational metrics.\nImproved team documentation and client onboarding workflows.",
    },
  ],
  skillsProgramming: "Project Management, Reporting, Research, Data Analysis",
  skillsMl: "Operations, Budgeting, Process Improvement, Client Relations",
  skillsEngineering: "Microsoft Excel, PowerPoint, Google Workspace, Notion, Slack",
  skillsSoft: "Communication, Problem Solving, Leadership, Team Collaboration",
  projects: [
    {
      title: "Workflow Improvement Initiative",
      description:
        "Streamlined team reporting and task tracking templates to reduce weekly preparation time and improve clarity.",
    },
  ],
  education: {
    institution: "University Name",
    degree: "Bachelor's Degree (e.g. B.Tech / B.Com / B.Sc / B.A.)",
    period: "2022 – 2026",
  },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateResumeData(raw: unknown): {
  valid: boolean;
  error?: string;
  data?: ResumeData;
} {
  if (!raw || typeof raw !== "object") {
    return { valid: false, error: "Invalid resume payload." };
  }
  const obj = raw as Record<string, unknown>;
  const str = (v: unknown, max = 4000) =>
    typeof v === "string" ? v.trim().slice(0, max) : "";

  const fullName = str(obj.fullName, 120);
  const title = str(obj.title, 150);
  const email = str(obj.email, 160);
  const phone = str(obj.phone, 50);

  if (fullName.length < 2) {
    return { valid: false, error: "Full name is required (at least 2 characters)." };
  }
  if (!title) {
    return { valid: false, error: "Professional title is required." };
  }
  if (!EMAIL_RE.test(email)) {
    return { valid: false, error: "Please enter a valid email address." };
  }

  const rawExps = Array.isArray(obj.experiences) ? obj.experiences.slice(0, 8) : [];
  const experiences: ResumeExperience[] = rawExps
    .map((e) => {
      const item = (e || {}) as Record<string, unknown>;
      return {
        role: str(item.role, 120),
        company: str(item.company, 120),
        period: str(item.period, 80),
        bullets: str(item.bullets, 2000),
      };
    })
    .filter((e) => e.role || e.company || e.bullets);

  const rawProjects = Array.isArray(obj.projects) ? obj.projects.slice(0, 10) : [];
  const projects: ResumeProject[] = rawProjects
    .map((p) => {
      const item = (p || {}) as Record<string, unknown>;
      return {
        title: str(item.title, 140),
        description: str(item.description, 1000),
      };
    })
    .filter((p) => p.title || p.description);

  const rawEdu = (obj.education || {}) as Record<string, unknown>;

  return {
    valid: true,
    data: {
      fullName,
      title,
      email,
      phone,
      location: str(obj.location, 120),
      linkedin: str(obj.linkedin, 240),
      summary: str(obj.summary, 1500),
      experiences,
      skillsProgramming: str(obj.skillsProgramming, 600),
      skillsMl: str(obj.skillsMl, 600),
      skillsEngineering: str(obj.skillsEngineering, 600),
      skillsSoft: str(obj.skillsSoft, 600),
      projects,
      education: {
        institution: str(rawEdu.institution, 160),
        degree: str(rawEdu.degree, 160),
        period: str(rawEdu.period, 80),
      },
    },
  };
}
