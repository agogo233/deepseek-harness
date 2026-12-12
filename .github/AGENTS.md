# AGENTS.md — GitHub Actions

Only `workflows/docker.yml` is active. This fork intentionally does not restore upstream CI workflows.

## Docker workflow

- Triggers: `push`, `workflow_dispatch`.
- Builds and pushes `Dockerfile.DIY` to GHCR as `latest`, passing the source commit as the `DSH_CLIENT_COMMIT_HASH` build argument because the build context excludes `.git`.
- Permissions: `contents: read`, `packages: write`, `actions: write`.
- Keeps at least three recent workflow runs; smoke-tests an anonymous pull, `web`, `headless`, token URL, and printed output.
- Package visibility is not settable through the REST API with `GITHUB_TOKEN`. The first successful push creates the package, and the anonymous pull already succeeds for this public repository; when an anonymous pull is refused, set the package to Public once at `https://github.com/users/<owner>/packages/container/deepseek-harness/settings`.
- Required checks outside this repository are not controlled by repository workflow files.

## Verification

After pushing, inspect GitHub Actions runs for `workflows/docker.yml`, filter by the pushed head SHA, wait for completion, and read failed-job logs. Check the Docker build, smoke test, and artifact upload results when reported.
