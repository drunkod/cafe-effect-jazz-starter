# Starter verification

Current setup uses PNPM. The initial npm receipts remain historical evidence from the original source acceptance; they are not PNPM install proof.

Scope: an original tiny task-list example, device-local Jazz, independent native policy fixture. No cloud backend or application sign-in is implemented. No browser binary was installed by this task.

## Current PNPM migration and verification

Baseline: [original npm template commit](https://github.com/drunkod/cafe-effect-jazz-starter/commit/79f93b35f94cdf73c5700837c6eda6a887e787ae). Node 24.24.0 + PNPM 12.11.2 pinned and actually run on Linux x64; no Mac or external deployment tested.

Application direct dependency versions remain exactly the same: Effect 4.2.1, Jazz Tools 2.0.0-beta.10, TypeScript 5.9.3, Vite 8.3.1, Vitest 5.0.2, Playwright 1.63.0 and @types/node 24.10.0. `pnpm import` used the prior npm v3 lock. All 158 unique application package/version pairs **and integrity values** match; no added or removed application pairs and no version upgrades. The PNPM v12 lock has a separate package-manager document with 15 manager/native-platform entries. Its peer snapshots and store layout differ from npm: application bundle size/module counts are not guaranteed identical to npm. The independently clean PNPM builds produced identical manifests.

New `pnpm-lock.yaml` SHA-256: `7701079bebb50ff913d0366033ee91e81e7d413a6fc29e21153e61c29380a43a`.

| Current command / proof | Exit | Actual result |
|---|---:|---|
| `pnpm import --store-dir <isolated-store>` | 0 | [Import receipt](../evidence/pnpm/import.txt); [graph comparison](../evidence/pnpm/lock-comparison.txt) shows 158/158 identical application identity/integrity |
| `pnpm install --frozen-lockfile --store-dir <isolated-store>` | 0 | [Initial registry install](../evidence/pnpm/install.txt): 97 platform packages, exact esbuild postinstall succeeded, lock unchanged |
| `pnpm install --frozen-lockfile --offline --store-dir <isolated-store>` (final config, clean checkout) | 0 | [Independent frozen install](../evidence/pnpm/clean-install.txt): 97 reused, 0 downloaded, no ignore-scripts, lock comparison exit 0 |
| `pnpm run verify` (migration worktree) | 0 | [Receipt](../evidence/pnpm/verify.txt): drift check, strict TS, 4 Vitest files 10/10 and Vite production build (986 modules) |
| `pnpm run verify` (separate clean checkout) | 0 | [Independent reproduction](../evidence/pnpm/clean-verify.txt): same 10/10, drift check, strict TS and build |
| Built artifact manifest comparison | 0 | [Matching hashes](../evidence/pnpm/build-manifest-sha.txt): `47accd1abb133bc7b4cb8b07ca4bc3b9396bb911be1f7b4834a3033eec5bda6a` for both sorted relative-file SHA256 manifests |
| PNPM preview parameter forwarding, final config | 0 | [Loopback smoke](../evidence/pnpm/preview-smoke.txt): built title at the intended 4179; no browser execution |
| `pnpm run typecheck` after preview correction | 0 | [Final config check](../evidence/pnpm/final-config-typecheck.txt) |
| `pnpm run test:browser --list` | 0 | [Discovery only](../evidence/pnpm/browser-list.txt) one real browser spec |
| Browser E2E | — | **UNRUN / BLOCKED**: [actual preflight](../evidence/pnpm/browser-preflight.txt), Playwright 1.63.0, neither pinned nor system Chromium executable present |

Narrow build-script policy: `esbuild@0.27.7` allowed after reviewing the platform executable/version check; `protobufjs@8.0.1` denied because its published postinstall is an advisory parent dependency-range warning; `fsevents@2.3.3` denied because its optional macOS tar already contains a prebuilt `fsevents.node`. The latter's exact [registry script metadata](../evidence/pnpm/fsevents-metadata.txt) includes `node-gyp rebuild` and the [published tar metadata](../evidence/pnpm/fsevents-package.txt) confirms the 163626-byte prebuilt file and matching integrity. No blanket build-script approval, no lifecycle suppression for the normal frozen install, and no macOS compatibility claim.

A preview check exposed a PNPM-specific CLI forwarding issue: the npm-style extra `--` was passed literally, making Vite start on default port 4173 ([pre-fix observation](../evidence/pnpm/preview-arg-check.txt), intentionally stopped by timeout). The final Playwright config uses `pnpm run preview --port 4179 --strictPort`. The real HTTP smoke returned the built title on 4179; a browser E2E is still not run. The two full verify receipts cover unchanged app source/config apart from this later Playwright command string; final config strict TSC and test discovery were rerun.

The migration-worktree verify log includes an automatic reinstall after changing the build policy (PNPM checked the unchanged lock and downloaded the same 97 platform packages in its default store). The independent clean verification used the complete final build policy from the beginning, followed the frozen install in the same checkout, and did not download packages. Keep install and run on the same checkout and store.

Receipts are terminal outputs with isolated checkout/store paths normalized; previous npm receipts remain untouched. No app, Jazz schema, generated bindings, migrations, tests or UI changes were made in this migration; only package-manager/test-runner commands, lock/config and docs/evidence.

## Historical initial npm tools and commands

Node 24.24.0, npm 11.21.3, Effect 4.2.1, Jazz Tools 2.0.0-beta.10, TypeScript 5.9.3, Vite 8.3.1, Vitest 5.0.2, Playwright 1.63.0.

Lockfile SHA-256: `7bdeb0e34f4f4af887a71029c779474919ee41e498c5a50907705d83f46db4b4`.

| Command / proof | Exit | Actual result |
|---|---:|---|
| `npm run test:fast` before first implementation | 1 | [RED](../evidence/red-behavior.txt): 3 behavior-specific command assertions failed (not a setup failure); temporary initial scaffold |
| `npm run test:fast` against pre-review reducer | 1 | [RED review](../evidence/red-review.txt): 2 concrete failures, draft lost and reconnect error overwritten by late write result |
| `npm ci --offline --ignore-scripts` | 0 | [Frozen install](../evidence/frozen-install.txt); lockfile hashes before/after match |
| `npm ci --offline` in a separate clean checkout | 0 | [Normal frozen install](../evidence/normal-ci.txt); 103 packages installed; lockfile comparison exit 0 |
| `npm run verify` final candidate | 0 | [Final receipt](../evidence/verify-final.txt): schema drift check, strict TSC, 4 Vitest files 10/10 tests, production bundle (1061 modules) |
| `npm run verify` after normal frozen install in separate clean checkout | 0 | [Reproduction](../evidence/clean-verify.txt): same 10/10 tests, strict TS, drift check, production build |
| `npm run test:browser -- --list` | 0 | [Discovery only](../evidence/browser-list-final.txt): one actual Playwright spec discovered, no browser executed |
| Browser E2E | — | **UNRUN / BLOCKED**: [preflight](../evidence/browser-preflight.txt) found no pinned Chromium or working system Chromium executable |

The receipt files include terminal output with only the isolated absolute checkout path normalized. Corresponding `.exit` files record command status; this is not CI evidence. The initial RED scaffold was worktree-local, not a separate published commit. The independent architectural review found a genuine read-stream terminal-state race and an optimistic-vs-settled browser assertion; both were corrected and the revised test suite rerun. The release tree is the source associated with the final verification; no browser PASS is inferred.

## What the tests prove

- Six Story cases: explicit trimmed add, explicit set of completion value with error, invalid/no-longer-present row guards, preservation of a separate draft, late write success and failure after terminal read failure.
- One actual-view HtmlScene case: typing + submitting through a rendered form, matching Command intent, and visible failure with retained input.
- Two real local-first in-memory Jazz integration cases: same row under repeated explicit set, stream observation, and validation before insert. Memory is not browser persistence.
- One real disposable Jazz policy authority case: creator insert/update, second identity's empty remote read and denied write, denied delete, exact row readback; test server only.
- Browser case definition: built app served with Vite preview, real user actions, local write settled before reload, and different profile isolated. Execution is still blocked. It does not even intend to test collaboration across accounts; that is an explicit future acceptance task.

For current projects run `pnpm install --frozen-lockfile` and `pnpm run verify` in your own clean checkout. For browser E2E, provision the matching Playwright Chromium through the supported official path or specify a compatible existing executable in `CHROMIUM_PATH`. Do not replace browser evidence with Story/Scene or a test listing.

For a new synchronized app, first author the actual authentication and ownership/membership policies, then qualify real backend persistence/migrations and multi-browser sync separately. See [Jazz local-first guide](JAZZ-LOCAL-FIRST.md).
