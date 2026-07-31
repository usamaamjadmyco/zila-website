"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login, type LoginState } from "@/actions/auth";
import { PasswordInput } from "@/components/admin/password-input";

const initialState: LoginState = { error: "" };

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <p className="font-display text-4xl tracking-[0.35em] text-ink pl-[0.35em]">ZILA</p>
          <p className="font-urdu text-base text-gold mt-1">زلہ</p>
          <p className="divider-dot text-gold w-32 mx-auto mt-4" aria-hidden />
          <p className="mt-4 text-[11px] tracking-[0.25em] uppercase text-ink-soft">
            Store Administration
          </p>
        </div>

        <form action={formAction} className="bg-parchment border border-blush-deep/60 p-8 space-y-5">
          <label className="block">
            <span className="text-[11px] tracking-[0.18em] uppercase text-ink-soft">Email</span>
            <input
              name="email"
              type="email"
              required
              autoComplete="username"
              className="mt-1.5 w-full border border-blush-deep bg-cream px-4 py-3 text-sm focus:border-gold focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="text-[11px] tracking-[0.18em] uppercase text-ink-soft">Password</span>
            <PasswordInput name="password" autoComplete="current-password" />
          </label>

          {state.error && <p className="text-sm text-danger">{state.error}</p>}

          <button
            type="submit"
            disabled={pending}
            className="w-full bg-ink text-cream text-xs tracking-[0.22em] uppercase py-4 hover:bg-gold transition-colors disabled:opacity-50"
          >
            {pending ? "Signing in…" : "Sign In"}
          </button>
          <p className="text-center">
            <Link
              href="/admin/forgot-password"
              className="text-xs tracking-[0.15em] uppercase text-ink-soft hover:text-gold"
            >
              Forgot password?
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
