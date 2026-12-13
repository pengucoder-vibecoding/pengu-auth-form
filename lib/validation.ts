// Validation rules, used by the Server Actions in app/actions.ts.
// The server is the source of truth: HTML attributes in the form are only hints.

export type FieldErrors = Partial<Record<"name" | "email" | "password" | "confirm" | "terms", string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PASSWORD_MIN = 8;

const text = (v: FormDataEntryValue | null) => (typeof v === "string" ? v : "");

export function readLogin(formData: FormData) {
  return {
    email: text(formData.get("email")).trim().toLowerCase(),
    password: text(formData.get("password")),
  };
}

export function readRegister(formData: FormData) {
  return {
    name: text(formData.get("name")).trim(),
    email: text(formData.get("email")).trim().toLowerCase(),
    password: text(formData.get("password")),
    confirm: text(formData.get("confirm")),
    terms: formData.get("terms") === "on",
  };
}

export function validateLogin(d: ReturnType<typeof readLogin>): FieldErrors {
  const e: FieldErrors = {};
  if (!EMAIL.test(d.email)) e.email = "Please enter a valid email";
  if (!d.password) e.password = "Please enter your password";
  return e;
}

export function validateRegister(d: ReturnType<typeof readRegister>): FieldErrors {
  const e: FieldErrors = {};
  if (!d.name) e.name = "Please enter your name";
  else if (d.name.length > 80) e.name = "Name must be 80 characters or fewer";
  if (!EMAIL.test(d.email) || d.email.length > 254) e.email = "Please enter a valid email";
  if (d.password.length < PASSWORD_MIN) e.password = `Password must be at least ${PASSWORD_MIN} characters`;
  else if (d.password.length > 128) e.password = "Password must be 128 characters or fewer";
  if (d.confirm !== d.password) e.confirm = "Passwords do not match";
  if (!d.terms) e.terms = "You must accept the terms";
  return e;
}
