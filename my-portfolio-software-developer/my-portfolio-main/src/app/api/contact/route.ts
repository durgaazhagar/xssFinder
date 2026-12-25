import { NextResponse } from "next/server";
import { saveContactMessage } from "@/lib/contact-db";

export const runtime = "nodejs";

const fieldLimits = {
  name: 120,
  email: 254,
  subject: 200,
  message: 5000,
} as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Request body must be valid JSON." },
      { status: 400 },
    );
  }

  if (!isRecord(body)) {
    return NextResponse.json(
      { success: false, error: "All fields are required." },
      { status: 400 },
    );
  }

  const { name, email, subject, message } = body;
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof subject !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    !email.trim() ||
    !subject.trim() ||
    !message.trim()
  ) {
    return NextResponse.json(
      { success: false, error: "All fields are required." },
      { status: 400 },
    );
  }

  const contact = {
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
  };

  if (
    contact.name.length > fieldLimits.name ||
    contact.email.length > fieldLimits.email ||
    contact.subject.length > fieldLimits.subject ||
    contact.message.length > fieldLimits.message
  ) {
    return NextResponse.json(
      { success: false, error: "One or more fields exceed the allowed length." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) {
    return NextResponse.json(
      { success: false, error: "Enter a valid email address." },
      { status: 400 },
    );
  }

  try {
    saveContactMessage(contact);
    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Contact message database error:", error);
    return NextResponse.json(
      { success: false, error: "Unable to save your message." },
      { status: 500 },
    );
  }
}
