export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location?: string;
  period: string;
  current?: boolean;
  domain: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  technologies: string[];
  category: "AI & LLMs" | "NLP & ML" | "Data & Python";
  featured?: boolean;
  previewType:
    | "voice-receptionist"
    | "chart-apis"
    | "resume-screening"
    | "fake-review"
    | "web-scraper"
    | "expense-tracker";
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillCategory {
  id: "programming" | "ml" | "engineering" | "soft";
  label: string;
  description: string;
  skills: {
    name: string;
    note: string;
  }[];
}

export const SITE_CONFIG = {
  name: "Rashiq Ashfaq",
  initials: "RA",
  title: "Rashiq Ashfaq | Data Scientist & AI/ML Engineer",
  role: "Data Scientist | AI/ML Engineer",
  description:
    "Portfolio of Rashiq Ashfaq — Data Scientist and AI/ML Engineer specializing in predictive modeling, machine learning pipelines, LLM-powered APIs, FastAPI, SQL, MongoDB, and data analytics.",
  headline: "Building Intelligent Solutions With Data & AI.",
  altHeadline: "Turning Data Into Intelligence. Building AI Into Reality.",
  heroDescription:
    "Passionate about machine learning, artificial intelligence, and developing scalable applications that turn ideas into real-world solutions.",
  email: "aakhoonrashiq@gmail.com",
  phone: "+91 8491830975",
  phoneHref: "tel:+918491830975",
  location: "Kashmir, India",
  linkedinUrl: "https://www.linkedin.com/in/rashiq-ashfaq-3b76b1253/",
  // Add your real GitHub profile URL here when ready (intentionally omitted to avoid fake links)
  githubUrl: "",
  resumePath: "/Rashiq_Ashfaq_Resume.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://rashiq-ashfaq-portfolio.vercel.app",
};

export const ABOUT_HIGHLIGHTS = [
  {
    title: "Machine Learning & Predictive Modeling",
    description:
      "Designing end-to-end supervised and unsupervised workflows — from data cleaning and feature engineering to model evaluation and cross-validation.",
    icon: "brain",
  },
  {
    title: "Artificial Intelligence & LLM Applications",
    description:
      "Building practical LLM-powered systems including natural-language chart generation APIs and multi-domain conversational AI assistants.",
    icon: "sparkles",
  },
  {
    title: "Data Analysis & Visualization",
    description:
      "Transforming raw datasets into structured insights through exploratory data analysis, SQL querying, Matplotlib, Power BI, and Excel.",
    icon: "chart",
  },
  {
    title: "Backend Development & REST APIs",
    description:
      "Developing reliable FastAPI services integrated with SQL, MongoDB, and Apache Druid for data-driven production applications.",
    icon: "server",
  },
  {
    title: "AI-Powered Automation",
    description:
      "Streamlining customer interactions, appointment workflows, resume ranking, and structured web data extraction with Python automation.",
    icon: "workflow",
  },
];

