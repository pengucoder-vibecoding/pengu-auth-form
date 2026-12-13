"use client";

import { useActionState, useState } from "react";
import { signIn, type FormState } from "@/app/actions";
import { Field } from "./Field";
import { FormStatus } from "./FormStatus";

const initial: FormState = { ok: false, message: "", errors: {}, values: {} };

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, initial);
  const [show, setShow] = useState(false);

  return (
    <form action={action}>
      <FormStatus ok={state.ok} message={state.message} />
      <Field name="email" label="Email" type="email" autoComplete="email" defaultValue={state.values.email} error={state.errors.email} placeholder="you@example.com" />
      <Field name="password" label="Password" type={show ? "text" : "password"} autoComplete="current-password" error={state.errors.password} />
      <label className="flex items-center gap-2 text-sm text-muted mb-6">
        <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} />
        Show password
      </label>
      <button type="submit" disabled={pending} className="w-full bg-brand text-on-brand font-semibold rounded-lg py-2.5 disabled:opacity-60">
        {pending ? "Checking..." : "Sign in"}
      </button>
    </form>
  );
}
