# Changelog

## 6.38.0 — 2026-12-15

- Long conversations keep existing Markdown and task rows mounted while the draft changes. Snapshot refreshes still update edited text, nested quotes, reasoning and pins.
- Search reuses one bounded query per unchanged history, merges results in stable timestamp order and builds snippets for the requested page. Consecutive pages can resume when all sources match. Live events, memory files and titles are read again.
- Group history uses an index for replies and one ordered merge per backfill. Markdown exports reuse a date formatter for the duration of the request.
- The panel shares element, form and dialog code. All five themes, both locales, desktop approval paths, the CLI and the on-disk format are preserved.
- Added regression tests for stream delivery, draft recovery, paging, eviction, history expiry and downloads. See [offline comparisons](docs/PERFORMANCE.md) for timings and the repeatable fixture.

## 6.37.0 — 2026-12-15

- Redesigned the task rail, conversation view, composer, onboarding and Computer Use panel. Five illustrated themes retain their existing preference IDs.
- Added draft-only starters, a keyboard-accessible theme picker and a task actions menu.
- Sized the interface to the DSH panel. Confined attachment previews, drag and drop, paste handling and task shortcuts to the plugin.
- Kept screen previews at their original aspect ratio. Release shared media when a tab closes, including streams returned after the picker outlives the panel.
- Added offline browser tests for narrow slots, theme persistence, keyboard navigation, media cleanup and repeated mount and disposal.

## 6.36.0 — 2026-12-15

- Added native DSH Computer Use to Bot tasks. The new Desktop panel shows the actual model, host route, pending user permissions and recent readbacks. It supports automatic, observation-only and off modes.
- Added the scoped `bot-desktop` skill for PTC, standalone programs and direct CUA. DSH remains responsible for application and system input permissions. Explicit model choices now survive catalog refreshes.
- Require fresh, in-window observations. Prevent competing writes, stale control IDs and repeated submissions on unchanged screens. Include nested calls in task budgets.
- Added `界面验收：` and `UI check:` assertions, review status, safe restart instructions and a session-free `desktop` CLI command. Redact native payloads in Bot activity records and keep desktop notification content to counters and status.
- Added offline regressions and a disposable [Windows practice app](docs/COMPUTER_CONTROL.md).

## 6.35.0 — 2026-12-15

- Added search pagination, result counts and failed-page retry. The UI requests compact group snippets and fetches full context when needed.
- Preserved the order of group messages that share a timestamp across pages. Delayed imports now keep the latest 300 messages in chronological order.
- Added API and browser regressions for search, backfills and same-time page boundaries. Existing time-only history and full group search responses remain available.

## 6.34.0 — 2026-12-12

- Added a cross-bot task overview, search and status filters, daily usage meter, and the session-free `overview` CLI command.
- Isolated drafts, quotes, pending uploads and send results by conversation. Stale navigation and delayed reads cannot replace the selected task.
- Fixed private search, pins and Markdown export. Earlier hits open with context. Group history keeps 300 messages and reply targets after restart.
- Repaired delegation retries and receipts, concurrent submission handling and cleanup. Preserved per-run usage and budget details through reloads.
- Suspended writes on unrecoverable state and removed startup deletion of unlisted memory folders.
- Added isolated server and browser tests covering recovery, navigation races, partial failures and narrow layouts.

## 6.33.0 — 2026-11-26

- Bug: `browser_driver.py` was missing the `os` import used by automatic profile detection; auto profile would crash.
- Browser driver: add `setup` for optional Playwright/browser installation, `--profile auto` for Edge/Chrome/Firefox profiles, and captcha/blocker detection.
- Browser driver: WebKit verified 60/60 with scrollDelta 0 (1.96s).
- Quota: daily cap is configurable in settings and resets at local midnight; per-run/thread/daily labels clarified.
- CI: add browser-driver and configurable daily-cap guards.
- No QQ changes.

## 6.32.0 — 2026-11-26

- Bug: daily token quota now resets at local midnight instead of UTC midnight.
- Bug: Chromium profile copying accepts both `User Data` and `User Data/Default`; Firefox profile copying uses the Firefox profile directory.
- Bug: `web_batch` now prefers the currently active browser window before falling back to a fixed browser order.
- UX: daily token cap is configurable in settings, with a clear explanation; per-run and daily labels no longer use ambiguous “max token” wording.
- Cleanup: removed the non-functional browser-driver `--keep-open` option and fixed its status reporting.
- Added/updated checks for the daily cap and browser driver paths.
- No QQ changes.

## 6.31.0 — 2026-11-26

- Cross-browser: add optional Playwright driver (`scripts/browser_driver.py`) for Edge, Chrome, Firefox and WebKit; supports persistent profiles and CDP attach.
- Verified 60/60 with scrollDelta 0 on Edge (1.28s), Chrome (1.29s) and Firefox (2.51s); Playwright remains optional and falls back to Chromium-only `web_batch`.
- Quota: add a persisted daily token ledger with an 80% warning, 100% hard stop and settings display; keep per-run 50/80/90 warnings, reasoning-token accounting and profiles.
- Add driver/quota guards and documentation (`docs/BROWSER_DRIVER.md`, `docs/GITHUB_RESEARCH_BROWSER_QUOTA.md`).
- No QQ changes.

## 6.30.0 — 2026-11-26

- Compatibility: `web_batch.py` now accepts `--browser auto|edge|chrome|brave|chromium|firefox` and detects the address bar by geometry instead of hardcoded Edge AutomationId. Edge and Chrome both verified at 60/60 with scrollDelta 0.
- Compatibility: Firefox has no usable UIA address bar in the current profile; the batch path now fails explicitly instead of silently guessing.
- Quota: add a 90% token warning and show current-run token usage alongside thread usage.
- CI guards cover browser option, address helper and the 90% warning.
- No QQ changes.

## 6.29.0 — 2026-11-26

- Automation: add a no-scroll DOM batch path for quiz/form filling (`scripts/web_batch.py` + `scripts/address_exec.ps1`). It fills all controls in one page-side script instead of scrolling through UIA controls.
- Verified on a 60-question mock: 60/60 filled, 0 failures, scrollDelta 0, 1.86s; the page stays at the top with no visible flicker.
- The bot prompt now prefers the batch path for long forms; submit remains one explicit click.
- Add `scripts/check-web-batch.cjs`; CI guards the batch path.
- No QQ changes.

## 6.28.0 — 2026-11-26

- Budget: count reasoning tokens in the run quota, thread token display and assignment stats; previously they were omitted.
- Budget: add a 50% token warning with remaining amount, keep the 80% warning, and use one shared warning path for time/tools/token.
- Settings: add Economy / Standard / Deep budget profiles and show this thread’s cumulative tokens against the per-run cap.
- Add `docs/AUTOMATION_OPTIMIZATION.md` and `scripts/check-budget.cjs`; CI now guards token accounting and quota UI.
- No QQ changes.

## 6.27.0 — 2026-11-26

- UX close-out: add `docs/UX_REPORT.md` with the full fix list, automated evidence and the remaining laptop-only visual checks.
- No runtime behavior changes; no QQ changes.

## 6.26.0 — 2026-11-26

