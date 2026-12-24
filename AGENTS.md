# Agent contract: Café × Effect v4 × Jazz

Read [START-HERE.md](START-HERE.md) for onboarding, and the [behavior issue](.github/ISSUE_TEMPLATE/behavior.md) and [PR evidence](.github/PULL_REQUEST_TEMPLATE.md) templates for handoffs. Read `docs/METHODOLOGY.md`, `docs/architecture.md`, `docs/acceptance.md`, and `docs/JAZZ-LOCAL-FIRST.md` before changing behavior. The installed package types and lockfile, not examples from another release, are the API authority.

Use the exact PNPM version in `packageManager`, install with `pnpm install --frozen-lockfile`, and run `pnpm run verify`. Keep the narrow version-scoped build-script permissions in `pnpm-workspace.yaml`; never approve all dependency scripts.

## One behavior, one evidence chain

1. Identify a vertical slice and one observable acceptance criterion. Record the current base commit and a reference (specification, issue, or pinned source). Preserve existing behavior; list explicit exclusions.
2. **RED:** Add the smallest failing test at the appropriate boundary. Run it on the unchanged implementation and record its command, exit code and expected failure. A missing dependency or tool is a blocker, not RED.
3. **GREEN:** Make the smallest production change; rerun that exact test and adjacent regressions. Do not weaken assertions, change the problem, or swallow errors to make a run green. If the test was wrong, explain why and repeat RED with a reviewer.
4. **REFACTOR:** Review pure transitions, types, ownership, cancellation, errors, concurrency and persistence. Refactor only while observable tests stay green.
5. **VERIFY:** Execute the repository's declared verification commands and relevant boundary tests. Distinguish Story/Scene, Play, service/Jazz integration, and actual browser tests. `PASS`, `FAIL`, `BLOCKED`, and `NOT RUN` are distinct. Save exact head/tree and raw command/exit evidence. Screenshots are supplemental.

## Architecture

- Keep deterministic domain logic and UI Model/Message/update/view free of I/O. Use Effect UI Commands for effects, scoped Subscriptions for observations, and Layers for service dependencies. Keep runtime execution at application edges.
- Validate external and persistent inputs with schemas; model expected errors with distinguishable tags and surface defects. Prefer named `Effect.fn` and `Effect.gen` for nontrivial reusable effects; do not introduce needless wrappers around pure helpers.
- Pin compatible Effect v4, Effect UI, Jazz and Node versions. Check installed declarations and matching official source before adopting any sample. Historical Foldkit APIs and Classic Jazz 0.x examples are not drop-in replacements for these pins.
- Jazz owns persisted entities and permission policies. Bind a client to the verified account and current workspace/tenant/entity scope; cancel and dispose it on lifetime changes. A disabled control is not authorization. Never expose backend authority or session credentials to client code.
- Give writes explicit intent and stable identity. Distinguish optimistic/local observation, durability acknowledgement and another client's observation. Do not infer persistence from UI state. Reject or revalidate ambiguous/stale context; retries need an explicit idempotency policy.
- Generate Jazz schema artifacts with the pinned CLI from authored definitions, check drift, and test migrations on disposable old/new stores. Never edit generated artifacts by hand or delete existing data merely to make a migration pass.

## Team workflow

Separate worktrees/branches, fixture identities, ports and data directories for independent tasks. Name an integrator and an independent reviewer. Reconcile contracts and test evidence at one exact candidate SHA before declaring completion. No concurrent ownership of the same files without agreement. Keep credentials, real records, local database files and private logs out of commits. Never deploy, widen permissions, or publish private material by default. Use synthetic fixtures; perform destructive or external operations only within explicit authorization.
