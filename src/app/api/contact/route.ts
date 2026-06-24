import { NextResponse } from "next/server";

/**
 * Contact / lead-capture endpoint (Node.js runtime).
 * Validates input server-side. In production, wire this to your CRM, email
 * service (Resend, SendGrid) or database — that integration point is marked below.
 */
export const runtime = "nodejs";

type Lead = {
  name?: string;
  email?: string;
  phone?: string;
  zip?: string;
  interest?: string;
  message?: string;
};

const emailRe = /^\S+@\S+\.\S+$/;

export async function POST(req: Request) {
  let data: Lead;
  try {
    data = (await req.json()) as Lead;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const errors: Record<string, string> = {};
  if (!data.name?.trim()) errors.name = "Name is required.";
  if (!data.email || !emailRe.test(data.email)) errors.email = "A valid email is required.";
  if (!data.message?.trim()) errors.message = "Message is required.";

  if (Object.keys(errors).length) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  // --- Integration point -------------------------------------------------
  // Forward the validated lead to your CRM / email provider / database here.
  // e.g. await resend.emails.send({ ... }) or await db.leads.create({ data })
  console.info("[lead] new contact request:", {
    name: data.name,
    email: data.email,
    interest: data.interest,
  });
  // -----------------------------------------------------------------------

  return NextResponse.json({ ok: true });
}
