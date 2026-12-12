"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { ADMIN_COOKIE, passwordMatches, signSession, verifySession } from "@/lib/security";

export async function isAdmin() {
  const store = await cookies();
  return verifySession(store.get(ADMIN_COOKIE)?.value);
}

export async function login(_prev: { error?: string }, formData: FormData): Promise<{ error?: string }> {
  const password = String(formData.get("password") ?? "");
  await new Promise((r) => setTimeout(r, 400)); // slow down guessing
  if (!passwordMatches(password)) return { error: "Incorrect password, or the admin password is not configured." };
  const session = signSession();
  if (!session) return { error: "ADMIN_SESSION_SECRET is not configured on the server." };
  const store = await cookies();
  store.set(ADMIN_COOKIE, session.value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: session.maxAge,
  });
  const next = String(formData.get("next") ?? "");
  redirect(next === "/admin/catalog" ? next : "/admin");
}

export async function logout() {
  const store = await cookies();
  store.delete({ name: ADMIN_COOKIE, path: "/admin" });
  redirect("/admin");
}

const statusSchema = z.object({
  kind: z.enum(["inquiry", "contact"]),
  id: z.string().min(1).max(40),
  status: z.enum(["NEW", "IN_REVIEW", "QUOTED", "CLOSED", "SPAM"]),
});

export async function updateStatus(formData: FormData) {
  if (!(await isAdmin())) throw new Error("Unauthorized");
  const { kind, id, status } = statusSchema.parse(Object.fromEntries(formData));
  if (kind === "inquiry") await db().inquiry.update({ where: { id }, data: { status } });
  else await db().contactMessage.update({ where: { id }, data: { status } });
  revalidatePath("/admin");
}
