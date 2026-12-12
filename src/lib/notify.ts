import "server-only";

type Notice = { subject: string; lines: [string, string][]; replyTo?: string };

const escape = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** Sends an email through Resend when RESEND_API_KEY is set. Never throws. */
export async function notifyTeam({ subject, lines, replyTo }: Notice) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_EMAIL_TO;
  const from = process.env.NOTIFY_EMAIL_FROM;
  if (!key || !to || !from) return;

  const rows = lines
    .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#4A5560">${escape(k)}</td><td style="padding:6px 12px;color:#022636">${escape(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        subject,
        reply_to: replyTo,
        html: `<div style="font-family:Arial,sans-serif"><h2 style="color:#022636">${escape(subject)}</h2><table>${rows}</table></div>`,
      }),
    });
  } catch (error) {
    console.error("notifyTeam failed", error);
  }
}
