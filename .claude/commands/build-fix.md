---
description: Fix TypeScript and build errors with minimal changes. Delegates to the build-error-resolver agent.
---

Fix build and TypeScript errors incrementally with minimal, safe changes.

## Step 1: Detect Errors

Run the TypeScript compiler to collect all errors:

```bash
npx tsc --noEmit --pretty
```

## Step 2: Parse and Group Errors

1. Capture all errors from stderr
2. Group errors by file path
3. Sort by dependency order (fix imports/types before logic errors)
4. Count total errors for progress tracking

## Step 3: Fix Loop (One Error at a Time)

For each error:

1. **Read the file** — See error context (10 lines around the error)
2. **Diagnose** — Identify root cause (missing import, wrong type, syntax error)
3. **Fix minimally** — Use the smallest change that resolves the error
4. **Re-run build** — Verify the error is gone and no new errors introduced
5. **Move to next** — Continue with remaining errors

## Guardrails

Stop and ask if:
- A fix introduces **more errors than it resolves**
- The **same error persists after 3 attempts**
- The fix requires **architectural changes**

## Recovery Strategies

| Situation | Action |
|-----------|--------|
| Missing module | Check if package is installed |
| Type mismatch | Read both type definitions; fix the narrower type |
| Version conflict | Check `package.json` for version constraints |

Use the `build-error-resolver` agent for complex cases.
Fix one error at a time. Prefer minimal diffs over refactoring.
