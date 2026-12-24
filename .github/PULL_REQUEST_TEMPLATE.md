## Behavior and scope

- Issue/reference and intended observable behavior:
- Baseline SHA / candidate HEAD + tree:
- Changed boundaries, intentional exclusions:

## Evidence

| Check | Exact command | Exit / count / result | Evidence or blocker |
| --- | --- | --- | --- |
| RED on unchanged baseline | | | |
| GREEN / affected regressions | | | |
| Verify / typecheck / build | | | |
| Actual Jazz / policy / migration, if required | | | |
| Actual browser, if required | | | |

Use PASS, FAIL, BLOCKED, NOT RUN, or justified N/A. A mocked test, build, typecheck or screenshot is not browser/authority evidence.

## Review

- [ ] No weakened assertions; smallest intentional change.
- [ ] Validation, authority, resource scope and cancellation, retry/conflict and data durability checked where affected.
- [ ] Generated schema drift and relevant migration tests checked where affected.
- [ ] Exact version pins/lockfile and independent review recorded.
- [ ] No real credentials, private records, local indexes or unrelated changes in this diff.

Reviewer findings / corrections and remaining limitations:
