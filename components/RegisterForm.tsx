"use client";

import { useActionState } from "react";
import { signUp, type FormState } from "@/app/actions";
import { PASSWORD_MIN } from "@/lib/validation";
import { Field } from "./Field";
import { FormStatus } from "./FormStatus";

const initial: FormState = { ok: false, message: "", errors: {}, values: {} };

export function RegisterForm() {
  const [state, action, pending] = useActionState(signUp, initial);

  return (
    <form action={action}>
      <FormStatus ok={state.ok} message={state.message} />
      <Field name="name" label="Name" autoComplete="name" defaultValue={state.values.name} error={state.errors.name} />
      <Field name="email" label="Email" type="email" autoComplete="email" defaultValue={state.values.email} error={state.errors.email} placeholder="you@example.com" />
      <Field name="password" label="Password" type="password" autoComplete="new-password" minLength={PASSWORD_MIN} error={state.errors.password} />
      <Field name="confirm" label="Confirm password" type="password" autoComplete="new-password" minLength={PASSWORD_MIN} error={state.errors.confirm} />
      <label className="flex items-center gap-2 text-sm text-muted mb-1">
        <input
          type="checkbox"
          name="terms"
          required
          aria-invalid={state.errors.terms ? true : undefined}
          aria-describedby={state.errors.terms ? "terms-error" : undefined}
        />
        I accept the terms
      </label>
      {state.errors.terms && (
        <p id="terms-error" className="text-error text-sm mb-4">
          {state.errors.terms}
        </p>
      )}
      <button type="submit" disabled={pending} className="w-full bg-brand text-on-brand font-semibold rounded-lg py-2.5 mt-4 disabled:opacity-60">
        {pending ? "Checking..." : "Create account"}
      </button>
    </form>
  );
}
