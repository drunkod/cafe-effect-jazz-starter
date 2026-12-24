# Architecture decision template

Fill in this file when selecting the first application feature. One shared persisted record can be projected into many views; a read model is not a second record. Keep the starter sample small and domain-agnostic.

## 1. Product and boundaries

- User, observable workflow, and why it matters: **TBD**.
- In scope / explicitly excluded: **TBD**.
- Reference behavior, exact source/version, evidence limits: **TBD**.
- Baseline commit and version pins (package manager, Node, Effect v4, Jazz Tools, browser if applicable): **record from manifest/lockfile and actual tool versions**.

## 2. Dependency direction

```text
User action → typed Message → pure update → Model + Command(s)
        render ← Model
Command execution/Subscriptions → service contracts → scoped Layers/adapters
                    ↑                            ↓
                results/messages       Jazz client/session ↔ sync authority
                                                 ↓
                                     authorized persistent records
```

Separate `domain` pure logic and schemas, `ui` components and runtime messages, composition/runtime at browser/server edges, and persistence/adapters. The exact directories can evolve if import boundaries remain clear. Never import server-only authority or auth secrets into browser modules. The single canonical entity belongs to Jazz; projections and view state are not persistence.

## 3. Typed contracts

For each operation record: validated input, result, tagged expected errors, required services, actor and tenant/entity scope, permission policy, and whether it is read/write/subscribe. Explicitly document stable entity identity, action intent, conflict/retry semantics and durability level. Unexpected defects stay visible. A stale response must not apply to a new user or workspace.

| Operation | Typed input/result/errors | Service / owner | Authority and durability |
| --- | --- | --- | --- |
| TBD | TBD | TBD | TBD |

## 4. UI model and resources

List Model states (loading/empty/ready/failure/pending/unconfirmed as applicable), messages, Commands, Subscriptions, and source of truth. Include cancellation/cleanup on navigation, logout, target removal, reconnect and session expiry. Resource owner and cleanup must be explicit, not an unmanaged global singleton. Only trust validated current context. UI visibility is separate from permissions.

| Resource | Constructor / owner | Scope identity | Release and negative cases |
| --- | --- | --- | --- |
| TBD | TBD | account × workspace/session × generation | TBD |

## 5. Data and policies

- Entity schema, stable IDs, relationships, and role/permission table: **TBD**.
- Authenticator's verified user → canonical Jazz account mapping: **TBD**, never chosen by raw browser metadata.
- Schema generator, generated artifacts, migration steps and compatibility evidence: **TBD**.
- Local applied / durable acknowledgement / peer observed semantics: **TBD**; no unsupported exactly-once or offline-boot claims.

## 6. Tests and review

Link the first failing acceptance test in `acceptance.md`; identify pure Story/Scene cases, runtime Play cases, real native/backend tests, browser journeys and why each is required. Review typed boundaries, role policy, resource cleanup, old/new data and stale-result behavior. Explain intentionally deferred tests and blockers. Do not change production permissions or real data merely to validate a design.