- UX: Deck empty states now explain what will appear after a task runs instead of showing only “no history/activity”.
- UX guards cover the empty-state hints.
- No QQ changes.

## 6.25.0 — 2026-11-26

- UX/a11y: Bot and group editor dialogs now trap keyboard focus inside the dialog, skip hidden/disabled controls, and restore focus to the opener on close.
- UX guards cover the focus trap.
- No QQ changes.

## 6.24.0 — 2026-11-26

- UX: search failures now show an explicit “search failed” state instead of pretending there were no results.
- UX guards cover the search-failure copy and state transition.
- No QQ changes.

## 6.23.0 — 2026-11-26

- UX: notification/budget load failures now show an actionable error with Reload instead of spinning forever.
- UX: memory load failures no longer expose an empty editable memory that could overwrite real data; they show an error and Reload.
- UX guards cover the actionable load-failure copy.
- No QQ changes.

## 6.22.0 — 2026-11-26

- UX: notification + budget settings now track dirty state; Save is disabled until something changes.
- UX: partial failure is explicit — “notification saved, budget failed” instead of a generic save error.
- UX guards cover the settings dirty state and partial-failure copy.
- No QQ changes.

## 6.21.0 — 2026-11-26

- UX: routine editor now warns before discarding unsaved changes when closing, starting a new routine, switching to another routine, or applying a template.
- UX guards now cover the routine dirty-state path.
- No QQ changes.

## 6.20.0 — 2026-11-26

- UX: Bot editor and group editor now warn before discarding unsaved changes and support Esc close with the same guard.
- UX: close button, backdrop and cancel use the same guarded close path, so a stray click no longer silently loses a draft.
- UX guards now cover unsaved-change copy and guarded editor close.
- No QQ changes.

## 6.19.0 — 2026-11-26

- UX/responsive: raise the sidebar drawer breakpoint from 1020px to 1100px, covering 1024px windows and 1280px at 125% zoom without squeezing the chat area.
- A11y: the narrow sidebar backdrop is now a real button with an accessible close label instead of a click-only div.
- UX guards now enforce the 1100px drawer breakpoint and backdrop target.
- No QQ changes.

## 6.18.0 — 2026-11-26

- UX: Toast now passes pointer events through except its close button, so transient feedback cannot block pending question/approval buttons underneath.
- UX: confirmed pending, approval and checkpoint cards are in the normal flex flow rather than absolute overlays; added a layout guard for Toast click-through.
- No QQ changes.

## 6.17.0 — 2026-11-26

- UX: sending a message now resets the jump state immediately, so a previously scrolled-up view returns to the live edge instead of keeping “回到最新”.
- UX: below 760px the fixed right Deck now has a clickable backdrop; tapping outside closes it, not only the X button.
- UX guards now cover the send-edge reset and narrow Deck backdrop.
- No QQ changes.

## 6.16.0 — 2026-11-26

- UX: Toast moved above the composer (`bottom: 96px`) so feedback no longer covers the input area, including narrow screens.
- UX: corrected responsive declaration order so the 1280px Deck width is not overwritten by the 1500px rule.
- Add `scripts/check-ux.cjs` static guards for the latest-jump placement, Toast clearance, thread-entry scroll reset and Deck breakpoint order.
- No QQ changes.

## 6.15.0 — 2026-11-26

- UX: entering any conversation now resets to the latest message automatically. Thread switches clear the previous scroll lock, restore the jump button state, and scroll after the new snapshot arrives.
- No QQ changes.

## 6.14.0 — 2026-11-26

- Fix: “回到最新/ Jump to latest” is now scoped to the chat view instead of the whole app, so it no longer overlaps member tabs or the composer.
- Fix: the button hides immediately and scrolls to the true bottom with a short lock, instead of relying on a ref that never re-rendered; clicking it now reliably returns to the latest message.
- No QQ changes.

## 6.13.0 — 2026-11-26

- Remove: ICVE/智慧职教 browser extension and auto-save/auto-download bridge removed after browser crashes. The unpacked extension was removed from the Edge profile.
- Remove: `icve_snapshot.py`, `icve_quiz.py`, `icve_bank.py`, extension-only tests/benchmarks, extension docs, prompt/template paths and package entries.
- Restore: 智慧职教/刷课 uses the normal `course.py` + UI Automation path; no local bridge or clipboard dependency.
- No QQ changes.

## 6.12.0 — 2026-11-17

- ICVE extension 1.3.0 saves only the last focused browser window's active tab. Frame document IDs reject snapshots from a same-URL reload; late older captures cannot replace newer data.
- Sync now waits for the download to complete on disk. Failed/interrupted/timed-out downloads remain retryable; the panel distinguishes saving, inactive tabs and page changes.
- Local playback waits default to 300 seconds (configurable 1–600); 45 seconds without observed progress returns a stall. Media replacement and document reload wake the Bot; brief ready-state changes do not.
- Temporary snapshot read conflicts retry locally. Missing frames report loading instead of normal playback. Course prompts wait for background-job completion instead of frequent polling.
- A five-minute virtual-clock fixture reduces wait results from 5 to 1 and tool-output cl100k_base tokens from 470 to 102 (78.3%); this is not a billing measurement. Add full unpacked-extension download/window tests alongside regression fixtures.

## 6.11.0 — 2026-11-17

- ICVE: `course` returns a compact phase/media/revision; `watch --since <revision>` waits locally for a decision change. Playback seconds do not wake the model; a timeout distinguishes continuing playback from a stall.
- Tokens: bank dry-runs omit known questions by default (`--verbose` restores the plan). The reproducible 20-question fixture drops from 1,082 to 28 cl100k_base tokens; this measures tool output, not provider billing. Stable course instructions move out of per-request runtime context.
- Question bank: combine `--auto` with manual unresolved answers; retain option text to handle reordering; reject partial pages, ambiguous choices and legacy index-only entries until reviewed. `--learn` records selected answers, not a platform grade. Corrupt banks are no longer silently replaced.
- Extension 1.2.0: compact dark panel, live media status, nested question extraction, iframe refresh, timestamp-independent deduplication, save retries, active-tab checks and no stale-frame fallback. Panel updates no longer trigger their own refresh loop.
- Course actions: equal-length page changes are detected; failed keyboard/answer actions no longer claim success or submit. Course template paths work outside the plugin directory.
- State recovery: skip corrupt backup snapshots and preserve recoverable backups when the primary state is corrupt.
- Validation: 16 Python regressions, 5 extension regressions, 2 state recovery regressions, activation/version/path guards, and a synthetic browser test in CI. Live ICVE completion and DSH model billing were not exercised.

## 6.10.0 — 2026-11-16

- Speed/tokens: add a local ICVE question bank (seeded with 63 questions from previously completed quizzes) and `--auto` lookup in `icve_quiz.py`. Known questions are clicked without model-generated answers; only `unresolved` questions are returned compactly.
- Add `icve_bank.py seed/stats` and `docs/ICVE_QUESTION_BANK.md`; `--learn` writes successful answers back to the bank.
- Token: `latest --brief` returns only page/frame/question counts; the prompt no longer asks for full question text before the bank check.
- Bot prompt/template now starts with `--auto --dry-run`, then submits only when everything is resolved.
- No QQ changes.

