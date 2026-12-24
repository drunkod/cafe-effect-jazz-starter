# Jazz Tools in an Effect v4 application

Jazz is the local-first data layer. It is not a global singleton or a replacement for the application's authentication, domain rules, or explicit authority model. Start with a minimal schema and a disposable real database fixture; prove first meaningful record behavior before introducing a large data model.

## API and setup contract

Use the exact published packages frozen in the current repository. The historical Wequencer baseline was `effect@4.2.1` and `jazz-tools@2.0.0-beta.10`, but published-package and workspace-source APIs at the same Jazz version were not interchangeable (`jazz.createClient` was absent from the published baseline). Read actual declarations and version-matched docs. Do not copy APIs from another Jazz major/pre-release. Never claim a native/WASM/server capability solely because a source example showed it.

The pinned [Effect recipe](https://github.com/garden-co/jazz/blob/84908f5fc1481073192a57bcd2cc01272bfcd030/docs/content/docs/recipes/effect.mdx) describes `jazz-tools/effect` providing a scoped `Jazz` service; `Jazz.layer(config)` opens and closes its session, `Jazz.layerDb(session.db)` borrows an already-owned DB, and queries are Streams. These names are a reference, not a substitute for checking installed types. Keep Jazz runtime-specific code at the composition and adapter edges; domain/UI services remain testable via Layers.

## Data: one identity, explicit intent

- Separate a canonical persisted row from its derived UI projections. Persist stable IDs rather than recreating a record on each click.
- Use typed schema fields, validated parent relationships, and explicit operation intent (e.g. set a value rather than blindly toggle a remote value). Use transactions for related changes where the installed contract supports them.
- Define conflict behavior for simultaneous edits. Do not promise deterministic winner, cross-device clock or exactly-once delivery without evidence. A retry of an already accepted mutation must follow an explicit idempotency strategy, and an ambiguous acknowledgement must not be interpreted as a rejection.
- Define deletion and membership changes. Recreated or moved entities may represent a new lifetime; revalidate identity and scope rather than accepting stale events.

## Secure local-first sessions

Auth proves who the actor is; Jazz policy determines what the actor can read/write. Use the verified current account/session mapping, not a role, ID or username supplied by UI. Enforce roles/policies against every relevant row operation and parent relationship. A Viewer with a hidden button is not a denied native write until the policy actually rejects it. A backend operation should execute as the verified requester by default; reserve backend authority for isolated administrative services with explicit policy and check scope. No server authority token, auth secret or private state in browser code or evidence.

A session and subscription belong to a real lifetime (account × tenant/workspace × entity scope × generation as necessary). Scope them through Layers and resource acquisition/finalization, and cancel/clear on logout, navigation, account switch, revoke or disappearance of the target. Fence late callbacks and deferred results by that identity; reconnect cannot reinstate old authority or apply data to another context. A local replica may contain stale data, and refresh/cold offline behavior requires its own test. Avoid claiming all revocation/offline scenarios are automatically satisfied by local-first.

## Write and read evidence

Distinguish at least three stages:

1. Local application of a valid mutation; may be optimistic.
2. A durable acknowledgement at the selected tier (per the installed Jazz API).
3. Authorized independent readback or observation by another session.

The pinned Effect recipe documents write options that wait for a durability tier, rejection as `JazzWriteRejected`, other failures as `JazzError`, and `mutationErrors` for unwaited rejected writes. It also documents stream snapshots and interruption cleanup, transactional commit/rollback on success/failure, and serializable transaction rejection on conflict. Verify exact release behavior before reliance, especially cancellation after commit but before the acknowledgement. Never assume every observable local write is globally durable. Use expected typed errors and explicit pending/unconfirmed/failure states; retain useful drafts as appropriate. Do not blindly retry writes without verified scope, fresh read and idempotency.

## Auth, server, schema and migration

Keep server credentials and auth storage outside client imports; keep local test credentials synthetic. Use the version-matched Jazz backend adapter if the application has a server; the pinned Effect recipe documents `JazzBackend` and per-request authorization, rather than automatically granting `Jazz` service authority to every handler. Auth provider choice is separate from the DB; Better Auth was Wequencer's specific choice, not a requirement of every new app.

Author the schema and permissions in source. Use the installed Jazz CLI and repository's generation command to produce binding/app/policy artifacts. Check generated drift and typecheck. For schema evolution, Jazz documents schema versions connected by migration lenses that project data across supported old/new versions rather than rewriting every physical row. Verify the installed CLI and lens contract; test both fresh and copied disposable existing stores; run documented migration and reopen; validate old entity/account IDs and data remain intact, policy rejects wrong roles, and ordinary writes do not discard new fields. Never delete or overwrite a real data store just to fix a migration test. Record exact old/new schema versions and CLI output.

## Minimum tests for a real collaborative feature

The official testing guide distinguishes an in-memory local device session (no backend or remote peers required) from a backend test running the real policy and sync boundary. A passing device-only memory test proves local behavior, not remote authority, durable reload, replication or multi-user synchronization. Use separate fixture tiers and label the result accordingly.

- Pure model tests: schema parsing, explicit intended operation and stale data handling.
- Fake service Layer test: failures, cancellation, pending state, late observation and retry gate.
- Real disposable Jazz fixture: owner/editor allowed; viewer/nonmember denied by actual policy; wrong parent, cross-scope access, revoked/changed membership as relevant; stable row identity, transaction/no duplicate records, durability and reopen. Check both direct policy denial and ordinary allowed path independently.
- Real browser using the built app: two or more independent authenticated test contexts, sync, reload/reconnect/navigation, no writes from a read-only actor, same canonical ID/version. Never count fixture/API-only tests as browser evidence.

## Official references

Pinned upstream Jazz documentation (version-sensitive; use alongside installed types):

- [Quickstart](https://github.com/garden-co/jazz/blob/37dff65ee9654897810e589f13dc28cf8d08d1e8/docs/public/quickstart.md)
- [Effect v4 integration](https://github.com/garden-co/jazz/blob/84908f5fc1481073192a57bcd2cc01272bfcd030/docs/content/docs/recipes/effect.mdx)
- [Testing Jazz](https://github.com/garden-co/jazz/blob/37dff65ee9654897810e589f13dc28cf8d08d1e8/docs/content/docs/tooling/testing.mdx)
- [Local-first web client](https://github.com/garden-co/jazz/blob/37dff65ee9654897810e589f13dc28cf8d08d1e8/docs/content/docs/setup/web-client/local-first-client.mdx)
- [Durability tiers](https://github.com/garden-co/jazz/blob/37dff65ee9654897810e589f13dc28cf8d08d1e8/docs/content/docs/reference/durability-tiers.mdx)
- [Schema migrations](https://github.com/garden-co/jazz/blob/37dff65ee9654897810e589f13dc28cf8d08d1e8/docs/content/docs/schemas/migrations.mdx)

The exact Wequencer source reference is [upstream example](https://github.com/garden-co/jazz/tree/37dff65ee9654897810e589f13dc28cf8d08d1e8/examples/wequencer/apps/next-betterauth), not the authority for newer APIs or this starter's implemented behavior.
