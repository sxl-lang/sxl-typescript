# Migration ownership inventory

Approved architecture: sxl-lang/sxl#45. Implementation: #1.

## Central ownership

Language specification, portable fixtures, roadmap, design proposals, cross-language research and LLM evaluation. Research workflows context-pilot, large-context, llm-campaign, llm-evaluation, promptfoo-pilot and reproducible-evaluation execute only in the central repository. Their inherited copies are retained temporarily for history and offline test continuity. Do not configure inference credentials in the SDK repository.

Research scripts and their tests include campaign, context-pilot, large-context, llm, openrouter, instruction-profiles, promptfoo and reproducible-evaluation. Historical result JSON and research documentation remain central records. Before removing SDK copies, verify central research builds against a pinned SDK checkout and audit shared imports (especially datasets.mjs).

## SDK ownership

Source, CLI, package metadata and lockfile, package/browser tests, parser and serializer tests, size/compare/resource-overhead/native-profile benchmarks and release readiness. Native corpus and native-types experiments require dependency review before final placement. Local specification and fixture snapshots remain byte-verified against upstream-snapshots.json.

## Cutover gates

Verify independent SDK CI; adapt central research and ecosystem workflows to pinned SDK checkout; verify offline research and differential parity; propose cleanup PRs for owner approval. Preserve original history and historical release tags. No paid evaluation or publication is authorized by this migration.

## Implemented checkpoint

Central PRs #50–52 and SDK PRs #2–3 are merged. Research execution and copied results have been removed from the SDK; shared benchmark dependencies and historical documentation remain. Central documentation is authoritative. Final verification and issue closure are tracked in sxl-lang/sxl#45 and #1.