## 6.9.0 — 2026-11-16

- Speed: add `icve_quiz.py` batch answering — one process clicks all matched choices and optionally submits, instead of one UIA process per question. Dry-run validates matches first.
- No QQ changes.

## 6.8.0 — 2026-11-16

- Speed: ICVE extension now auto-saves the latest page snapshot to the system Downloads folder as `dsh-icve-latest.json`; no button click or clipboard read is needed.
- Speed: `icve_snapshot.py latest` finds that file, validates/sanitizes it, and saves the Bot-readable copy. The Bot system prompt now uses this path first and forbids preliminary UIA paging/screenshots for homework.
- Speed: the “智慧职教 / 刷课” template now starts from the auto-saved snapshot too.
- Speed: ICVE homework prompt explicitly forbids scanning zjy2 APIs/workspace/login state before the snapshot.
- Extension version 1.1.0.
- No QQ changes.

## 6.7.1 — 2026-11-16

- Security: ICVE snapshots no longer capture `/system/user/getInfo` or other login/profile endpoints; personal fields (phone, real name, student ID, avatar, school/class, tokens) are redacted in the extension and again in `icve_snapshot.py`.
- The real-site smoke test exposed this; the captured snapshot and clipboard were removed immediately.
- No feature changes; QQ remains default-off.

## 6.7.0 — 2026-11-16

- Add: dedicated Edge/Chrome extension `browser-extension/icve-assistant` for 智慧职教 / ICVE. It extracts page + iframe text, controls, questions, links, tables and best-effort JSON API responses, with a visible panel, one-click JSON copy and `Alt+Shift+C`.
- Add: `scripts/icve_snapshot.py` reads the clipboard snapshot, validates the schema, saves `storages/dsh-bot/icve/latest.json`, and exposes `summary/questions/controls/read`.
- Verified on a realistic mock ICVE page: 2 frames, 7 controls, 2 question blocks; clipboard copy and Bot-side save succeed. Installed as an unpacked extension in Edge.
- QQ remains default-off.

## 6.6.2 — 2026-11-13

- Fix: watchdog now releases a live agent whose run is still marked `running` but whose agent has been idle for over 90 seconds, and stops stale activity rows. This covers in-process lost `turn/end` events, not just host restarts.
- No feature changes; QQ remains default-off.

## 6.6.1 — 2026-11-13

- Fix: morning meeting stayed "执行中" after a host restart because orphaned `running` runs were never reconciled. Boot now marks stale runs aborted; group member status only considers runs/assignments belonging to that group's member threads.
- No feature changes; QQ remains default-off.

## 6.6.0 — 2026-11-12

- Performance: course reads use a local Python UIA service instead of starting PowerShell on every call. Cold course status ~1.2–1.5 s vs ~2.3 s; cached ~0.15–0.2 s. Service is loopback-only, token-protected, and falls back to `edge.py`.
- Performance: long-session message rows use `content-visibility: auto` so offscreen messages skip layout/paint.
- No feature changes; QQ remains default-off.

## 6.5.0 — 2026-11-12

- Performance: client `/state` polling is adaptive — 900 ms while a run/stream/approval/question is active, 3000 ms when idle, paused when the page is hidden.
- No feature changes; idle request rate drops from about 67/min to about 20/min, and the existing 51 KB snapshot is unchanged.
- QQ remains default-off.

## 6.4.0 — 2026-11-12

- Performance: `/state.safety` now sends 3 compact snapshots and no audit detail; `safety` 12.3 KB → 0.9 KB, `/state` 62 KB → 51 KB.
- No feature changes; full audit/snapshot records remain in `state.json`; QQ remains default-off.

## 6.3.0 — 2026-11-12

- Performance: `/team` assignment rows now cap prompt/summary/error at 600/800/500 chars; payload 95 KB → 40 KB. Full records remain in `state.json`.
- No feature changes; QQ remains default-off.

## 6.2.0 — 2026-11-12

- Performance: `/state` quality history now sends only the 5 runs the UI renders, with truncated prompt/verification fields. `quality` payload 57.2 KB → 3.6 KB; `/state` and `/bootstrap` 117 KB → 62 KB.
- Add: performance baseline documents the memory cache and snapshot trim; no feature changes.
- QQ remains default-off.

## 6.1.0 — 2026-11-12

- Performance: cache memory Git history for 5 seconds and invalidate it on save/commit/restore. `/memory` p50 measured 215 ms before, 2 ms after (first call still ~205 ms).
- Add: reproducible `scripts/bench-api.mjs` and `docs/PERFORMANCE.md` with baseline numbers.
- No new feature surfaces; QQ remains default-off.

## 6.0.0 — 2026-11-12

Polish-only major release: no new feature surfaces; existing functionality stabilized and validated.

- Hardening: CI compiles every Python script; version drift across package/index/client fails checks.
- Security: `/file` rejects symlinks and real paths outside uploads; traversal probes verified.
- UX/docs: README five-theme/attachment/group routing claims corrected; API documents `/file`; DOCX code blocks styled.
- Reliability: creative tasks verify once and report; real-project README/PPT validation recorded in `docs/REAL_PROJECT_VALIDATION.md`.
- Fixed: remaining Python docstring syntax warning in `browser.py`.
- QQ notifications and remote control remain default-off.

## 5.32.0 — 2026-11-12

- Harden: `/file` now rejects symbolic links and verifies the real path stays inside the uploads directory before serving.
- Verified: `../package.json`, encoded backslash and encoded `../` requests return 404; a valid upload still returns 200 `image/png`.
- No new feature surfaces; QQ remains default-off.

## 5.31.0 — 2026-11-12

- Docs: fix stale README claims — the top bar is now a five-theme picker, not three dots; remove the duplicate theme bullet; document attachment grouping/lightbox and group routing.
- No new feature surfaces; QQ remains default-off.

## 5.30.0 — 2026-11-12

- Harden: CI now compiles every Python script with `compileall`, not just three files.
- Harden: `check-client.cjs` fails when `package.json`, `index.js` VERSION and client diagnostic versions drift apart.
- No new user-facing features; this is v6 hardening groundwork. QQ remains default-off.

## 5.29.0 — 2026-11-12

- Improve: DOCX code blocks from Markdown fences now get a shaded background, left border, tighter spacing and monospace 8.2pt text instead of appearing as plain body paragraphs.
- Verified against the real `uav-yolo-offboard-tracking/docs/architecture.md`: 131 paragraphs, 4 tables, Mermaid block preserved and styled; test DOCX removed.
- QQ remains default-off.

## 5.28.0 — 2026-11-12

- Fix: real-project PPT task over-verified forever after producing the file. Added “verify once” guidance and narrowed the PPT template to page count/file existence only; no XML/font/geometry checks or LibreOffice hunting.
- Verified against the real `uav-yolo-offboard-tracking` project: README attachment extraction returned 9/9, 0.73 m and 143 ms; a 4-slide PPT was generated and validated with python-pptx, then the Bot finished and reported.
- Add: `docs/REAL_PROJECT_VALIDATION.md` with the real-project cases, the failure, the fix and the artifacts.
- QQ remains default-off.

## 5.27.0 — 2026-11-12

