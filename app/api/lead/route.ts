import { NextResponse } from "next/server";
import { z } from "zod";

const Lead = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  message: z.string().trim().min(1).max(5000),
  topic: z.string().trim().max(200).optional().default(""),
  company: z.string().max(0).optional(), // honeypot: must stay empty
});

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO;
  if (!key || !to) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const parsed = Lead.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  const { name, email, message, topic, company } = parsed.data;
  if (company) return NextResponse.json({ ok: true }); // bot

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.LEAD_FROM || "AP13 website <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `New lead: ${name}${topic ? ` · ${topic}` : ""}`,
      html: `<p><b>${esc(name)}</b> &lt;${esc(email)}&gt;</p>${
        topic ? `<p>Topic: ${esc(topic)}</p>` : ""
      }<pre style="font-family:inherit;white-space:pre-wrap">${esc(message)}</pre>`,
    }),
  });

  if (!res.ok) {
    // Resend explains the failure (unverified sender domain, test sender to a
    // non-owner address, bad key); log it so it shows in Vercel's runtime logs.
    const detail = await res.json().catch(() => ({}));
    console.error("[lead] Resend rejected the email", res.status, detail);
    return NextResponse.json(
      { error: "send_failed", status: res.status, reason: (detail as { message?: string }).message ?? null },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}
