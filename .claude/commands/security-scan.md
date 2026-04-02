---
description: Security vulnerability detection — OWASP Top 10, injection, secrets, auth issues. Delegates to the security-reviewer agent.
---

Perform a security audit of the specified file or the entire codebase.

## Step 1: Initial Scan

```bash
npm audit --audit-level=high
```

Search for hardcoded secrets patterns: `sk-`, `ghp_`, `AKIA`, `password =`, `apiKey =`.

## Step 2: OWASP Top 10 Check

1. **Injection** — SQL queries parameterized? User input sanitized?
2. **Broken Auth** — Passwords hashed with bcrypt/argon2? JWT validated?
3. **Sensitive Data** — Secrets in env vars? Logs sanitized?
4. **Broken Access** — Auth checked on every route?
5. **Misconfiguration** — Debug mode off? Security headers set?
6. **XSS** — Output escaped? CSP configured?
7. **Known Vulnerabilities** — `npm audit` clean?

## Step 3: Flag These Patterns Immediately

| Pattern | Severity |
|---------|----------|
| Hardcoded secrets | CRITICAL |
| String-concatenated SQL | CRITICAL |
| `innerHTML = userInput` | HIGH |
| No auth check on route | CRITICAL |
| Logging passwords/tokens | MEDIUM |
| No rate limiting | HIGH |

## Output Format

For each finding:
```
[CRITICAL] SQL Injection
File: src/services/auth.service.ts:31
Issue: String concatenation used in SQL query — attacker can inject arbitrary SQL
Fix: Use parameterized queries with `$1`, `$2` placeholders
```

Use the `security-reviewer` agent for in-depth analysis.