- Fix: SVG uploads are no longer treated as inline image thumbnails. They render as generic file cards instead, avoiding a broken preview and not executing script-capable SVG in the app origin.
- Verified: grouped image/PDF/text cards, 150% zoom, checkpoint cleanup, routine save toast, save-and-run routine; all test data cleaned.
- QQ remains default-off.

## 5.26.0 — 2026-11-12

- Add: attachment cards are grouped by type — images, PDF, sheets, code and other files — with counts and type-specific icons.
- Add: lightbox zoom/pan — buttons, wheel, `+`/`-`/`0` keys, drag-to-pan, and double-click to toggle 200%/reset.
- Add: unified accessible toast component with `role=status`, `aria-live=polite`, close button and Esc dismiss.
- Refactor: shared `EmptyState` for routine/skill empty states; checkpoint cards strip attachment markup and the skill empty copy now matches manual capture.
- Verified: grouped image/PDF/text cards, 150% zoom, save-and-run routine, and cleaned all test data. QQ remains default-off.

## 5.25.0 — 2026-11-12

- Add: image lightbox zoom/pan — buttons, wheel, `+`/`-`/`0` keys, drag to pan when zoomed, and a visible percentage control.
- Add: attachment type icons for image/PDF/sheet/code/generic files.
- Refactor: shared `EmptyState` component for routine and skill empty states; consistent focus ring for attachment cards and lightbox controls.
- Verified: zoom control reached 150% and rendered correctly; test thread/upload cleaned. QQ remains default-off.

## 5.24.0 — 2026-11-12

- Add: attachment labels now include the uploaded file size (for example `image.png · 64 KB`), using the existing byte formatter.
- Verified: routine “保存并运行” through the actual UI — routine created, immediate run started, thread opened; test routine/thread cleaned.
- QQ remains default-off.

## 5.23.0 — 2026-11-12

- Add: “保存并运行” in the routine form — creates/updates the routine, immediately runs it, and opens the resulting thread.
- Add: image lightbox download action; the file endpoint supports UTF-8 `Content-Disposition` attachments.
- Verified: routine create/run/delete APIs; template fill flow; download headers; QQ remains default-off.

## 5.22.0 — 2026-11-12

- Add: image lightbox download action; `/file?download=1` now returns `Content-Disposition: attachment` with a UTF-8 filename.
- Verified: uploaded PNG downloads with `image/png` and correct disposition; test upload cleaned.
- QQ remains default-off.

## 5.21.0 — 2026-11-12

- Add: routine empty state now offers three starter templates — daily work summary, weekly file review, hourly task check. Choosing one fills the form; cancel leaves no routine behind.
- Add: concise empty-state explanation instead of a blank panel.
- Verified visually: template cards render, clicking “每日工作摘要” fills name/prompt/daily 18:30; cancel returns to empty state with 0 routines.
- QQ remains default-off.

## 5.20.0 — 2026-11-12

- Add: the image lightbox now supports multiple images — left/right arrow buttons, ArrowLeft/ArrowRight keys, a `1 / N` counter, and wrap-around navigation.
- Polish: close button remains visible bottom-right with a focus outline; the counter sits bottom-left.
- Distill: documented the lightbox interaction in `docs/UI_DESIGN.md` against shadcn/ui (127.9k), Radix Primitives (19.5k), Excalidraw (135.5k) and tldraw (51.4k).
- Verified: two-image message opened at `1 / 2`, ArrowRight switched to the second image at `2 / 2`; test thread/uploads cleaned.

## 5.19.0 — 2026-11-12

- Add: image attachment lightbox rendered through a document.body portal, so a transformed message bubble cannot trap the overlay in the chat column.
- Add: Radix/shadcn-style dialog semantics — `role=dialog`, `aria-modal`, focus on the visible close button, Esc/backdrop close, and a labeled “关闭” button at the bottom-right.
- Change: attachment card is now a container with a separate preview/copy action; image card click opens the preview, copy icon copies the path.
- Fix: problem cards strip inline `附件：...` text, not only block-form attachment Markdown.
- Verified: full-window lightbox screenshot; test thread, uploaded file, and local test image cleaned.

## 5.18.0 — 2026-11-12

- Fix: the abort/problem card no longer dumps the raw attachment Markdown block as the reason; attachment lines are stripped before display.
- Fix: legacy thread titles containing `附件：...` are cleaned on load, so old tasks stop showing long raw paths in the sidebar.
- Verified: existing state no longer contains attachment Markdown titles after reload.

## 5.17.0 — 2026-11-12

- Add: image attachments show a real 28px thumbnail in the card instead of only a generic paperclip. Served through a new same-origin `/file?name=...` endpoint restricted to the uploads directory.
- Add: `/file` returns image/text/pdf types with `nosniff` and private cache headers; path traversal is rejected via basename + directory check.
- Verified: a 64px red PNG uploaded through `/upload` renders as a thumbnail in the UI; endpoint returns `image/png`; test thread and file cleaned.

## 5.16.0 — 2026-11-12

- Add: upload lifecycle cleanup. Files older than 30 days are removed on boot and every 6 hours, unless their filename still appears in a persisted run/assignment/skill/group message.
- Verified: an unreferenced 45-day-old upload file was deleted on reload; referenced files are skipped.
- Attachment cards and QQ default-off behavior remain unchanged.

## 5.15.0 — 2026-11-12

- Add: attachments render as real cards in both user and assistant messages, with filename and a “复制路径” action; the local path remains available to the Bot.
- Fix: message titles now use only the first line, so attachment messages no longer produce long raw Markdown titles such as `请查看附件。 附件： - [file](<path>)`.
- Verified: attachment card renders in the user bubble; copied path works; Bot still reads the file and replies `LINK_ATTACHMENT_OK`.
- QQ notifications and remote control remain disabled in this profile; fresh-install defaults are already off.

## 5.14.0 — 2026-11-12

- Improve: attachment messages now render each file as a Markdown link with the filename visible, instead of showing a raw local path. The link target still contains the absolute path, and the Bot can read it.
- Verified: sending an attachment through the new Markdown link form still lets the Bot read the file and reply with its first line (`LINK_ATTACHMENT_OK`); test file and thread cleaned.
- No behavior change to upload limits or local-only storage.

## 5.13.0 — 2026-11-12

- Add: group message routing — “全员” (default) or “群主”. In leader mode an unmentioned message goes to the configured leader, who can delegate; `@all` still reaches everyone.
- Fix: the group editor silently capped member picks at 3 although the backend supports 8; it now allows 8.
- Fix: meeting channels now use the configured `leaderId` instead of searching for a `role: lead` bot; a meeting without a role-tagged lead could accidentally broadcast to everyone.
- Verified: creating a leader-routed group and sending an unmentioned message produced exactly one assistant reply from the leader; test group deleted.

## 5.12.0 — 2026-11-12

- Fix: QQ remote control was implemented but **never polled** — `checkRemoteControl()` had no timer. Added a 15s poll plus a 2s first check.
- Verified end-to-end: sent `/status` from QQ, the remote loop executed it, and QQ received a “DSH 远程状态” reply with the current task, state, bot and last result.
- Fix: QQ desktop notifications now use the visible contact window, click the real UIA “发送” button, and verify the message appears before returning success.
- Verify: QQ remote reads `title: 我的手机`, count, and last message; notification returns `{ok:true, verified:true}`.

