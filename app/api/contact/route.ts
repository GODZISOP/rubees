import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim();
    const phone = String(body?.phone || "").trim();
    const company = String(body?.company || "").trim();
    const inquiryType = String(body?.inquiryType || "General Business Inquiry").trim();
    const message = String(body?.message || "").trim();
    const companyName = String(body?.companyName || "Rehman Global Trading LLC").trim();
    const requestedRecipient = String(body?.recipientEmail || "").trim();

    if (!name || !email || !phone || !company) {
      return NextResponse.json(
        { error: "Please fill in all required fields (Name, Email, Phone, and Company)." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid business email address." },
        { status: 400 }
      );
    }

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpSecure =
      process.env.SMTP_SECURE !== undefined
        ? process.env.SMTP_SECURE === "true"
        : smtpPort === 465;

    if (!smtpUser || !smtpPass) {
      return NextResponse.json(
        {
          error:
            "Email server is not configured yet. Please set SMTP_USER and SMTP_PASS in .env.local.",
        },
        { status: 500 }
      );
    }

    const toEmail =
      process.env.CONTACT_TO_EMAIL ||
      (isValidEmail(requestedRecipient) ? requestedRecipient : "") ||
      "info@rehmanglobaltradingllc.com";

    const fromEmail = process.env.SMTP_FROM || smtpUser;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const subject = `[${companyName}] New ${inquiryType} from ${name} (${company})`;

    const text = [
      `New Website Inquiry for ${companyName}`,
      "",
      `Full Name: ${name}`,
      `Business Email: ${email}`,
      `Phone Number: ${phone}`,
      `Company / Brand: ${company}`,
      `Inquiry Type: ${inquiryType}`,
      "",
      "Message:",
      message || "(No message provided)",
    ].join("\n");

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #18181b; border: 1px solid #e4e4e7; border-radius: 12px; overflow: hidden;">
        <div style="background: #2d3329; color: #ffffff; padding: 20px 24px;">
          <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #fbbf24; font-weight: 700;">
            ${escapeHtml(companyName)}
          </div>
          <h2 style="margin: 6px 0 0; font-size: 18px;">New Contact Form Inquiry</h2>
        </div>
        <div style="padding: 24px; background: #ffffff;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; color: #71717a; width: 150px;">Full Name</td>
              <td style="padding: 8px 0; font-weight: 600;">${escapeHtml(name)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #71717a;">Business Email</td>
              <td style="padding: 8px 0; font-weight: 600;">
                <a href="mailto:${escapeHtml(email)}" style="color: #18181b;">${escapeHtml(email)}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #71717a;">Phone Number</td>
              <td style="padding: 8px 0; font-weight: 600;">${escapeHtml(phone)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #71717a;">Company / Brand</td>
              <td style="padding: 8px 0; font-weight: 600;">${escapeHtml(company)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #71717a;">Inquiry Type</td>
              <td style="padding: 8px 0; font-weight: 600;">${escapeHtml(inquiryType)}</td>
            </tr>
          </table>
          <div style="margin-top: 18px; padding-top: 16px; border-top: 1px solid #e4e4e7;">
            <div style="font-size: 12px; color: #71717a; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 6px;">Message</div>
            <div style="font-size: 14px; line-height: 1.6; white-space: pre-wrap; color: #27272a;">${escapeHtml(message || "(No message provided)")}</div>
          </div>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"${companyName} Website" <${fromEmail}>`,
      to: toEmail,
      replyTo: email,
      subject,
      text,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form email error:", error);
    return NextResponse.json(
      { error: "Failed to send inquiry email. Please try again or contact us directly." },
      { status: 500 }
    );
  }
}
