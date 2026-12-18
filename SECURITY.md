# Security Policy

## Reporting a vulnerability

Please **do not** open a public GitHub issue for security problems.

Email **awssbgusepobrero@gmail.com** with the subject `SECURITY: <short summary>`.
We aim to acknowledge reports within 3 days. This is a student-run project with no bug bounty.

## Scope

- https://awssbgaquila.cloud and its subdomains
- This repository

## Our baseline

- 2FA required on GitHub, Vercel, Supabase, domain registrar and Linktree accounts
- `main` is protected: pull request + review + passing CI required, no force-push
- CI runs lint, typecheck, `npm audit`, gitleaks secret scanning, dependency review and CodeQL
- Security headers (HSTS, CSP, etc.) are set in `next.config.ts`
- Supabase tables use Row Level Security; the service-role key is server-only
- Officer access is reviewed and removed at every officer turnover

## Incident quick steps

1. **Bad deploy:** Vercel → Deployments → previous good deployment → *Promote to Production*.
2. **Leaked secret:** rotate it immediately in Supabase/Vercel, then remove it from git history.
3. **Compromised account:** reset password, revoke sessions and tokens, check audit logs, tell the SE Lead.
