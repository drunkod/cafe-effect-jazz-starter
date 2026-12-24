# Agent assignment templates

Replace placeholders and give each agent a precise, independently verifiable task. These are instructions for cooperating agents, not permission to bypass user authorization or access real data.

## Lead / first slice

> Read AGENTS.md and the method/architecture/acceptance docs. On base `<exact SHA>`, define ONE small user-observable behavior from `<source / ticket>`. Specify schema, Model/Message/Command boundaries, permission/actor scope, resource ownership, expected durability, and what is out of scope. Identify the smallest meaningful failing test, relevant risk/negative cases, and actual commands. Coordinate independent worktrees, fixture IDs, store/port and allowed files. Do not invent missing APIs. Return a precise handoff and review gate, not a broad app generated all at once.

## RED / tests first

> Own test paths `<paths>` only on `<exact SHA>`. Write the smallest test that demonstrates `<observed behavior>`. Use the real declared entry point at the relevant boundary; mock only explicitly owned adapters where appropriate. Run on unchanged production code and record command, exit, expected failure. Confirm it fails for the behavior, not missing tools, timing hacks or syntax. Preserve existing assertions; include meaningful negative case if necessary. Hand off test patch plus raw evidence; do not alter production to make it pass.

## GREEN / implementation

> Start from `<exact SHA + RED patch>`. Reproduce the expected failure, then make the smallest production change that satisfies the test and existing contracts. Respect typed validation, scopes, authority, stable IDs, resource cleanup, durability and retry conditions. Do not weaken tests or widen privileges. Verify exact RED command now passes, rerun affected regression/type checks, and return diff, candidate SHA/tree, command outputs and exclusions. Work in a separate worktree with synthetic data only.

## Independent REFACTOR / audit

> Review `<base>` → `<candidate>` and the actual RED/GREEN evidence. Check observable behavior, schema, typed errors, service/Layers boundaries, authorization by native provider, lifetime/cancellation, concurrency, retries, persistence and migration impact. Check actual installed API versions. Report concrete findings with file/symbol and consequence; prefer a narrow test-backed correction. No redesign or unrelated cleanup. Reverify any changed candidate and record exact head/tree, commands, results and unresolved limits. Do not call unit tests browser or policy acceptance.

## VERIFY / integration and browser QA

> On exact candidate `<SHA/tree>`, run the declared clean/frozen install if needed and permitted, then build/typecheck/affected tests. If the feature requires native Jazz or browser acceptance, use a real disposable store and synthetic independent identities on an authorized supported runner. Assert actual entry point, same record/version and observed permission/visibility/reload/write behavior where required. Save sanitized logs, exact command/exit/count and relevant screenshots; if runtime unavailable mark BLOCKED with the concrete missing prerequisite. Do not fabricate screenshots, use real data, modify unrelated worktrees, or deploy. Report independent evidence, not another agent's historical PASS.

## Integrator merge/readback

> Compare exact branch bases, preimage/changed paths, test evidence and independent review. Resolve overlapping changes explicitly. Build and verify the assembled candidate before claiming integration. Include a short acceptance matrix and actual test commands; preserve previous reproducible evidence. Only save to the authorized repository/branch; do not alter main/permissions/live records or trigger CI/deploy by default. If a necessary authorized write is blocked, retain local artifacts and report the blocker.