## 5.11.0 — 2026-11-12

- Fix: QQ opens a separate chat window titled with the contact name; the UIA reader only looked for a window titled “QQ” and therefore never found the chat. It now prefers the contact window and falls back to the main window.
- Fix: `readQQChat` accepts the helper’s direct JSON payload, not only the old base64 wrapper.
- Fix: desktop QQ notifications no longer report false success. They pick the visible contact window, send through the UIA “发送” button, then verify the message appears in the chat before returning `ok:true`.
- Verified end-to-end: remote read returns `title: 我的手机`, count and last message; notification returns `{ok:true, verified:true}` and the test message appears.

## 5.10.0 — 2026-11-12

- Fix: the routine editor no longer offers Cron as a usable option. The local scheduler supports daily/weekly/every only, so Cron is disabled with “暂不支持” instead of letting users save a schedule that can never run.
- Verified: attachment end-to-end (upload → Bot reads file → replies first line), voice start/stop, group create/send/backfill/delete, and routine create/run/delete.
- Note: ordinary non-meeting groups still send an unmentioned message to all members by design (`groupHint`: no @ sends to everyone); no silent behavior change was made.

## 5.9.0 — 2026-11-12

- Fix: QQ remote-control reads were killed after 40 **milliseconds** — `execJson` passed seconds directly to Node's `execFile` timeout. It now converts seconds to milliseconds, so the helper can actually return.
- Fix: surface the real QQ helper error (“current chat is not …”) plus an actionable hint, instead of always reporting “UIA helper failed”.
- Fix: use the DSH runtime Python for QQ/voice/admin subprocesses; QQ UIA falls back to a Python that has `comtypes` when the runtime does not.
- Add: doctor `qq-uia` check when desktop remote control is enabled; verified comtypes available.
- Verified: remote test now reaches QQ and reports the actual contact mismatch; doctor all green.

## 5.8.0 — 2026-11-12

- Fix: routines no longer fail with “DSH 调度服务不可用”. They now use a local scheduler while DSH is open for daily / weekly / every schedules; Cron is rejected with a clear message instead of silently failing.
- Fix: routine create/update/delete no longer depend on the optional schedule service; tested create → run → stop → delete.
- Add: local scheduler ticks every 15s, tracks `lastRunAt`, and avoids replaying missed runs older than 60s after a restart.
- Verified: routine create 200 (`local:true`), manual run 200, stop and delete 200.

## 5.7.0 — 2026-11-12

- Fix: stop noisy automatic skill capture from one-off prompts/delegation boilerplate; unused auto skills are dropped on load, while used/manual skills survive.
- Fix: doctor now checks the actual DSH runtime Python and imports `pptx/docx/openpyxl/PIL`; this catches the “Python is available but creative generation fails” case.
- Add: doctor `creative` check with the exact runtime Python and a clear fix.
- Verified: runtime Python 3.12.14, `pptx/docx/openpyxl/PIL` import OK, manual skill capture still works, health/model ready.

## 5.6.0 — 2026-11-12

- Fix: creative and course templates no longer emit relative `python scripts/...` commands. They are expanded at insertion time to the DSH runtime Python and absolute script paths.
- Fix: the system `python` on this machine lacks `python-pptx`/`python-docx`, so the previous PPT/DOCX templates would fail on first use; the runtime Python with bundled libraries is now used.
- Add: snapshot `paths` (`python`, `scripts`, `studio`, `course`, `edge`, etc.) so the UI can render executable commands without guessing the install directory.
- Verified: PPT and game generation from a Bot workspace with the runtime Python; template insertion shows quoted absolute paths.

## 5.5.0 — 2026-11-12

- Redesign: “Aurora” becomes 雾海/Mist — cool fog-grey + low-saturation seafoam, no neon navy.
- Redesign: “Ember” becomes 陶土/Clay — warm stone neutral surfaces + apricot/clay accents, no muddy brown wash.
- Add: theme picker popover with names, description, dual-color preview, active check, Esc/outside close and accessible option states.
- Add: `docs/UI_DESIGN.md` with shadcn/Tailwind/Catppuccin/Nord/Radix references and token rules.
- Fix: bot update now reports when permission was saved but the live session could not switch, instead of a misleading success toast.

## 5.4.0 — 2026-11-12

- Add: client render error boundary with “重试渲染 / 复制诊断” safe-mode card and localStorage diagnostics, so a frontend exception no longer leaves a blank page.
- Fix: course page cache requires an active browser window; it no longer serves a stale snapshot after the browser is minimized/closed.
- Polish: course fast path only reads the active tab/window; cache hits stay around 0.1s after the first read.
- Verified: existing-bot update (`id`/`botId`), ICVE progress counting, cached status, and normal UI boot.

## 5.3.0 — 2026-11-12

- Fix: existing bots can now save settings again — `/bot/update` accepts both `id` and `botId`, and the client sends both; previously the route looked only for `botId` and returned 404.
- Fix: an already-admin bot no longer needs to re-check the admin warning on every unrelated edit; confirmation is required only when elevating a standard bot.
- Improve ICVE: fast text path reads only the active tab/window, ignores background tabs, and caches page text for 3s (cache is invalidated by title change).
- Add: `course.py progress` counts completed/pending items from text; status/progress default to fast mode; action commands return page/phase/progress so the Bot does not re-read after every click.
- Improve: course prompts now tell the Bot to reuse action results and only run `status --full` when the page is missing, stale, or stuck.

## 5.2.0 — 2026-11-12

- Fix: the native-approval “回到 DSH 处理” button now uses `ctx.layout.selectPanel(null)` instead of history/reload, preventing the DSH crash that required a restart.
- Fix: if the layout API is unavailable, show a manual “click 新会话” hint instead of navigating; no page refresh while an approval is pending.
- Verified: opened a fake native approval, clicked “回到 DSH 处理”, landed on the DSH conversation with no blank screen or restart.

## 5.1.0 — 2026-11-11

- Add: `scripts/studio.py` Creative Studio — PPT (themes/cover/stats/quote), DOCX from Markdown, XLSX with formatting/chart, single-file HTML games (snake/memory/runner), WAV + MIDI music, and poster PNG.
- Add: creative task templates for PPT, documents, sheets, games and music.
- Add: `docs/CREATIVE_STUDIO.md` high-star map (Presenton, PPTAgent, Slidev, Marp, python-docx, MarkItDown, XlsxWriter, Phaser, Three.js, ACE-Step, Audiocraft, Magenta, ComfyUI, Remotion, FFmpeg).
- Fix: template menu scrolls with many entries; thread header shows the bot's current latest model instead of historical model labels.
- Polish: PPT content panels, poster theme accent, runner/snake game geometry.

## 5.0.0 — 2026-11-11

- Add: command center on `Ctrl+K` with quick actions (new task, add specialist, memory, guide, theme) and global search.
- Add: global search now covers chat messages, thread titles and every bot's long-term memory; memory results open the memory deck.
- Add: five themes (dark, warm, ink, Aurora, Ember) and task difficulty controls (simple/standard/hard) with persisted per-thread behavior.
- Add: local OCR, isolated workbench, local memory search, multi-browser/UIA control and course runner are bundled into the v5 workbench.
- Fix: exact accessible-name matching in `uia.py`, native DSH approval awareness, model/difficulty migration, and empty-send state mutation.

