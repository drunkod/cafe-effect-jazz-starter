---
name: One observable behavior
about: Define a small test-first product slice
---

## Behavior

- **Given:** actor, initial state and synthetic fixture.
- **Action:** one user-visible event through the intended entry point.
- **Result:** observable change and important invariant (same record, permission, durability where relevant).
- **Negative case:** one denied, invalid, stale or concurrent path, when relevant.

## Scope

- Baseline SHA / reference:
- In scope / explicitly excluded:
- Ownership (paths/agents), independent fixtures and lifetimes:

## First RED

- Test path and exact command:
- Expected behavioral failure (not dependency/setup failure):

## Acceptance

Required boundaries: pure / Story-Scene / runtime / actual Jazz / real browser (select as needed). Define measurable results and the evidence required before declaring the slice complete. Mark unneeded boundaries N/A with rationale; do not treat unrun checks as PASS.
