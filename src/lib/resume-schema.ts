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
  title: "Data Scientist | AI/ML Engineer",
  email: "aarav.sharma@example.com",
  phone: "+91 98765 43210",
  location: "New Delhi, India",
  linkedin: "https://linkedin.com/in/aarav-sharma",
  summary:
    "Data Scientist and Machine Learning Engineer experienced in predictive modeling, feature engineering, and building scalable Python-based analytics pipelines and REST APIs.",
  experiences: [
    {
      role: "ML Engineer Intern",
      company: "Tech Analytics Lab",
      period: "Jan 2026 – Present",
      bullets:
        "Built predictive classification models using Python and Scikit-learn.\nDeveloped FastAPI endpoints integrated with PostgreSQL and MongoDB.\nAutomated reporting workflows and improved preprocessing reliability.",
    },
  ],
  skillsProgramming: "Python, Pandas, NumPy, SQL, MongoDB, Power BI, Excel",
  skillsMl: "Machine Learning, Scikit-learn, Regression, Classification, NLP, PCA",
  skillsEngineering: "FastAPI, Docker, Git, GitHub, Jupyter Notebook, HTML, CSS",
  skillsSoft: "Problem Solving, Analytical Thinking, Communication, Teamwork",
  projects: [
    {
      title: "AI Document Search Assistant",
      description:
        "Built a semantic search and summarization pipeline using Python, embeddings, and FastAPI.",
    },
  ],
  education: {
    institution: "University Name",
    degree: "B.Tech in Computer Science",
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
