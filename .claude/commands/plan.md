---
description: Implementation planning — analyze requirements, identify risks, create phased steps. Requires user approval before any code is written.
---

Create a detailed implementation plan before writing any code.

## Process

1. **Restate** the requirements in your own words to confirm understanding
2. **Identify risks** — What could go wrong? What are the unknowns?
3. **Map dependencies** — Which files/modules will be affected?
4. **Create phased steps** — Break the work into concrete, ordered tasks
5. **Estimate difficulty** — Simple / Medium / Complex
6. **PAUSE** — Present the plan and wait for explicit user approval

## IMPORTANT: Do NOT write any code until the user confirms the plan.

## Plan Output Format

```
## Plan: <Feature Name>

### Requirements understood
<Restate what needs to be built>

### Risks & unknowns
- Risk 1: ...
- Risk 2: ...

### Files affected
- src/services/... (new)
- src/routes/... (modified)
- tests/... (new)

### Implementation phases

**Phase 1 — Data model**
- [ ] Step 1
- [ ] Step 2

**Phase 2 — Business logic**
- [ ] Step 3

**Phase 3 — API layer**
- [ ] Step 4

**Phase 4 — Tests**
- [ ] Step 5

### Difficulty: Medium
### Estimated changes: ~X files, ~Y lines

Awaiting your approval to proceed.
```

The user can respond:
- **"Go"** / **"Proceed"** — start implementation
- **"Change X"** — modify the plan
- **"Alternative?"** — explore different approaches
