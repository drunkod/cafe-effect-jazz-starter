# Café practices v2: test-first development with AI

## Purpose

Start a project by making behavior explicit, not by generating a large app. The design combines typed Effects and Elm-style UI transitions with independent tests on real service boundaries. Use a single narrow slice that a user could recognize, then repeat. This document adapts the principles recoverable from Café and the Wequencer/Patchboard project documentation. It does not import Café's old framework, deployment stack or business domain.

## Standard cycle

| Stage | Owner | Deliverable |
| --- | --- | --- |
| Frame | Lead / product | One use case, exact baseline, scenario and exclusions; schema and resource/authority ownership |
| RED | QA / test author | Small test of the requested observable behavior; recorded failing run on the baseline for the expected reason |
| GREEN | Implementer | Minimal production change; rerun RED and nearby tests, without weakening the assertion |
| REFACTOR | Independent architect | Findings by exact file and observed consequence; fixes preserve behavior; no gratuitous rewrites |
| VERIFY | Integrator / independent QA | Exact candidate, declared build and verification commands, appropriate integration/browser tests, reproducible evidence and limitations |

Repeat with the next smallest coherent behavior. For a test defect, document the correction; do not silently make failing tests accommodate wrong behavior. Design a genuinely useful test before code; do not demand artificial tests for typo-only or documentation changes. For visual-only work, compare real before/after screenshots rather than brittle static-markup tests.

## Match tests to boundaries

| Boundary | Test mechanism | What it can establish |
| --- | --- | --- |
| Domain/schema | Pure tests and property tests | Explicit transitions, validation, invariants, impossible/expected error states |
| Effect UI | Story, then Scene | Message → Model/Commands; user interactions through rendered view and command results; deterministic ordering |
| Runtime component | Play / TestHost and test Layers | Real command/subscription behavior in test runtime; cancellation, cleanup, virtual time; not browser behavior |
| Persistence/authority | Real Jazz test session, temporary storage, synthetic identities | Policy enforcement, transaction behavior, durability, conflict/restart/migration behavior actually exercised |
| Actual product | Browser E2E on exact built app | User-observable UI, navigation, accessibility, independent sessions, synchronization and reload where required |

Prefer many fast Story/Scene tests, a few Plays where runtime matters, and focused real integration and browser scenarios. Use `Story.explore` and deterministic schedules where supported; `TestClock` for time-dependent Effects; named Cases for reusable states; timeline/replay for diagnosis. Typechecking and screenshots do not replace behavioral tests. A mocked adapter test does not establish Jazz policy or durability. A server test does not establish browser behavior.

## Effect architecture rules

Treat effects as values with typed success/error/dependency channels. Compose with named `Effect.fn`, `Effect.gen`, and services/Layers where boundaries benefit from injection. Keep domain decisions pure where possible, and use schemas at untrusted boundaries. Run Effects at entry/exit adapters (runtime, HTTP handler, CLI). Explicitly own resources in scoped lifetimes; interruption must end subscribers, timers, sessions and other resources. Bound concurrency and revalidate actor/tenant/identifier before accepting results. Retry only when the operation's semantics allow it. Expected failures are typed; unexpected defects remain visible.

## Reproducible AI team handoff

Make one worktree per independent assignment. Pin branch/base, touched paths, allowed dependency changes, test requirements and forbidden actions. Accept changes only through an integrator. Record exact package versions, lockfile, commit/tree, commands and exit codes. Record missing runner/access honestly; `BLOCKED` is not a product failure unless a product defect was actually observed. A previous green SHA or another worker's report is not evidence that the present SHA passed.

### Adopt it in a new project

1. Use the template's actual lockfile and documented setup. Build its verified sample; do not silently upgrade dependencies.
2. Fill in `architecture.md` and `acceptance.md` for the first product feature. Replace the sample behavior with your own vertical slice.
3. Select the affected boundaries and test identity/permission model before implementing. Confirm whether the feature needs actual Jazz/server/browser fixtures.
4. Give agents the roles in `agent-prompts.md` and let the integrator reconcile a single candidate.
5. Keep external release/deployment separate, with explicit permission. Release evidence is only as strong as its actual checks.

## Sources and version notes

- [Café development contract, exact upstream snapshot](https://github.com/Effect-TS/cafe/blob/24b11ca81ff476386c5b428d425ad2ee50cb4c66/AGENTS.md): the original red/green, real infrastructure, Story/Scene/API/browser and worktree loop. Its earlier Foldkit/Cloudflare setup is historical; reuse the method, not the old APIs.
- [Wequencer V1 reference map](https://github.com/drunkod/wequencer-effect-ui/blob/bbcd96676640986817bff838e13b369a06122de6/docs/reference.md): the project explicitly names the separate Café practices v2 material and pins its source comparisons.
- [Wequencer V2 agent contract](https://github.com/drunkod/wequencer-effect-ui-v2/blob/61a3fd6ef96148b34d75e8652ef60272c64a064c/AGENTS.md), [architecture](https://github.com/drunkod/wequencer-effect-ui-v2/blob/61a3fd6ef96148b34d75e8652ef60272c64a064c/docs/architecture.md): a domain-specific application of the method to Effect UI/Jazz; not a template for copying its music domain.
- [Patchboard development cycle](https://github.com/drunkod/agent-staff-board/blob/5dad38a96f049557e0a739ee7da471c54a5753b1/docs/DEVELOPMENT_CYCLE.md), [Effect TS 4 practices](https://github.com/drunkod/agent-staff-board/blob/5dad38a96f049557e0a739ee7da471c54a5753b1/docs/EFFECT_TS_PRACTICES.md): methodology and architecture addendum; historical package versions differ from later Wequencer.
- [Effect UI testing index, Effect 4.2.1 source](https://github.com/Effect-TS/effect/blob/97bb35b0d030a3423dd7ddb3517adfe7a1e4592b/ai-docs/src/90_ui/10_testing/LLMS.md): Story/Scene/Play, TestHost, Cases, deterministic runtime and timeline/replay.
- [Official Effect v4 agent guide](https://github.com/Effect-TS/effect/blob/main/LLMS.md) and [Effect coding agent skills](https://github.com/Effect-TS/skills): consult matching installed versions, because main may evolve.

The template's own package manifest and frozen lockfile determine its actual runtime. Wequencer previously pinned Effect 4.2.1 and published Jazz 2.0.0-beta.10. That is historical provenance, not proof that any newer release or same-version workspace source is interchangeable.