## 4.27.0 — 2026-11-11

- Changed: task difficulty now changes behavior, not only effort — simple asks for the shortest result, standard executes/verifies, hard decomposes risks and cross-checks.
- Changed: the Boss passes the chosen difficulty into delegation effort (at least `high`, `max` for hard) and the agent prompt refreshes as difficulty changes.

## 4.26.0 — 2026-11-11

- Add: task difficulty selector (简单 / 标准 / 困难) in the composer; simple/standard map to `high`, hard to `max`; persisted per thread and shown in the title bar and task list.
- Add: Aurora and Ember themes, with theme-scoped variables, new theme dots, and dark/light color-scheme handling.
- Polish: composer focus ring, send/button hover motion, message rise animation, compact difficulty pills.
- Fix: thread difficulty/effort survives reload and old threads migrate consistently; empty sends no longer mutate difficulty.
- Fix: `uia.py` now prefers exact accessible names and supports `--exact`, preventing clicks on long thread titles that merely contain the target word.

## 4.25.0 — 2026-11-11

- Changed: every bot now uses the same current latest model (DeepSeek V4.1 Flash) instead of mixing Flash and older Pro routes.
- Changed: only reasoning effort differs — lead defaults to `max`, members to `high`; `low` is clamped to `high` and removed from the Bot editor.
- Changed: existing bots and thread model metadata are migrated on startup so old threads no longer show/use the previous model.
- Changed: delegation/hiring prompts no longer offer model downgrades; `effort` is the only per-task knob.

## 4.24.0 — 2026-11-11

- Add: `scripts/memory_search.py` local full-text search over bot memories, thread titles and group messages; Chinese substring matching, no upload/vector service.
- Add: site profiles for ICVE/智慧职教, 超星/学习通, 智慧树, 学堂在线 in `edge.py read`; each returns a domain-specific iframe/loop hint.
- Changed: Bot prompt tells agents to search local memory before asking the user to repeat old context.
- Docs: memory search and site profiles added to README and the all-in-one map.

## 4.23.0 — 2026-11-11

- Fix: native DSH approvals (the popup in the main session list) are now folded from `approval/asked` / `approval/decided` and shown as a Bot card, so the user is no longer unaware.
- Add: native approval card offers “回到 DSH 处理” (history back) and “停止”; it never pretends the Bot can answer a DSH-owned prompt.
- Fix: native approval state clears on stop/dispose and when the matching `approval/decided` arrives.
- Fix: approval cards are auto-scrolled into view when they appear.

## 4.22.0

- Add: `scripts/ocr.py` local Tesseract OCR fallback (image/window/screen, word boxes, language detection and Chinese-language hint).
- Add: `scripts/sandbox.py` local isolated workbench; Windows Sandbox when available, otherwise a dedicated browser profile + workspace.
- Add: task templates for deep research, isolated workbench, image/OCR, and read-only PC checkup.
- Add: `docs/ALL_IN_ONE.md` high-star feature map (n8n, MarkItDown, Dify, browser-use, Whisper, OpenHands, Tesseract, Mem0, AutoGen, CrewAI, Langfuse, GPT-Researcher, Stagehand, Letta) and explicit non-goals.
- Changed: GUI prompt documents OCR and isolated-workbench fallbacks; first-run guide/templates expose the new capabilities.

## 4.21.0 — 2026-11-11

