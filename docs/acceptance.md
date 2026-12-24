# Acceptance and evidence template

Fill this for each narrow slice. The existence of a test file or a mock fixture is not a passing application test.

## Scenario

- Ticket/reference and exact baseline SHA: **TBD**.
- Given: synthetic actors, seeded authorized records, expected permissions and initial state.
- When: one user action through the product entry point.
- Then: observable result, same entity/version where relevant, durable acknowledgement and independent observer/readback where required.
- Negative: wrong role/actor/tenant, invalid payload, conflict, unavailable service, cancellation, stale response, retry or reconnect as relevant.
- Out of scope: list cases not claimed by this slice.

## Boundary matrix

| Check | Exact file / command | Required assertion | RED | Candidate result |
| --- | --- | --- | --- | --- |
| Pure domain/Schema | TBD | invariant + invalid input | NOT RUN | NOT RUN |
| Story | TBD | message, Model, Command intent | NOT RUN | NOT RUN |
| Scene | TBD | actual UI event and observable view | NOT RUN | NOT RUN |
| Play/runtime | TBD | test Layers, cancellation or clock | NOT RUN | NOT RUN |
| Native Jazz | TBD | real allowed/denied access, persisted identity | NOT RUN | NOT RUN |
| Browser | TBD | actual built application, independent contexts as applicable | NOT RUN | NOT RUN |

Rows may be marked N/A with explanation if not applicable. A browser runner unavailable means `BLOCKED` for browser testing, not `PASS`. Do not call a jsdom/Story/Scene/Play run an E2E. Do not rerun or simulate production data to compensate for a blocked fixture.

## Evidence record

- Git: branch; baseline SHA; candidate HEAD and tree; clean/dirty status, exact diff/stat; list changed paths.
- Toolchain: actual runtime versions and lockfile; fixture type, app entry point, isolated port/store, and browser provenance if applicable.
- For each command: exact invocation, working directory relative to repo, expected behavior, raw log path, exit code, test count, duration and verdict. Distinguish actual RED on baseline from missing setup.
- Browser: separate test identities and contexts; screenshots with only synthetic data; observed entity IDs/version and relevant read/write/reload counts; exact build/runner. Screenshots alone cannot prove authorization, persistence or delivery.
- Review: reviewer, observed findings, fixes and exact new head. Excluded scenarios and precise remaining blockers.

## Example collaborative acceptance (use only if appropriate)

Owner and Editor can update a record through the actual UI; Viewer can read but cannot write by native policy. Two independent browser sessions see the same entity after a successful durable write, with no full reload needed if live sync is a requirement. A wrong-workspace lookup does not expose the record. Test revocation and cleanup without changing actual accounts. Assert both local state and server/peer results when the intended durability level includes them. This is a scenario template, not proof that the starter already implements multi-user features.
