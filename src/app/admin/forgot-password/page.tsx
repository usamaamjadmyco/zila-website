"use client";

import Link from "next/link";
import { useActionState } from "react";
import { requestPasswordReset, type ResetRequestState } from "@/actions/auth";

const initialState: ResetRequestState = { error: "", done: false };

export default function ForgotPasswordPage() {
  const [state, formAction, pending] = useActionState(requestPasswordReset, initialState);

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <p className="font-display text-4xl tracking-[0.35em] text-ink pl-[0.35em]">ZILA</p>
          <p className="font-urdu text-base text-gold mt-1">زلہ</p>
          <p className="divider-dot text-gold w-32 mx-auto mt-4" aria-hidden />
          <p className="mt-4 text-[11px] tracking-[0.25em] uppercase text-ink-soft">
            Reset Password
          </p>
        </div>

        {state.done ? (
          <div className="bg-parchment border border-blush-deep/60 p-8 text-center">
            <p className="text-sm text-ink leading-relaxed">
              If that email matches the admin account, a reset link is on its
              way. It expires in 30 minutes — check your inbox.
            </p>
            <Link
              href="/admin/login"
              className="inline-block mt-6 text-xs tracking-[0.2em] uppercase text-gold hover:text-ink"
            >
              ← Back to Sign In
            </Link>
          </div>
        ) : (
          <form action={formAction} className="bg-parchment border border-blush-deep/60 p-8 space-y-5">
            <p className="text-sm text-ink-soft leading-relaxed">
              Enter the admin email address and we&rsquo;ll send a link to
              reset the password.
            </p>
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

            {state.error && <p className="text-sm text-danger">{state.error}</p>}

            <button
              type="submit"
              disabled={pending}
              className="w-full bg-ink text-cream text-xs tracking-[0.22em] uppercase py-4 hover:bg-gold transition-colors disabled:opacity-50"
            >
              {pending ? "Sending…" : "Send Reset Link"}
            </button>
            <p className="text-center">
              <Link
                href="/admin/login"
                className="text-xs tracking-[0.15em] uppercase text-ink-soft hover:text-gold"
              >
                Back to Sign In
              </Link>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
