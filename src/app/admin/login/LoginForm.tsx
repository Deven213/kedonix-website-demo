"use client";

import { useActionState } from "react";
import { ArrowRight } from "lucide-react";
import { loginAction, type LoginState } from "../actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(loginAction, {});
  return (
    <form action={action} className="mt-6 grid gap-4">
      <label className="t-label grid gap-1.5 text-sm text-ink">
        Password
        <input name="password" type="password" required autoComplete="current-password" className="field" />
      </label>
      {state.error && (
        <p role="alert" className="text-sm text-error">
          {state.error}
        </p>
      )}
      <button className="btn w-full" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"} <ArrowRight />
      </button>
    </form>
  );
}
