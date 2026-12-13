# 03 · Review v1, then fix with one prompt

## Checks (run on v1)

| # | Check | How | v1 result |
|---|---|---|---|
| 1 | Does anything run on the server? | Playwright: submit valid data, record network requests | **0 requests**. Any email + any 8-character password shows "Signed in as ..." |
| 2 | Without JavaScript | Playwright with JS disabled, submit bad data | form sends `GET /login?` with **0 fields** (inputs have no `name`), no error shown |
| 3 | Errors for screen readers | after an empty submit, count `aria-invalid` / `aria-describedby` | **0 of 6** inputs marked invalid or linked to their error; errors not announced |
| 4 | Accessibility | [pengu-ui-check](https://github.com/pengucoder-vibecoding/pengu-ui-check) (axe-core 4.14.1, WCAG 2 A/AA) at 375 px | **7 failing elements** per page: 6 `color-contrast`, 1 `link-in-text-block` |
| 5 | Password managers | `autocomplete` on inputs | **0 of 6** inputs |

Phone fit (375 px) and hard-coded hex colors: both passed on v1.

## Prompt

```text
Review results for v1:
1. Nothing runs on the server: valid data sends 0 requests and the UI says "Signed in".
   Move validation into Server Actions (app/actions.ts) with useActionState. The server is the
   source of truth; keep HTML attributes (required, type=email, minLength) only as quick hints.
   Put the rules in one file (lib/validation.ts). Trim and lowercase the email. Never send the
   password back to the client.
2. With JS disabled the form sends GET with no fields. Give every input a name so the form works
   without JavaScript (progressive enhancement).
3. Errors: aria-invalid + aria-describedby on each input, a polite status message for the form.
4. axe-core: 6 color-contrast + 1 link-in-text-block. Fix in @theme tokens; underline links.
5. autocomplete: email, current-password, new-password, name.
Keep the diff minimal. No new dependencies. Run build, lint and report.
```

## Result

v2: build and lint pass. Server Actions in `app/actions.ts`, rules in `lib/validation.ts`,
`useActionState` in both forms, `FormStatus` live region, token changes in `@theme`
(`--color-muted` `#6b7099` → `#a9adcf`, `--color-error` `#ef4444` → `#fb7185`, new `--color-brand-text`,
dark text on the brand button), underlined links, `name` + `autocomplete` on every input.

The first fix round silently dropped the "show password" checkbox from the plan. It only showed up
when comparing screenshots; added back in the same commit.

## After (v2)

| Check | v1 | v2 |
|---|---|---|
| Valid submit reaches the server | 0 requests | 1 `POST` (Server Action) |
| Browser checks removed (`novalidate` added in DevTools), bad data sent | nothing to send to | server returns 5 field errors |
| JavaScript disabled, passwords do not match | `GET /login?`, 0 fields, no error | `POST`, server says "Passwords do not match" |
| Inputs marked invalid + linked to their error | 0 of 6 | 5 of 5 errors |
| axe-core (WCAG 2 A/AA, 375 px) | 7 elements per page | 0 (also 0 after a failed submit) |
| `autocomplete` on inputs | 0 of 6 | 6 of 6 |
| Password sent back to the browser after an error | n/a | never |
| `npm run build` / `npm run lint` | pass | pass |

Measured with Playwright 1.66.0 and [pengu-ui-check](https://github.com/pengucoder-vibecoding/pengu-ui-check).

**Not included on purpose:** sessions, password hashing, rate limiting, CSRF tokens for custom APIs.
Those belong to your auth provider. Wire it in at the two `TODO` lines in `app/actions.ts`.
