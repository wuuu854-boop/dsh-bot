# Changelog

## 6.38.0 — 2026-12-15

- Long conversations keep existing Markdown and task rows mounted while the draft changes. Snapshot refreshes still update edited text, nested quotes, reasoning and pins.
- Search reuses one bounded query per unchanged history, merges results in stable timestamp order and builds snippets for the requested page. Consecutive pages can resume when all sources match. Live events, memory files and titles are read again.
- Group history uses an index for replies and one ordered merge per backfill. Markdown exports reuse a date formatter for the duration of the request.
- The panel shares element, form and dialog code. All five themes, both locales, desktop approval paths, the CLI and the on-disk format are preserved.
- Added regression tests for stream delivery, draft recovery, paging, eviction, history expiry and downloads. See [offline comparisons](docs/PERFORMANCE.md) for timings and the repeatable fixture.

[Release notes and checksum](docs/RELEASE.md) · [All commits](https://github.com/wuuu854-boop/dsh-bot/commits/main/)
