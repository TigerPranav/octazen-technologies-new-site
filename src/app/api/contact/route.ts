import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

const INBOX = "contact@octazentechnologies.com";

function skipMail() {
  return process.env.EMAIL_SKIP === "true";
}

function field(value: unknown, max: number) {
  return String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
}

function messageField(value: unknown, max: number) {
  return String(value ?? "").trim().slice(0, max);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = field(body.name, 120);
  const email = field(body.email, 200);
  const phone = field(body.phone, 40);
  const company = field(body.company, 120);
  const service = field(body.service, 80);
  const subject = field(body.subject, 160);
  const message = messageField(body.message, 4000);

  if (!name || !email || !subject || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please complete the required fields." }, { status: 400 });
  }

  if (skipMail()) {
    return NextResponse.json(
      { error: "Email is turned off right now. Please write to us directly." },
      { status: 503 },
    );
  }

  const host = process.env.EMAIL_HOST;
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;
  if (!host || !user || !pass) {
    return NextResponse.json(
      { error: "Email is not configured yet. Please write to us directly." },
      { status: 503 },
    );
  }

  const port = Number(process.env.EMAIL_PORT || 587);
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    phone && `Phone: ${phone}`,
    company && `Company: ${company}`,
    service && `Service: ${service}`,
    "",
    message,
  ].filter(Boolean);

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || user,
      to: process.env.CONTACT_TO || user || INBOX,
      replyTo: email,
      subject: `Website enquiry: ${subject}`,
      text: lines.join("\n"),
    });
  } catch {
    return NextResponse.json(
      { error: "The message could not be sent. Please email us directly." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