- Add: `scripts/uia.py` accessibility-tree inventory and semantic actions (`list`/`click`/`type`/`focus`/`wait`), preferring Invoke/Select/Toggle over coordinates.
- Add: UIA coordinate normalization using the Win32 window rect (handles providers that report 2x coordinates, including DSH's own window).
- Add: `computer.py` window `process`/`pid`/`dpi`, `window-shot`, clipboard get/set, `launch`, and `wait-window`.
- Add: `docs/COMPUTER_CONTROL.md` distilling high-star projects (Windows-MCP, UI-TARS, UFO, pywinauto, FlaUI, OpenAdapt, AutoHotkey, OpenInterpreter) without copying their code.
- Add: first-run 4-step guide (new task, specialists on demand, templates/memory/voice, browser/approval behavior) plus a persistent “使用指引” entry in the sidebar.
- Changed: GUI system prompt now starts from `computer.py windows` + `uia.py list/click/type`; screenshots/coordinates are fallback only.

## 4.20.0 — 2026-11-11

- Add: browser abstraction for Edge / Chrome / Brave / Chromium / Firefox; auto-selects the active running browser, then installed Edge → Chrome → Brave → Chromium → Firefox.
- Add: `--browser NAME` and `DSH_BOT_BROWSER` override; `edge.py status` reports installed and running browsers.
- Add: Chromium-family launch flags to suppress first-run/default-browser modals; Firefox UIA emptiness returns a clear hint to use Chromium or the Marionette bridge.
- Changed: all read/click/type/course commands use the selected browser; `course.py` follows the same auto-selection.

## 4.19.0 — 2026-11-11

- Add: `scripts/course.py` state machine for self-paced course pages — `status` classifies video / PPT / quiz / next, `play`, `ppt`, `question`, `answer --choice --submit`, and `next`.
- Add: exam/proctored-page guard; a course page containing 考试/监考/交卷/倒计时 is refused instead of auto-answered.
- Add: same-page/action guard: after repeated stalled clicks, `course.py` blocks further repeats and asks for a different route.
- Add: 大学搜题酱 workflow distilled into read question → verify answer → fill → next; no extension code/API copied.
- Add: `edge.py read --all`, cross-iframe `click --all --verify`, `wait-change`; `course.py` uses them for ICVE/智慧职教.

## 4.18.0 — 2026-11-11

- Fix: surface DSH `approval/request` inside the Bot UI with a card; the agent no longer spins silently while waiting.
- Fix: standard bots are explicitly put on `workspace-write` + `ask` instead of inheriting the host’s `danger-full-access` / never-ask policy; admin bots use `danger-full-access` + `never`.
- Add: `edge.py read --all` reads main document plus iframe documents; `click --all --verify` reports `changed:false/stalled:true` instead of silently repeating.
- Add: 智慧职教 (ICVE) adapter hint and task template; page URLs on icve.com.cn get a site-specific read hint.
- Add: `/approval` decision endpoint; approval card shows bot, tool, reason and “AI 已暂停” state; working strip says “等你确认后继续”.
- Add: approval timeout/cancellation cleanup when a run is stopped, disposed or aborted.

## 4.17.0 — 2026-11-11

- Theme: warm and ink now have distinct conversation bubbles, assistant borders, input surfaces, header typography and paper/ink textures.
- Add: failed runs show a plain-language “that attempt did not finish” card with tried steps, retry, rephrase and copy diagnostics.
- Add: administrator permission requires an explicit risk acknowledgement before saving; the composer shows an administrator badge.
- Fix: dashboard blank screen caused by a render-time reference to the problem card state; remove duplicate `thinking` locale keys.

## 4.16.0 — 2026-11-11

- Fix: voice input uses Windows system dictation (Win+H) through the host instead of the unreliable browser SpeechRecognition API; the mic now focuses the composer first and toggles start/stop.
- Add: while running, the UI shows plain-language actions (reading a page, checking disk, delegating to X) and recent completed steps; raw commands/JSON stay under “technical details”.
- Add: `voiceAvailable` in snapshots and a `POST /voice` endpoint.

## 4.15.1 — 2026-11-11

- Fix: `bot_cli update --check` now forces a fresh GitHub check without requiring a value.

## 4.15.0 — 2026-11-11

- Add: background update check every 6 hours against GitHub Releases; a dismissible banner in existing bots links to the new release/zip.
- Add: `GET /update`, `POST /update/check`, and `bot_cli update [--check]`.
- Add: per-version dismissal; a newer release re-appears even after dismissing an older one.

## 4.14.0 — 2026-11-11

- Fix: stop is now synchronous from the user’s point of view — the client clears running/stream state immediately, `/stop` waits at most 500 ms for the agent to leave running, and returns a fresh snapshot.
- Add: stop confirmation toast and disabled stop re-entry while the request is in flight.

## 4.13.2 — 2026-11-11

- Fix: the right computer deck now follows warm/ink themes instead of forcing a dark inline background.

## 4.13.1 — 2026-11-11

- Polish: template menu closes on outside click / Escape; replay closes with Escape.
- Polish: light themes also cover modal, toast and composer surfaces; warm composer uses a deep-brown accent, ink uses an ink-black accent.

## 4.13.0 — 2026-11-11

- Add: three UI themes — dark, warm paper, and ink-wash — selectable from the top bar and persisted in localStorage.
- Add: `docs/DISTILLATION.md` with high-star project research and adopted/rejected patterns.
- Theme: warm uses cream/terracotta with a dark-brown composer; ink uses rice-paper grey with ink black and cinnabar.

## 4.12.0 — 2026-11-11

- Change: no preset team is deployed. A fresh install has only the Boss; “添加专家” opens a blank editor so each user defines their own roles.
- Change: removed the fixed `/team/bootstrap` flow (now 410) and `team init`; existing bots are untouched.
- Docs: README/TEAM/API now describe on-demand specialists instead of a disk/university template.

## 4.11.0 — 2026-11-11

- Add: four composer task templates (web homework, web digest, disk cleanup, daily review) with low-level browser guidance.
- Add: `GET /doctor` and `bot_cli doctor` checks for state directory, Python, Edge, model, disk and runtime API.
- Add: `bot_cli health` for the `/health` summary.

## 4.10.0 — 2026-11-11

- Add: conversation replay modal — play/pause, scrub, and restart the current thread timeline.
- Add: `GET /health` with version, uptime, state size, counts, live agents, model status, and last error.
- Docs: competitive notes on `dsh-Go`, `JopenChen/dsh-go`, and `coeasy/dsh-go`; only ideas independently implemented, no AGPL code/assets copied.

## 4.9.0 — 2026-11-11

- Add: Edge `read` now selects the largest document, reports `textLength` / `controlsCount`, and supports `wait`, `scroll`, `back`, `forward`, `reload`.
- Change: every web page (articles, search results, documents, homework, forms) is read through UI Automation first; screenshots are only for empty/canvas/PDF/image/captcha pages.
- Change: `type --index` supports forms without stable control names.

## 4.8.0 — 2026-11-11

- Add: Edge UI Automation commands `read`, `click`, `type`, and `select`; bots now read page text and controls instead of taking screenshots by default.
- Change: `edge.py open` reuses the running Edge process with a new tab, so browser actions no longer spawn a new window on every step.
- Change: runtime prompts now require “read → fill/select → submit → read confirmation” for web forms and homework; screenshots are only for canvas/PDF/image/captcha fallback.
- Add: `read` returns page title, URL, visible text, and form controls with names/roles/values/bounds.

## 4.7.3 — 2026-11-11

- Fix: `bot_hire` and `bot_delegate` no longer hardcode DeepSeek provider/model IDs; hired specialists inherit the Boss provider and use a compatible default.
- Fix: per-assignment model overrides respect the teammate provider instead of falling back to `deepseek-official`.
- Polish: cost guidance is provider-neutral.

## 4.7.2 — 2026-11-11

- Add: first-run welcome and Team tab offer a one-click **添加专家团队** action when only the Boss exists.
- Add: model warning has a **重新检测** button backed by `POST /model/refresh`.
- Fix: model connection failures now return an actionable message instead of a raw task error.
- Polish: first-run guidance explains that specialists are optional.

## 4.7.1 — 2026-11-11

- Fix: a fresh install starts with exactly one bot, **老大 (lead)**. The full specialist team is only added when the user clicks **团队模板**.
- Fix: bots now resolve the current DSH default model at first bootstrap instead of hardcoding `deepseek-official`; the team template no longer pins model IDs.
- Fix: if DSH has no usable model, the UI shows a setup banner and `/send` returns a clear message instead of a raw task failure.

## 4.7.0 — 2026-11-10

- Change: Microsoft Edge is now the default browser for every bot. New `scripts/edge.py` provides `open`, `navigate`, `activate`, `status`, `screenshot`, `monitors`, and `screen`.
- Add: multi-monitor support in `computer.py`; default screenshots capture the whole virtual desktop, with `primary` and `monitor:N` options.
- Add: bot runtime prompts document Edge as the default and expose monitor layout/screenshot modes.
- Change: Firefox remains only for the isolated Grok/Copilot profiles.

## Unreleased

- Fix: the only lead bot can no longer be deleted; promote another bot first.
- Fix: the stand-up group can’t be archived from the top bar, and reusing it automatically unarchives it.
- Fix: the stand-up group and task row show “running” while a meeting is in progress.
- Fix: `/team` now returns the full roster including the lead; `smoke-team.mjs` checks that.
- Fix: a stand-up left “running” by a host restart is released on the next start.
- Add: failed or aborted assignment cards have a “Retry” button; `POST /assignment/retry` re-queues the same prompt on the same member thread and sends a fresh receipt.
- Add: Team tab failed rows have the same retry entry.
- Fix: group message timestamps are monotonic and ties sort by id, so rapid member replies keep a stable order.
- Fix: assignments left “running” by a host restart are marked aborted on startup with a retry hint, instead of showing running for up to two hours.
- Add: `bot_cli retry --assignment <id>` for the retry path.
- Add: group chat can load earlier persistent messages (`GET /channel/messages`, “load earlier” at the top of the transcript).
- Add: retries are capped at 3 per task and carry `retryOf` / `retryCount` in the API.
- Add: group replies quote the latest user prompt (within 30 minutes) and render a quote strip above the reply.
- Add: Notifications tab shows the last stand-up minutes with a button to open the stand-up group.
- Add: clicking a quote jumps to and flashes the original message.
- Add: stand-up minutes keep a 30-entry history; Notifications shows earlier days in collapsible rows.
- Add: `@` in a group composer opens member autocomplete; Enter/Tab or click inserts the name.
- Add: Notifications can search earlier minutes and export all minutes as Markdown (`GET /meeting/export`).
- Add: in a group, assistant replies expose “Quote”; the composer shows a quote chip, and sending routes the follow-up to the quoted member with the quoted text attached. `/send` accepts `replyTo`.
- Add: any assistant message can be pinned to the top of its thread (`POST /message/pin`); the banner jumps to the original and can be cleared.
- Add: per-thread message search from the top bar (`GET /search`); results jump to the message or warn when it is in unloaded history.
- Add: search scope switch “this chat / all chats”; cross-chat results carry the thread title and open the target thread before jumping.
- Polish: search results show a snippet around the first hit and highlight the keyword; Ctrl/Cmd+F opens search, Esc closes it.
- Add: threads keep up to 10 pinned messages; the top banner shows the newest, “+N” opens the list, and each item can jump or be removed (`/message/pin` supports add/remove/clear).
- Add: export the current conversation as Markdown from the top bar (`GET /export`), truncating at ~200k characters.
- Add: cross-thread “Pinned & saved” overlay in the top bar (`GET /pins`); jump to any pin, remove it, or open its thread.
- Polish: bot chips in the sidebar show a running dot; the Team tab refreshes completed delegations every 5 s until the user pages.
- Polish: group member running state also counts persisted runs/assignments, so headers stay accurate after a member session is evicted.

## 4.6.0 — 2026-11-10

- Add: pinned threads can be drag-reordered; the order is persisted and `/thread/reorder` applies it.
- Add: “only when there was work” stand-ups now retry on a 30-minute timer while DSH stays open, not just on the next page open.
- Docs: refreshed the README, added `docs/RELEASE.md` for a GitHub release body, documented `/thread/reorder`.
- Cleanup: old local backups (13.57 GB) removed; a running WSL distro was left untouched.

## 4.5.0 — 2026-11-10

- Add: Team tab delegation history now has status filters (all / running / done / failed), a counter and “load more” pagination backed by `/team?status=&limit=&offset=`.
- Add: delegation rows show steps / duration / tokens when available.
- Change: “only when there was work” stand-up now defers instead of skipping the whole day; the next open after 30 minutes re-checks and runs if work appeared.
- Polish: locale keys for filters; API/team pagination already documented.

## 4.4.0 — 2026-11-10

- Add: pin threads (★) and archive/unarchive from the top bar; archived threads are hidden behind a “show archived” toggle.
- Add: meeting trigger “only when there was work in the last 36 hours”, in addition to enable/disable and weekdays-only.
- Add: `/team` assignment history supports `limit` / `offset` / `status` / `memberId`, and `bot_cli team assignments --limit --status --member`.
- Add: `bot_cli rename` and thread pin/archive routes; `docs/API.md` updated.
- Polish: assignment cards show steps/duration/tokens; top-bar title double-click rename.

## 4.3.0 — 2026-11-10

- Add: meeting configuration — enable/disable the daily stand-up, weekdays-only mode, and “run now” from the Notifications tab or `meeting config`.
- Add: thread rename — double-click the title in the top bar; `POST /thread/rename` and `bot_cli rename` are also available.
- Add: assignment metrics — receipts and cards now show steps, duration and tokens spent.
- Add: opt-in E2E script (`scripts/e2e-team.mjs --yes [--delegate]`) that exercises a real direct reply and delegation.
- Fix: `docs/API.md` covers the new routes; package scripts expose `npm run smoke` / `npm run e2e`.

## 4.2.3 — 2026-11-10

- Fix: meeting digests no longer include stand-up meeting turns themselves, so a bot that only attended meetings reports “no real task”.
- Fix: group snapshots now include a full roster (including the lead); the Team tab shows it for groups too, and team snapshots include every bot.
- Fix: the meeting group hides “群聊设置” because membership is managed automatically.
- Fix: if a member session cannot be opened, `bot_delegate` / lead `bot_dispatch` mark the assignment failed instead of leaving it running forever.
- Fix: a watchdog now fails assignments that produced no receipt for two hours and reports the timeout to the lead.
- Add: `docs/API.md` documents every HTTP route, payload and security boundary.

## 4.2.2 — 2026-11-10

- Fix: when the lead uses `bot_dispatch` in a group, the host now creates a real assignment bound to the member thread, so the member's result comes back to the lead as a report instead of only appearing in the group.
- Fix: group snapshots include assignments that belong to member threads, so the UI can show who is working on what.
- Add: Team tab now shows the roster (role, tagline, model, running state) and recent delegations with status.
- Polish: hire events render as “New member”; Bot editor exposes reasoning effort; meeting has a 30-minute retry backoff and de-duplicated fallback messages.
- Cleanup run: 8 crash dumps (5.81 GB) and three old backup versions (7.84 GB physical) removed with a pre-delete manifest; cumulative 14.76 GB freed.

## 4.2.1 — 2026-11-10

- Fix: group replies are now persisted on `turn/end` for every member (with a failure note when a turn ends without text), so a group never shows only tool activity and no result. Backfilled the missing 12:30 replies.
- Fix: ordinary messages in the stand-up group go to the lead only; `@member` still addresses a member directly.
- Fix: meeting waits for the turn to actually start before collecting the reply; no more stale minutes, plus a 30-minute retry backoff and duplicate-fallback guard.
- Fix: client re-bootstraps when the open thread was deleted instead of staying offline.
- Polish: hire events render as “New member” cards; Bot editor exposes reasoning effort (`low` / `high` / `max`).

## 4.2.0 — 2026-11-10

- Add: `bot_hire` — the lead can create a specialist bot (workspace, memory, model) when no teammate fits, then delegate.
- Add: daily stand-up meeting on the first DSH open of the day; every bot reports from its own 36-hour run history, the lead writes the minutes; once per day, no QQ notifications.
- Add: model policy — lead `deepseek-v4-pro` + `max`, members `deepseek-flash` + `low`; per-assignment `effort` / `model` overrides via `bot_delegate`.
- Fix: `deepseek-flash` does not support `medium`; effort values are `low` / `high` / `max`.

## 4.1.0 — 2026-11-10

- Add: team template (lead + disk cleanup + university), idempotent bootstrap from the sidebar, CLI `team init/list/assignments/cleanup`.
- Add: `bot_delegate`, assignment threads, report delivery back to the lead, assignment cards.
- Add: role setting on bots, automatic agent reopen when the role changes.
- Polish: Markdown tables, wrapped bot strip, 3-member group cap.

## 4.0.0 — 2026-11-10

- Add: multi-bot group chats with `@mention` routing, per-member sessions and speaker attribution.
- Add: `bot_dispatch` between group members.
- Add: git-backed bot memory with history, diff and restore; memory moved to `storages/dsh-bot/memory/<botId>/`.
- Add: `scripts/bot_cli.mjs` for headless control; markdown tables and group UI.

## Earlier

3.1 Firefox Marionette control, 3.0 system snapshots / budgets / notification throttling / state backups,
2.9 QQ remote control, 2.8 QQ notifications + watchdog, 2.7 verifier agent, 2.6 safety snapshots,
2.5 unattended mode, 2.4 full-access + administrator, 2.3 Firefox isolation, 2.2 acceptance + regression suite,
2.1 quality ledger / skills / checkpoints / circuit breakers, 2.0 multi-bot + routines.