// Strictly derived from Rashiq Ashfaq's actual resume (no fabricated metrics)
export const VERIFIED_STATS = [
  { label: "Internships", value: "4", subtext: "AI/ML, Data Science, Web & Python" },
  { label: "Projects Listed", value: "6", subtext: "From Resume Portfolio" },
  { label: "Skill Tracks", value: "3+", subtext: "Data, ML, Engineering & Soft Skills" },
  { label: "B.Tech CS", value: "2026", subtext: "University of Kashmir (2021–2026)" },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "ai-iot-geeks",
    role: "AI/ML Intern",
    company: "AI IOT Geeks",
    period: "Apr 2026 – Present",
    current: true,
    domain: "AI / ML & LLM APIs",
    summary:
      "Developing machine learning models, FastAPI backend services, and LLM-powered analytics APIs integrated with SQL, MongoDB, and Apache Druid.",
    highlights: [
      "Developed machine learning models using Python, Pandas, NumPy, and Scikit-learn.",
      "Performed data preprocessing, exploratory data analysis, and feature engineering on datasets.",
      "Built and optimized predictive models to improve performance and accuracy.",
      "Developed REST APIs using FastAPI and integrated SQL and MongoDB databases.",
      "Developed FastAPI-based AI APIs for chart generation and description using LLMs, SQL, and Apache Druid.",
      "Collaborated with cross-functional teams to deliver scalable AI and data-driven solutions.",
      "Managed code and version control using Git and GitHub.",
    ],
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "FastAPI",
      "LLMs",
      "SQL",
      "MongoDB",
      "Apache Druid",
      "Git",
    ],
  },
  {
    id: "techboxx",
    role: "Data Science Intern",
    company: "Techboxx",
    period: "Oct 2025 – Apr 2026",
    domain: "Data Science & Predictive Modeling",
    summary:
      "Built end-to-end regression and classification models while training across Python, SQL, Power BI, Excel, and Docker.",
    highlights: [
      "Trained in Python, SQL, Machine Learning, Power BI, Excel, and Docker.",
      "Developed a car price prediction model using regression techniques.",
      "Built an email spam detection model using classification algorithms.",
      "Analyzed Kaggle datasets to solve real-world data science problems.",
      "Performed end-to-end data preprocessing, model training, and evaluation.",
    ],
    technologies: ["Python", "SQL", "Machine Learning", "Power BI", "Excel", "Docker"],
  },
  {
    id: "cetpa-web",
    role: "Web Development Intern",
    company: "Cetpa Infotech Pvt Ltd",
    location: "Noida",
    period: "Jan 2025",
    domain: "Frontend Web Development",
    summary:
      "Built clean, reusable web interfaces and strengthened foundational frontend skills through hands-on project work.",
    highlights: [
      "Strengthened web development skills using HTML, CSS, and JavaScript.",
      "Developed user-friendly interfaces with clean and reusable code.",
      "Worked on real-world web development projects to enhance practical experience.",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "cetpa-python",
    role: "Python Intern",
    company: "Cetpa Infotech Pvt Ltd",
    location: "Noida",
    period: "Jan 2024",
    domain: "Core Python Programming",
    summary:
      "Mastered Python fundamentals, object-oriented programming, data structures, and file handling via practical mini projects.",
    highlights: [
      "Learned Python fundamentals and core programming concepts.",
      "Worked with data structures, OOP, and file handling.",
      "Built Python mini projects to enhance programming skills.",
    ],
    technologies: ["Python", "OOP", "Data Structures", "File Handling"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "ai-voice-receptionist",
    title: "AI-Powered Voice Receptionist",
    subtitle: "Multi-Domain Automated Support System",
    description:
      "Developed a multi-domain AI receptionist using FastAPI and MongoDB for automated customer interactions across healthcare, education, and wholesale domains.",
    details: [
      "Implemented appointment booking, rescheduling, and cancellations across service domains.",
      "Built order management workflows with persistent conversation memory in MongoDB.",
      "Designed FastAPI orchestration endpoints supporting voice-based customer support interactions.",
    ],
    technologies: ["Python", "FastAPI", "MongoDB", "LLMs", "AI Automation"],
    category: "AI & LLMs",
    featured: true,
    previewType: "voice-receptionist",
  },
  {
    id: "ai-chart-apis",
    title: "AI-Powered Chart Generation & Description APIs",
    subtitle: "Natural Language to Visual Analytics",
    description:
      "Developed AI-powered APIs to generate dynamic charts from natural-language queries using LLMs and SQL, complete with automated insights.",
    details: [
      "Automated data retrieval from SQL and Apache Druid based on natural-language user questions.",
      "Generated structured chart configurations ready for frontend visualization libraries.",
      "Produced AI-based natural-language descriptions summarizing key patterns and takeaways.",
    ],
    technologies: ["Python", "FastAPI", "LLMs", "SQL", "Apache Druid"],
    category: "AI & LLMs",
    featured: true,
    previewType: "chart-apis",
  },
  {
    id: "resume-screening-system",
    title: "AI-Based Resume Screening System",
    subtitle: "NLP Candidate Matching Pipeline",
    description:
      "Engineered an NLP pipeline to analyze and rank resumes based on job descriptions using Python and machine learning logic.",
    details: [
      "Processed and normalized resume text against target job description requirements.",
      "Implemented Python ML ranking logic to surface relevant candidates efficiently.",
      "Designed structured scoring outputs to support faster recruitment screening.",
    ],
    technologies: ["Python", "NLP", "Machine Learning"],
    category: "NLP & ML",
    featured: true,
    previewType: "resume-screening",
  },
  {
    id: "fake-review-detection",
    title: "Fake Review Detection Model",
    subtitle: "TF-IDF & Logistic Regression Classifier",
    description:
      "Built a TF-IDF and Logistic Regression classifier to identify fake reviews with rigorous evaluation of classification performance.",
    details: [
      "Vectorized raw review text using TF-IDF feature extraction.",
      "Trained and tuned a Logistic Regression binary classification model.",
      "Evaluated classification performance with disciplined validation practices.",
    ],
    technologies: ["Python", "Scikit-learn", "TF-IDF", "Logistic Regression"],
    category: "NLP & ML",
    previewType: "fake-review",
  },
  {
    id: "web-scraping-project",
    title: "Web Scraping Project",
    subtitle: "Automated Dataset Extraction Pipeline",
    description:
      "Built a web scraper using Requests and BeautifulSoup to extract, parse, and clean structured datasets for downstream analysis.",
    details: [
      "Fetched target HTML pages reliably with Python Requests.",
      "Parsed DOM elements using BeautifulSoup to isolate structured fields.",
      "Cleaned extracted records into analysis-ready tabular datasets.",
    ],
    technologies: ["Python", "Requests", "BeautifulSoup"],
    category: "Data & Python",
    previewType: "web-scraper",
  },
  {
    id: "expense-tracker",
    title: "Expense Tracker",
    subtitle: "Budgeting & Reporting Application",
    description:
      "Developed a budgeting application with expense categorization and reporting to track spending habits clearly.",
    details: [
      "Categorized expenses systematically across everyday spending buckets.",
      "Generated clear summary reports to visualize budget allocation.",
      "Focused on practical usability and readable financial breakdowns.",
    ],
    technologies: ["Python", "Data Visualization"],
    category: "Data & Python",
    previewType: "expense-tracker",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    label: "Programming & Data",
    description: "Core languages, data wrangling, analytics, visualization, and databases.",
    skills: [
      { name: "Python", note: "Core Language" },
      { name: "Pandas", note: "Data Manipulation" },
      { name: "NumPy", note: "Numerical Computing" },
      { name: "Data Cleaning", note: "Preprocessing" },
      { name: "Feature Engineering", note: "Signal Creation" },
      { name: "EDA", note: "Exploratory Analysis" },
      { name: "Matplotlib", note: "Plotting Library" },
      { name: "Data Visualization", note: "Insight Storytelling" },
      { name: "Power BI", note: "BI Dashboards" },
      { name: "Excel (Advanced)", note: "Analytics & Reporting" },
      { name: "MySQL", note: "Relational DB" },
      { name: "MongoDB", note: "NoSQL Document DB" },
    ],
  },
  {
    id: "ml",
    label: "Machine Learning",
    description: "Modeling algorithms, validation discipline, and dimensionality reduction.",
    skills: [
      { name: "Machine Learning", note: "End-to-End Pipelines" },
      { name: "Scikit-learn", note: "ML Toolkit" },
      { name: "Supervised Learning", note: "Labeled Tasks" },
      { name: "Unsupervised Learning", note: "Pattern Discovery" },
      { name: "Regression", note: "Continuous Targets" },
      { name: "Classification", note: "Categorical Targets" },
      { name: "Clustering", note: "Grouping Data" },
      { name: "PCA", note: "Dimensionality Reduction" },
      { name: "Feature Selection", note: "Model Parsimony" },
      { name: "Model Evaluation", note: "Metrics & Analysis" },
      { name: "Cross Validation", note: "Generalization Checks" },
    ],
  },
  {
    id: "engineering",
    label: "Development & Engineering",
    description: "APIs, deployment tooling, version control, and developer environments.",
    skills: [
      { name: "FastAPI", note: "REST APIs" },
      { name: "Streamlit", note: "Data Apps" },
      { name: "Docker", note: "Containerization" },
      { name: "Git", note: "Version Control" },
      { name: "GitHub", note: "Collaboration" },
      { name: "GitHub Actions", note: "CI/CD Workflows" },
      { name: "Jupyter Notebook", note: "Experimentation" },
      { name: "Google Colab", note: "Cloud Notebooks" },
      { name: "VS Code", note: "IDE" },
      { name: "Anaconda", note: "Python Environments" },
      { name: "HTML", note: "Web Markup" },
      { name: "CSS", note: "Web Styling" },
    ],
  },
  {
    id: "soft",
    label: "Soft Skills",
    description: "Communication, collaboration, and analytical problem-solving strengths.",
    skills: [
      { name: "Problem Solving", note: "Core Strength" },
      { name: "Critical & Analytical Thinking", note: "Reasoning" },
      { name: "Communication", note: "Clarity" },
      { name: "Team Collaboration", note: "Cross-Functional" },
      { name: "Business Understanding", note: "Domain Alignment" },
      { name: "Presentation Skills", note: "Stakeholder Updates" },
    ],
  },
];

export const EDUCATION = {
  institution: "University of Kashmir",
  degree: "Bachelor of Technology (B.Tech) in Computer Science",
  period: "2021 – 2026",
  location: "Jammu & Kashmir, India",
  focusAreas: [
    "Computer Science Fundamentals",
    "Data Structures & Algorithms",
    "Machine Learning & AI",
    "Database Systems & Software Engineering",
  ],
};
