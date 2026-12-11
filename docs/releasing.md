# Releasing the SXL TypeScript SDK

The existing npm package `@sxl-lang/core` retains its identity and version history. The central [SXL repository](https://github.com/sxl-lang/sxl) owns the specification. This repository is the approved SDK publication destination; 0.5.0 and 0.5.1 were published here.

## Publisher configuration (migration completed)

The owner must configure npm trusted publishing for GitHub organization `sxl-lang`, repository `sxl-typescript`, workflow `npm-release.yml`, environment `npm-release`, with direct publication permitted. Configure the protected GitHub environment and main-only deployment rules where supported. Disable the old publisher before enabling the new one. Set repository variable `SXL_NPM_RELEASE_ENABLED=true` only after the migration is verified and approved. Never copy credentials or publish from a pull request.

## Release procedure

After passing CI and explicit owner authorization, dispatch Publish npm package on main with the exact unpublished package version. The workflow uses Node 24, npm 11.6.2, OIDC and provenance, reruns tests and benchmarks, packs the artifact, rejects existing registry versions, verifies registry integrity and clean installation, and creates a GitHub release at the published commit. Never reuse a published version. If publication succeeds but follow-up fails, verify registry integrity and rerun only failed follow-up jobs; do not republish.

ESM only, Node >=22; packed browser tests cover Chromium, Firefox and WebKit. Historical release tags and provenance remain in the central repository.

The owner authorized retaining the repository publication gate at true after the verified 0.5.0 release. This does not authorize future releases: each manual dispatch requires explicit owner approval. The 0.5.1 release also verifies strict JSON Unicode import against the public package in both CLI table modes. Verified 0.5.1 release: https://github.com/sxl-lang/sxl-typescript/actions/runs/48837629205. Verified 0.5.0 release evidence: https://github.com/sxl-lang/sxl-typescript/actions/runs/48697877589.
