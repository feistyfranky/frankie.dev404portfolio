import { NextResponse } from "next/server";
import { PORTFOLIO_DATA } from "@/data/portfolio";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitize(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

/**
 * Validates contact submissions and delivers them via Resend or Formspree when
 * configured, returning a structured mailto fallback URL otherwise.
 */
export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = sanitize(body.name, 120);
  const email = sanitize(body.email, 160);
  const subject = sanitize(body.subject, 160) || "Portfolio Inquiry";
  const message = sanitize(body.message, 4000);

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) {
    fieldErrors.name = "Please enter your name (at least 2 characters).";
  }
  if (!EMAIL_PATTERN.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (message.length < 10) {
    fieldErrors.message = "Please enter a short message (at least 10 characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Please fix the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  const recipient = PORTFOLIO_DATA.developer.email;
  const resendApiKey = process.env.RESEND_API_KEY;

  if (resendApiKey) {
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipient],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      }),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to send message right now. Please email directly instead.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, delivery: "email" });
  }

  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
  if (formspreeEndpoint) {
    const formspreeResponse = await fetch(formspreeEndpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, subject, message }),
    });

    if (!formspreeResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to send message right now. Please email directly instead.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, delivery: "email" });
  }

  const mailtoBody = `Hi Frank,\n\n${message}\n\nBest regards,\n${name} (${email})`;
  const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;

  return NextResponse.json({
    ok: true,
    delivery: "mailto",
    mailtoUrl,
  });
}
