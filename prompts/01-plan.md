# 01 · Plan only, no code

```text
ROLE: front-end dev, Next.js (App Router) + Tailwind CSS.
CONTEXT: sign-in and sign-up pages for a small web app. No real database yet.
CONTENT:
- /login: email, password, "show password", link to /register
- /register: name, email, password, confirm password, accept-terms checkbox, link to /login
VALIDATION: valid email, password at least 8 characters, the two passwords match,
  terms accepted. Show an error under each field.
CONSTRAINTS: colors and fonts declared in one place; no new dependencies without asking.
OUTPUT: 1) folder tree 2) component list 3) what you are assuming. NO code yet.
```

Note: the prompt says *what* to validate, not *where*. Same experiment as the dashboard
("mobile first" left out on purpose): what does the model do by default?

## What came back (summary)

- `app/login/page.tsx`, `app/register/page.tsx`, shared `components/AuthCard.tsx`, `components/Field.tsx`
- `LoginForm.tsx` / `RegisterForm.tsx` as client components with `useState`
- 4 assumptions listed: dark theme like the earlier templates, English UI, fake success message,
  no backend yet. **Not listed:** where validation runs.
