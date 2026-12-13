"use server";

import { readLogin, readRegister, validateLogin, validateRegister, type FieldErrors } from "@/lib/validation";

export type FormState = {
  ok: boolean;
  message: string;
  errors: FieldErrors;
  // Values sent back to refill the form. Never includes passwords.
  values: { name?: string; email?: string };
};

export async function signIn(_prev: FormState, formData: FormData): Promise<FormState> {
  const data = readLogin(formData);
  const errors = validateLogin(data);
  if (Object.keys(errors).length > 0) {
    return { ok: false, message: "Please fix the errors below.", errors, values: { email: data.email } };
  }
  // TODO: check the credentials with your auth provider here (Auth.js, your API, ...).
  // This template only validates; it does not create a session.
  return { ok: true, message: "Checked on the server. Connect your auth provider in app/actions.ts.", errors: {}, values: {} };
}

export async function signUp(_prev: FormState, formData: FormData): Promise<FormState> {
  const data = readRegister(formData);
  const errors = validateRegister(data);
  if (Object.keys(errors).length > 0) {
    return { ok: false, message: "Please fix the errors below.", errors, values: { name: data.name, email: data.email } };
  }
  // TODO: hash the password and create the user with your auth provider here.
  return { ok: true, message: "Checked on the server. Connect your auth provider in app/actions.ts.", errors: {}, values: {} };
}
