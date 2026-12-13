# 02 · Build v1 from the approved plan

```text
The plan is approved. Build it now.
- Follow the folder tree and component list from your plan.
- Tokens in the @theme block of app/globals.css, no hex codes in components.
- Error text under each field. Fake success message for now (no backend).
Run build and lint, then report.
```

## What came back

v1: build and lint pass. 2 client components (`LoginForm`, `RegisterForm`) with `useState`,
`onSubmit` + `preventDefault`, regex check for email, length check for password.
Measured results are in [03-review.md](03-review.md).
