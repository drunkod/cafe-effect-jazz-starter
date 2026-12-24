# Initial starter verification

Scope: an original tiny task-list example, device-local Jazz, independent native policy fixture. No cloud backend or application sign-in is implemented. No browser binary was installed by this task.

## Exact tools and commands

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

Run `npm ci` and `npm run verify` in your own clean checkout. For browser E2E, provision the matching Playwright Chromium through the supported official path or specify a compatible existing executable in `CHROMIUM_PATH`. Do not replace browser evidence with Story/Scene or a test listing.

For a new synchronized app, first author the actual authentication and ownership/membership policies, then qualify real backend persistence/migrations and multi-browser sync separately. See [Jazz local-first guide](JAZZ-LOCAL-FIRST.md).
