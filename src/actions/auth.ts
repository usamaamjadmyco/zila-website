"use server";

import { createHash, randomBytes } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db";
import { AdminUser } from "@/models/AdminUser";
import { ADMIN_COOKIE, createSessionToken } from "@/lib/auth";
import { hashPassword, verifyPassword } from "@/lib/password";
import { isMailConfigured, sendPasswordResetEmail } from "@/lib/mailer";
import { loginSchema, resetRequestSchema, resetPasswordSchema } from "@/lib/validators";

export interface LoginState {
  error: string;
}

/**
 * Single-admin account stored in MongoDB. On first use (fresh database) the
 * account is bootstrapped from the ADMIN_EMAIL / ADMIN_PASSWORD env vars.
 */
async function getOrBootstrapAdmin() {
  await connectDB();
  const existing = await AdminUser.findOne();
  if (existing) return existing;

  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return null;
  return AdminUser.create({
    email: email.toLowerCase(),
    passwordHash: await hashPassword(password),
  });
}

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const admin = await getOrBootstrapAdmin();
  if (!admin) {
    return { error: "Admin credentials are not configured on the server." };
  }

  const { email, password } = parsed.data;
  const ok =
    email.toLowerCase() === admin.email &&
    (await verifyPassword(password, admin.passwordHash));
  if (!ok) {
    return { error: "Incorrect email or password." };
  }

  const { token, expires } = await createSessionToken();
  const store = await cookies();
  store.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires,
  });
  redirect("/admin");
}

export async function logout(): Promise<void> {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
  redirect("/admin/login");
}

// ——— Password reset ———

const RESET_TOKEN_MINUTES = 30;

function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

export interface ResetRequestState {
  error: string;
  done: boolean;
}

export async function requestPasswordReset(
  _prev: ResetRequestState,
  formData: FormData,
): Promise<ResetRequestState> {
  const parsed = resetRequestSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Enter a valid email", done: false };
  }

  const admin = await getOrBootstrapAdmin();
  // Same outcome whether or not the email matches — no account enumeration.
  if (admin && admin.email === parsed.data.email.toLowerCase()) {
    if (!isMailConfigured()) {
      return { error: "Email sending is not configured on the server.", done: false };
    }
    const token = randomBytes(32).toString("hex");
    admin.resetTokenHash = sha256(token);
    admin.resetTokenExpires = new Date(Date.now() + RESET_TOKEN_MINUTES * 60 * 1000);
    await admin.save();

    const h = await headers();
    const host = h.get("host") ?? "localhost:3000";
    const proto = h.get("x-forwarded-proto") ?? "http";
    try {
      await sendPasswordResetEmail(
        admin.email,
        `${proto}://${host}/admin/reset-password?token=${token}`,
      );
    } catch (err) {
      console.error("Password reset email failed:", err);
      return { error: "Could not send the reset email. Please try again later.", done: false };
    }
  }
  return { error: "", done: true };
}

export interface ResetPasswordState {
  error: string;
  done: boolean;
}

export async function resetPassword(
  token: string,
  _prev: ResetPasswordState,
  formData: FormData,
): Promise<ResetPasswordState> {
  const parsed = resetPasswordSchema.safeParse({
    password: formData.get("password"),
    confirm: formData.get("confirm"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the form.", done: false };
  }
  if (!token) {
    return { error: "This reset link is invalid.", done: false };
  }

  await connectDB();
  const admin = await AdminUser.findOne({
    resetTokenHash: sha256(token),
    resetTokenExpires: { $gt: new Date() },
  });
  if (!admin) {
    return { error: "This reset link is invalid or has expired. Please request a new one.", done: false };
  }

  admin.passwordHash = await hashPassword(parsed.data.password);
  admin.resetTokenHash = null;
  admin.resetTokenExpires = null;
  await admin.save();
  return { error: "", done: true };
}
