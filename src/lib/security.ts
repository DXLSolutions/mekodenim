import "server-only";
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { headers } from "next/headers";

export async function requestFingerprint() {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  const salt = process.env.ADMIN_SESSION_SECRET ?? "mdm";
  return {
    ipHash: createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32),
    userAgent: (h.get("user-agent") ?? "").slice(0, 300),
  };
}

/** Human-friendly reference, e.g. MDM-INQ-2612-7K4Q */
export function makeReference(prefix: "INQ" | "MSG") {
  const now = new Date();
  const yymm = `${String(now.getUTCFullYear()).slice(2)}${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = randomBytes(4);
  const code = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
  return `MDM-${prefix}-${yymm}-${code}`;
}

/** Bot checks: hidden honeypot field and a minimum fill time. */
export function looksLikeBot(formData: FormData) {
  if (String(formData.get("company_website") ?? "").length > 0) return true;
  const started = Number(formData.get("started_at") ?? 0);
  if (!started || Date.now() - started < 2500) return true;
  return false;
}

// ── Admin session (signed cookie) ──────────────────────────────────────
export const ADMIN_COOKIE = "mdm_admin";
const SESSION_HOURS = 12;

function secret() {
  const s = process.env.ADMIN_SESSION_SECRET;
  if (!s || s.length < 24 || s.startsWith("replace-")) return null;
  return s;
}

export function signSession() {
  const key = secret();
  if (!key) return null;
  const exp = Date.now() + SESSION_HOURS * 3600_000;
  const sig = createHmac("sha256", key).update(String(exp)).digest("hex");
  return { value: `${exp}.${sig}`, maxAge: SESSION_HOURS * 3600 };
}

export function verifySession(value: string | undefined) {
  const key = secret();
  if (!key || !value) return false;
  const [exp, sig] = value.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const expected = createHmac("sha256", key).update(exp).digest("hex");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function passwordMatches(input: string) {
  const real = process.env.ADMIN_PASSWORD;
  if (!real || real.startsWith("change-me")) return false;
  const a = createHash("sha256").update(input).digest();
  const b = createHash("sha256").update(real).digest();
  return timingSafeEqual(a, b);
}
