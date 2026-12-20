import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // honeypot
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot spam protection
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json(
      { error: "Submission rejected." },
      { status: 400 }
    );
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const subject = (body.subject || "").trim();
  const message = (body.message || "").trim();

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { error: "Please enter a valid name (2–100 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_RE.test(email) || email.length > 150) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (subject.length < 3 || subject.length > 150) {
    return NextResponse.json(
      { error: "Please enter a subject (3–150 characters)." },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > 2000) {
    return NextResponse.json(
      { error: "Please enter a message (10–2000 characters)." },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const recipientEmail =
    process.env.CONTACT_TO_EMAIL || "aakhoonrashiq@gmail.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  // Never fake success when no email service is configured
  if (!resendApiKey) {
    return NextResponse.json(
      {
        error:
          "Email delivery service is not configured yet on this deployment. Please email aakhoonrashiq@gmail.com directly using the link below.",
      },
      { status: 503 }
    );
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipientEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          error:
            "The email provider could not deliver your message right now. Please try emailing directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      message: "Thank you! Your message has been sent successfully.",
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "Unable to reach the email delivery service. Please email aakhoonrashiq@gmail.com directly.",
      },
      { status: 502 }
    );
  }
}
