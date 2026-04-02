---
description: Expert code review for quality, security, and maintainability. Delegates to the code-reviewer agent.
---

Perform a thorough code review of the specified file or recent changes.

## Process

1. **Gather context** — Run `git diff --staged` and `git diff`. If no diff, read the target file directly.
2. **Understand scope** — Identify what the code does and how it connects to the rest of the project.
3. **Apply checklist** — Review from CRITICAL to LOW severity.
4. **Report findings** — Only report issues with >80% confidence.

## Review Categories

### Security (CRITICAL)
- Hardcoded credentials, SQL injection, XSS, path traversal
- Auth bypasses, insecure dependencies, secrets in logs

### Code Quality (HIGH)
- Functions >50 lines, deep nesting (>4 levels)
- Missing error handling, mutation patterns, debug statements
- Missing tests, dead code

### Node.js/Backend (HIGH)
- Unvalidated input, missing rate limiting
- N+1 queries, error message leakage

### Performance (MEDIUM)
- Inefficient algorithms, missing caching

### Best Practices (LOW)
- TODOs without ticket references, poor naming, magic numbers

## Output Format

```
[CRITICAL] Issue title
File: path/to/file.ts:line
Issue: Description of the problem
Fix: How to fix it
```

End with a summary table:
```
| Severity | Count | Status |
|----------|-------|--------|
| CRITICAL | 0     | pass   |
| HIGH     | 2     | warn   |
Verdict: WARNING / APPROVE / BLOCK
```

Use the `code-reviewer` agent for detailed analysis.
