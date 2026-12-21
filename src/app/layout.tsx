import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/data";
import resumeData from "@/data/resume.json";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#4a4a4c",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${resumeData.name} | ${resumeData.title}`,
    template: `%s | ${resumeData.name}`,
  },
  description: resumeData.about,
  keywords: [
    resumeData.name,
    "Data Scientist",
    "AI/ML Engineer",
    "Machine Learning Engineer",
    "Python Developer",
    "FastAPI",
    "LLM Applications",
    "Kashmir",
    "Portfolio",
  ],
  authors: [{ name: resumeData.name }],
  creator: resumeData.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.siteUrl,
    title: `${resumeData.name} | ${resumeData.title}`,
    description: resumeData.about,
    siteName: resumeData.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${resumeData.name} | ${resumeData.title}`,
    description: resumeData.about,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: resumeData.name,
    jobTitle: resumeData.title,
    email: `mailto:${resumeData.email}`,
    telephone: resumeData.phone,
    url: SITE_CONFIG.siteUrl,
    sameAs: [resumeData.linkedin, resumeData.github].filter(Boolean),
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: resumeData.education.institution,
    },
    knowsAbout: resumeData.skills.flatMap((s) => s.items),
  };

  return (
    <html lang="en" className={manrope.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="font-[family-name:var(--font-manrope)] bg-[#555555] text-[#f4f4f2] antialiased">
        {children}
      </body>
    </html>
  );
}
