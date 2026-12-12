# AGENTS.md — GitHub Actions

Only `workflows/docker.yml` is active. This fork intentionally does not restore upstream CI workflows.

## Docker workflow

- Triggers: `push`, `workflow_dispatch`.
- Builds and pushes `Dockerfile.DIY` to GHCR as `latest`.
- Permissions: `contents: read`, `packages: write`, `actions: write`.
- Keeps at least three recent workflow runs; smoke-tests `web`, `headless`, token URL, and printed output.
- Required checks outside this repository are not controlled by repository workflow files.

## Verification

After pushing, inspect GitHub Actions runs for `workflows/docker.yml`, filter by the pushed head SHA, wait for completion, and read failed-job logs. Check Docker build, smoke test, package visibility, cleanup, and artifact upload results when reported.
