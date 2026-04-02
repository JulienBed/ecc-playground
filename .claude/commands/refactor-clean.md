---
description: Dead code cleanup, duplicate elimination, and safe refactoring. Delegates to the refactor-cleaner agent.
---

Safely identify and remove dead code, duplicates, and unused dependencies.

## Step 1: Detect Dead Code

```bash
npx knip          # Unused exports, files, dependencies
npx depcheck      # Unused npm dependencies
npx ts-prune      # Unused TypeScript exports
```

## Step 2: Categorize Findings

| Tier | Examples | Action |
|------|----------|--------|
| **SAFE** | Unused utilities, internal functions | Delete with confidence |
| **CAUTION** | API routes, middleware | Verify no dynamic imports |
| **DANGER** | Config files, entry points | Investigate before touching |

## Step 3: Safe Deletion Loop

For each SAFE item:
1. Run full test suite — establish baseline (all green)
2. Delete the dead code
3. Re-run tests — verify nothing broke
4. If tests fail — revert immediately with `git checkout -- <file>`
5. If tests pass — move to next item

## Step 4: Consolidate Duplicates

Look for:
- Near-duplicate functions (>80% similar) — merge into one
- Redundant type definitions — consolidate
- Repeated validation patterns — extract a common helper

## In This Project

`src/utils/validator.ts` has 4 functions repeating the same pattern:
1. Required check
2. Type check
3. Length check (min/max)
4. Format/regex check

These could be consolidated into a single `validateField()` helper.

## Rules

- **Never delete without running tests first**
- **One deletion at a time** — atomic changes make rollback easy
- **Don't refactor while cleaning** — separate concerns

Use the `refactor-cleaner` agent for detailed analysis.
