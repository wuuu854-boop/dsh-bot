# Changelog

## 6.38.1 — 2026-12-16

- Limit new native application consent prompts to one per turn. Keep saved DSH permissions and separate system input decisions intact.
- Protect the current prompt across Bot sessions. Discard stopped or superseded callbacks and report paused desktop tasks for review.
- Prevent repeated session navigation while the first request is still opening. Keep the stop action available.
- Cover overlapping prompts, cancellation, new turns and duplicate clicks with regression tests.

[Release notes and checksum](docs/RELEASE.md) · [All commits](https://github.com/wuuu854-boop/dsh-bot/commits/main/)
