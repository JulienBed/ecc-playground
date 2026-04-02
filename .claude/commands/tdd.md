---
description: Test-Driven Development — write failing tests first, then implement. Enforces 80%+ coverage. Delegates to the tdd-guide agent.
---

Guide TDD implementation following the strict RED → GREEN → REFACTOR cycle.

## Never skip the RED phase. Never write code before tests.

## Workflow

### Phase 1 — RED (Write failing test first)

1. Identify the function/feature to test
2. Write a test that describes the expected behavior
3. Run it and **verify it fails**:
   ```bash
   npm test
   ```

### Phase 2 — GREEN (Minimal implementation)

4. Write the **minimum code** to make the test pass
5. Run tests again — verify they pass

### Phase 3 — REFACTOR (Improve)

6. Clean up code while keeping tests green
7. Check coverage:
   ```bash
   npm run test:coverage
   # Target: 80%+ on all metrics
   ```

## Edge Cases to Always Test

- Null/undefined input
- Empty arrays/strings
- Boundary values (min/max)
- Error paths (not just happy path)
- Special characters

## Coverage Standards

- **80% minimum** for all code
- **100% required** for auth, security, core business logic

## In This Project

Current coverage: ~32% — well below the 80% threshold.

Functions missing tests in `src/services/task.service.ts`:
- `updateTask` — not tested
- `deleteTask` — not tested
- `getTasksByUser` — not tested

Use the `tdd-guide` agent for detailed guidance.
