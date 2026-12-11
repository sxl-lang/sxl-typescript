# SXL TypeScript SDK

**Beyond JSON. Built for an intelligent world.**

Official TypeScript and JavaScript SDK and Node.js CLI for SXL, an experimental human-readable structured exchange language.

The [central SXL repository](https://github.com/sxl-lang/sxl) owns the language specification and shared conformance fixtures. This repository owns the TypeScript SDK, CLI, implementation tests and npm publication. Language research is maintained in the central repository.

## Current status: Core 0.3 published

Version 0.5.1 of this SDK implements [Core 0.3](spec/core-0.3.md), including native date, timestamp, integer and decimal values, typed arrays and table columns. The published and public-install verified 0.5.1 patch corrects CLI JSON Unicode import ([issue #9](https://github.com/sxl-lang/sxl-typescript/issues/9)). The [historical Core 0.2 contract](spec/core.md) remains unchanged. Schemas, references, state synchronization and intent remain future work.

```text
{customers:@table(id,name,active)[
101|Alice|true
102|"Jane Doe"|false
]}
```

Tables decode to arrays of objects. ASCII identifier strings may be bare except reserved literals; other strings must be quoted. JSON interoperability is semantic, subject to JavaScript numeric and JSON conversion behavior.

## Getting started

Install the [official npm package](https://www.npmjs.com/package/@sxl-lang/core) using Node.js 22 or 24:

```sh
npm install @sxl-lang/core@0.5.1
```

```js
import { parse, stringify, fromJSON, toJSON } from "@sxl-lang/core";
const value = parse('{name:Alice,active:true}');
console.log(stringify(value));
console.log(fromJSON('{"id":1}'));
console.log(toJSON('{id:1}'));
```

ESM only, with TypeScript declarations and zero runtime dependencies. Browser CI tests the packed native ES module in Chromium, Firefox and WebKit; the CLI requires Node.js. In 0.5.0, `stringify(value, false)` disables tables and native structural declarations; use `{tables:false}` or `{structural:false}` to control them independently.

For development from a checkout, run npm ci, npm test, npm run test:package and npm run benchmark:extended.

## Command-line interface

The CLI is available from a built checkout via `node bin/sxl.mjs --help`. Install with `npm install -g @sxl-lang/core@0.5.1` and run `sxl --help`. Version 0.2.0 does not include the CLI. See the [CLI guide](docs/cli.md) for validation, formatting, JSON conversion and pipeline examples.

## Measured results

[Final 0.2 CI run 26](https://github.com/sxl-lang/sxl/actions/runs/47888696472) passed 189 extended fidelity comparisons. Across six 1,000-item synthetic fixtures, parsing time fell by 47–66% versus pinned v0.1. SXL 0.2 used fewer cl100k_base tokens than JSON and TOON on all six; agent records used 42.8% fewer than JSON and 11.1% fewer than TOON. Native JSON remains faster; gzip narrows size advantages. Historical real configuration fixtures include a counterexample to universal token savings. These serialization benchmarks do not establish LLM accuracy. See [methodology and results](docs/benchmark-methodology.md).

## Repository layout

- spec/ — pinned specification snapshots for package compatibility; normative authority is the [central repository](https://github.com/sxl-lang/sxl/tree/main/spec)
- src/ — TypeScript SDK implementation
- test/ — conformance and randomized tests
- benchmarks/ — reproducible comparisons
- docs/ — development and design documentation
- .github/workflows/ — automated verification

## Contributing

Treat documents as untrusted input; parsing never grants authority or executes operations. See the [development guide](docs/development.md), [changelog](CHANGELOG.md) and [SDK release policy](docs/sdk-release-policy.md). Contributions and evidence-based proposals are welcome through issues and pull requests.

License: [Apache License 2.0](LICENSE).

## SXL ecosystem

For other implementations, the normative specification, language roadmap and research, visit the [central SXL repository](https://github.com/sxl-lang/sxl). Package versions are independent of specification versions; implementations share the [portable conformance corpus](conformance/README.md).

## Resource policies

The 0.5.0 SDK retains configurable parser and serializer budgets and a dedicated ResourceLimitError. See [resource limits](docs/resource-limits.md) for defaults, compatibility and security boundaries. These budgets were introduced in 0.4.0; large documents may require overrides.

## Canonical encoding

Version 0.4.0 implements the optional [Canonical Encoding Profile 1](spec/canonical-1.md) via `canonicalize(value, {limits})`. It sorts object keys, expands tables and emits deterministic UTF-8 text without changing ordinary serialization. This API is absent from 0.3.0. The historical profile remains the default in 0.5.0. The historical Core 0.2 verification campaign recorded 68,988 cross-platform byte comparisons; finite test coverage does not prove universal conformance.

## Compatibility and versioning

See the [compatibility policy](spec/compatibility.md) for separate language, package and profile identifiers, explicit version selection and migration boundaries. No version header is introduced; Core 0.3 adds native syntax that historical readers reject.

## Native values (0.5.0)

```js
import { parse, stringify, canonicalize, toJSON } from '@sxl-lang/core';
const value = parse('@array(decimal)[12.50,18.99,24.75]');
stringify(value); // @array(decimal)[12.5,18.99,24.75]
canonicalize(value, {profile: 'sxl-core-0.3-canonical-1'});
// [@decimal(12.5),@decimal(18.99),@decimal(24.75)]
toJSON('@int(9007199254740993)', {native: 'string'}); // JSON string
```

The historical canonical profile remains the default and rejects native values. SDK `toJSON` rejects native values by default; explicit string projection loses type identity. Exact numbers use bigint-backed immutable values; timestamps normalize to UTC at nanosecond precision. The CLI also rejects native JSON conversion by default; `sxl to-json --native-as-string` explicitly enables lossy string projection. Version 0.5.0 adds `maxExactNumberDigits` (default 4096). See [Core 0.3 fixtures](conformance/core-0.3.json). Version 0.5.1 is published and public-install verified. Historical readers reject native syntax; negotiate Core 0.3 support before sending it. Ordinary JSON numbers remain JavaScript numbers; use explicit native exact values for precision-sensitive data.

## Release interoperability

The 0.5.0 release candidate passed native differential tests against pinned .NET and PowerShell revisions on Linux, Windows and macOS ([workflow evidence](https://github.com/sxl-lang/sxl-typescript/actions/runs/48695828922)). The 0.5.1 [publication workflow](https://github.com/sxl-lang/sxl-typescript/actions/runs/48837629205) verified registry integrity, clean installation and strict JSON Unicode import in both CLI table modes. [Post-merge native differential](https://github.com/sxl-lang/sxl-typescript/actions/runs/48837592742) also passed. This is finite test coverage, not proof of universal conformance.

## Upstream snapshot policy

`upstream-snapshots.json` records the immutable central specification and fixture revision. Local copies may retain historical status metadata; consult the central repository for current release status. Local copies support offline tests and preserve the npm package layout; they are not independently normative. Update the pin and corresponding files together through a reviewed PR. The Upstream snapshot integrity workflow compares every listed file byte-for-byte against the pinned central checkout. Language changes must originate in the central repository.
