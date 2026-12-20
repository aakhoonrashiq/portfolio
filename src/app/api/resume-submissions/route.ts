import crypto from "crypto";
import { NextResponse } from "next/server";
import { validateResumeData } from "@/lib/resume-schema";
import { listSubmissions, saveSubmission } from "@/lib/submissions-store";

function verifyAdminPassword(provided: string, expected: string): boolean {
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot spam protection
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ error: "Submission rejected." }, { status: 400 });
  }

  if (body.consent !== true) {
    return NextResponse.json(
      { error: "Please confirm you agree to share your details with the portfolio owner." },
      { status: 400 }
    );
  }

  const checked = validateResumeData(body.resume);
  if (!checked.valid || !checked.data) {
    return NextResponse.json(
      { error: checked.error || "Invalid resume details." },
      { status: 400 }
    );
  }

  let saved;
  try {
    saved = await saveSubmission(checked.data);
  } catch {
    return NextResponse.json(
      {
        error: "Unable to save your submission on the server right now.",
      },
      { status: 500 }
    );
  }

  // Optional instant email notification to portfolio owner via Resend
  const resendApiKey = process.env.RESEND_API_KEY;
  const recipientEmail = process.env.CONTACT_TO_EMAIL || "aakhoonrashiq@gmail.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Resume Builder <onboarding@resend.dev>";

  if (resendApiKey) {
    const d = checked.data;
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipientEmail],
          subject: `[New Resume Built] ${d.fullName} — ${d.title}`,
          text: [
            `Someone built a resume using your portfolio!`,
            ``,
            `Name: ${d.fullName}`,
            `Title: ${d.title}`,
            `Email: ${d.email}`,
            `Phone: ${d.phone || "N/A"}`,
            `Location: ${d.location || "N/A"}`,
            `LinkedIn: ${d.linkedin || "N/A"}`,
            `Submitted At: ${saved.submission.createdAt}`,
            ``,
            `Summary: ${d.summary || "N/A"}`,
            `Skills: ${[d.skillsProgramming, d.skillsMl, d.skillsEngineering, d.skillsSoft]
              .filter(Boolean)
              .join(" | ")}`,
            `Education: ${[d.education.degree, d.education.institution, d.education.period]
              .filter(Boolean)
              .join(" — ")}`,
          ].join("\n"),
        }),
      });
    } catch {
      // Email notification failure should not block the user's resume download
    }
  }

  return NextResponse.json({
    id: saved.submission.id,
    createdAt: saved.submission.createdAt,
    storageMode: saved.storageMode,
    message: "Your resume details were saved and your PDF is ready.",
  });
}

export async function GET(request: Request) {
  const adminPassword = process.env.RESUME_ADMIN_PASSWORD;
  if (!adminPassword) {
    return NextResponse.json(
      {
        error:
          "Admin dashboard is not configured yet. Add RESUME_ADMIN_PASSWORD in your Vercel Environment Variables.",
      },
      { status: 503 }
    );
  }

  const provided = request.headers.get("x-admin-password") || "";
  if (!provided || !verifyAdminPassword(provided, adminPassword)) {
    return NextResponse.json(
      { error: "Invalid passcode. Access denied." },
      { status: 401 }
    );
  }

  try {
    const result = await listSubmissions();
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Failed to load resume submissions from storage." },
      { status: 500 }
    );
  }
}
