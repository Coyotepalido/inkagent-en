import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

function getResend() {
  return new Resend(process.env.RESEND_API_KEY);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, company, phone, email, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const resend = getResend();
    await resend.emails.send({
      from: "CPG Estudio IA <noreply@cpgestudioia.tech>",
      to: ["contacto@cpgestudioia.tech"],
      replyTo: email,
      subject: `New contact: ${name}${company ? ` — ${company}` : ""} [Landing InkAgent US]`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="padding: 16px 0; border-bottom: 2px solid #f59e0b; margin-bottom: 20px;">
            <p style="margin: 0; font-size: 16px; font-weight: 700; color: #f59e0b;">Origin: Landing InkAgent US (English)</p>
          </div>

          <div style="margin-bottom: 12px;">
            <p style="margin: 0 0 2px 0; font-size: 12px; color: #6b7280; text-transform: uppercase;">Name</p>
            <p style="margin: 0; font-size: 15px; color: #111827; font-weight: 600;">${name}</p>
          </div>

          ${company ? `<div style="margin-bottom: 12px;">
            <p style="margin: 0 0 2px 0; font-size: 12px; color: #6b7280; text-transform: uppercase;">Studio / Company</p>
            <p style="margin: 0; font-size: 15px; color: #111827;">${company}</p>
          </div>` : ""}

          <div style="margin-bottom: 12px;">
            <p style="margin: 0 0 2px 0; font-size: 12px; color: #6b7280; text-transform: uppercase;">Email</p>
            <p style="margin: 0; font-size: 15px;"><a href="mailto:${email}" style="color: #4f46e5;">${email}</a></p>
          </div>

          ${phone ? `<div style="margin-bottom: 12px;">
            <p style="margin: 0 0 2px 0; font-size: 12px; color: #6b7280; text-transform: uppercase;">Phone</p>
            <p style="margin: 0; font-size: 15px;"><a href="tel:${phone}" style="color: #4f46e5;">${phone}</a></p>
          </div>` : ""}

          <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #e5e7eb;">
            <p style="margin: 0 0 6px 0; font-size: 12px; color: #6b7280; text-transform: uppercase;">Message</p>
            <p style="margin: 0; font-size: 15px; color: #111827; white-space: pre-wrap; line-height: 1.6;">${message.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
          </div>

          <p style="text-align: center; color: #9ca3af; font-size: 11px; margin-top: 30px;">
            Sent from InkAgent US landing page
          </p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error sending contact email:", error);
    return NextResponse.json(
      { error: "Error sending message" },
      { status: 500 }
    );
  }
}
