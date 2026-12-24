# Start here — a new project from this template

## Create your own project

If this repository is marked as a GitHub template, use **Use this template** to create your new private project (new history, not a fork). Record the template URL and source commit or release in the first project README/ADR: the new repository's history does not preserve the original acceptance trail. If using a normal copy instead, record the same provenance. Verify the fresh target without editing the source template:

```sh
git clone <your-new-repository-url> fresh-project
cd fresh-project
node --version
pnpm --version
pnpm install --frozen-lockfile
pnpm run verify
git status --short
```

This is the smoke recipe for the new checkout, not a claim that a freshly generated GitHub repository was already tested. See [GitHub's template guide](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template), [Vite guide](https://vite.dev/guide/), [AGENTS.md standard](https://agents.md/), and the [pinned Jazz quickstart](https://github.com/garden-co/jazz/blob/37dff65ee9654897810e589f13dc28cf8d08d1e8/docs/public/quickstart.md).

## First 10 minutes (human or coding agent)

1. Read [AGENTS.md](AGENTS.md). Read the current `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml` and `.node-version`; do not adopt a newer API by assumption.
2. In your private checkout, run `node --version`, `pnpm --version`, then `pnpm install --frozen-lockfile` and `pnpm run verify`. Record the result; don't repin packages merely to make a local tool mismatch disappear. Verification runs schema drift, TypeScript, Vitest and the production build. It does **not** run a browser.
3. Run `pnpm run dev`, open its loopback URL and inspect the tiny task example using synthetic data. This browser session is device-local, not an authenticated collaborative app.
4. Describe your first vertical slice in [docs/architecture.md](docs/architecture.md) and [docs/acceptance.md](docs/acceptance.md). Give one agent the first RED assertion, a second the minimal GREEN implementation, and an independent reviewer the assembled candidate.

## Where to look, in order

| Need | Read |
| --- | --- |
| Non-negotiable behavior | `AGENTS.md`, `docs/acceptance.md` |
| Domain and authority | `schema.ts`, `src/domain/tasks.ts` |
| UI state and commands | `src/ui/Tasks.ts`, `tests/todo.story.test.ts`, `tests/todo.scene.test.ts` |
| Runtime and session lifetime | `src/browser/main.ts`, `docs/JAZZ-LOCAL-FIRST.md` |
| Actual Jazz evidence | `tests/todo.jazz.test.ts`, `tests/todo.policy.test.ts` |
| Real UI acceptance entry | `e2e/tasks.spec.ts`, `playwright.config.ts` |

Use `pnpm run test:fast` while iterating and `pnpm run test:integration` when changing the actual Jazz adapter/policy. `pnpm run test:browser` requires a compatible Playwright Chromium; browser listing is not execution. See the [README](README.md) for precise setup and results.

## Replace the starter example safely

- Set an application-specific package name, HTML title and unique Jazz `scope` in `src/browser/main.ts` **before** storing real data. Scope changes later may select a separate replica; do not erase or merge old data as a shortcut.
- Replace the task table and policy in `schema.ts`, then regenerate (`pnpm run generate`) and confirm `pnpm run check:schema`. Do not hand-edit generated files. For data that already exists, plan and test migrations before changing schema or scope.
- Adapt the domain types, UI model/commands, role policy tests and browser scenario to the first real feature. Retain the sample until your replacement passes its relevant tests; then remove dead sample files/tests. Update `test:fast` and `test:integration` paths if renaming tests. Do not retain a misleading README acceptance claim.
- Keep an explicit decision about when to add remote sync and verified identity; the local-only sample and server policy fixture do not prove a remote authenticated collaborative application.

## Optional navigation index

[CodeGraph v1.6.7](https://github.com/colbymchenry/codegraph/blob/v1.6.7/README.md) (MIT) is an optional local developer CLI. It can help an agent navigate callers and definitions; it is not an application requirement or a correctness gate. If the confirmed CLI version is already installed and local index creation is authorized, run from the project root:

```sh
codegraph --version
CODEGRAPH_TELEMETRY=0 codegraph init --local-only .
codegraph status --strict --json .
```

Use `codegraph explore` with a relevant symbol/query according to that version's help. No default automatic install, hooks, global MCP setup, or runtime dependency. Keep `.codegraph/` ignored; do not commit generated indexes or index credentials, real records, or private logs. Validate results against actual source and tests: dynamic dispatch, generated bindings and runtime test edges may be missed. If stale/incomplete, use ordinary Git/file search and report the gap. A prior [local reference workflow](https://github.com/drunkod/js-to-rust-slint-porting-template/blob/a61bc87f12d8212358618e8659236db1603b19bb/docs/PORTING.md) used the same tool. The starter is fully usable without CodeGraph.

## First handoff (copy and fill)

Use the [behavior issue template](.github/ISSUE_TEMPLATE/behavior.md) for a new slice and [pull request template](.github/PULL_REQUEST_TEMPLATE.md) to record its exact evidence.

- **Goal / acceptance:** one observable scenario and an excluded case.
- **Base / owner:** exact SHA and the agent owning each path, separate worktree/fixture.
- **RED:** exact failing test, expected failure and command.
- **GREEN / REVIEW:** smallest code + reviewer, exact source diff.
- **VERIFY:** commands, exits, test boundaries and blockers. Do not claim browser/native evidence from a faster mocked test.
