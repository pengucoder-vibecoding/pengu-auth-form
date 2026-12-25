# pengu-auth-form

Sign-in and sign-up form template for **Next.js 16 + Tailwind CSS 4**, with validation that runs
**on the server** (Server Actions), not only in the browser.

![Sign-up page](docs/preview.png)

Template #3 from [Pengu Coder](https://github.com/pengucoder-vibecoding), built in public with AI.
The prompts that built it, and what went wrong in v1, are in [`prompts/`](prompts/README.md). MIT.

## What's inside

- `/login`: email, password, show password
- `/register`: name, email, password, confirm password, accept terms
- `app/actions.ts`: 2 Server Actions (`signIn`, `signUp`), the source of truth
- `lib/validation.ts`: all rules in one file (email, password 8–128, passwords match, terms)
- `useActionState` + a polite status message; each error linked to its input (`aria-invalid`, `aria-describedby`)
- Works with JavaScript disabled (progressive enhancement)
- Passwords are never sent back to the browser after an error
- Colors in one `@theme` block; passes axe-core WCAG 2 A/AA at 375 px
- No extra dependencies

## Run it

Requires Node.js 20.9+.

```bash
git clone https://github.com/pengucoder-vibecoding/pengu-auth-form.git
cd pengu-auth-form
npm install
npm run dev
```

Open http://localhost:3000 (redirects to `/login`).

## Connect your auth

This template validates input. It does **not** create sessions, hash passwords or store users.
Plug your provider (Auth.js, your own API, ...) into the two `TODO` lines in `app/actions.ts`:

```ts
// app/actions.ts (signUp)
// TODO: hash the password and create the user with your auth provider here.
```

Also add rate limiting on sign-in before going live.

## v1 (as the AI first wrote it) vs v0.1.0

| Check | v1 | v0.1.0 |
|---|---|---|
| Valid submit reaches the server | 0 requests | 1 `POST` |
| Browser checks removed in DevTools, bad data sent | nothing to send to | server returns 5 field errors |
| JavaScript disabled | `GET /login?` with 0 fields | `POST`, server validates |
| Errors linked to inputs | 0 of 6 inputs | 5 of 5 errors |
| axe-core violations (375 px) | 7 elements per page | 0 |
| `autocomplete` on inputs | 0 of 6 | 6 of 6 |

| v1 | v0.1.0 |
|---|---|
| ![v1](docs/v1-mobile-errors.png) | ![v0.1.0](docs/v2-mobile-errors.png) |

Built and tested with Next.js 16.5.3, Tailwind CSS 4.3.3, React 19.3.1.
Checked with [pengu-ui-check](https://github.com/pengucoder-vibecoding/pengu-ui-check).
