"use client";

import Link from "next/link";
import { useActionState } from "react";
import { resetPassword, type ResetPasswordState } from "@/actions/auth";
import { PasswordInput } from "./password-input";

const initialState: ResetPasswordState = { error: "", done: false };

export function ResetPasswordForm({ token }: { token: string }) {
  const action = resetPassword.bind(null, token);
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <p className="font-display text-4xl tracking-[0.35em] text-ink pl-[0.35em]">ZILA</p>
          <p className="font-urdu text-base text-gold mt-1">زلہ</p>
          <p className="divider-dot text-gold w-32 mx-auto mt-4" aria-hidden />
          <p className="mt-4 text-[11px] tracking-[0.25em] uppercase text-ink-soft">
            Choose a New Password
          </p>
        </div>

        {state.done ? (
          <div className="bg-parchment border border-blush-deep/60 p-8 text-center">
            <p className="text-sm text-ink leading-relaxed">
              Your password has been updated.
            </p>
            <Link
              href="/admin/login"
              className="inline-block mt-6 bg-ink text-cream text-xs tracking-[0.22em] uppercase px-8 py-3.5 hover:bg-gold transition-colors"
            >
              Sign In
            </Link>
          </div>
        ) : (
          <form action={formAction} className="bg-parchment border border-blush-deep/60 p-8 space-y-5">
            <label className="block">
              <span className="text-[11px] tracking-[0.18em] uppercase text-ink-soft">
                New Password
              </span>
              <PasswordInput name="password" autoComplete="new-password" minLength={8} />
            </label>
            <label className="block">
              <span className="text-[11px] tracking-[0.18em] uppercase text-ink-soft">
                Confirm Password
              </span>
              <PasswordInput name="confirm" autoComplete="new-password" minLength={8} />
            </label>

            {state.error && <p className="text-sm text-danger">{state.error}</p>}

            <button
              type="submit"
              disabled={pending}
              className="w-full bg-ink text-cream text-xs tracking-[0.22em] uppercase py-4 hover:bg-gold transition-colors disabled:opacity-50"
            >
              {pending ? "Saving…" : "Set New Password"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
