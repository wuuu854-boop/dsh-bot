![DSH Bot for DeepSeek Harness on Windows](docs/ui/cover.svg)

<p align="center">
  <strong>One lead bot. A team you choose.</strong><br>
  <a href="https://github.com/wuuu854-boop/dsh-bot/releases/latest"><strong>Download</strong></a> ·
  <a href="#install">Install</a> ·
  <a href="#computer-use">Computer Use</a> ·
  <a href="docs/RELEASE.md">Release notes</a> ·
  <a href="README.md">简体中文</a>
</p>

DSH Bot is a Windows plugin for **DeepSeek Harness (DSH)**. The lead bot can delegate work to specialists, collect their reports and summarize the results in your conversation. Each specialist has its own session, workspace and memory. You choose the model in DSH.

![A new task in the Orbit theme, with fictional tasks in the sidebar](docs/ui/home.png)

## Install

You need Windows 10 or 11, DeepSeek Harness and Node.js 22 or later. Configure a model in DSH before sending tasks.

1. Download the `dsh-bot-<version>.zip` asset from the [latest release](https://github.com/wuuu854-boop/dsh-bot/releases/latest) and extract it to a permanent folder.
2. In the DSH plugin manager, install the local directory containing `package.json`.
3. Reload the plugin and open **DSH Bot** from the sidebar. A fresh installation starts with one lead bot, the Boss. Add specialists as needed.

**Updating?** Quit DSH completely, back up the plugin folder, replace the plugin files and reopen DSH. Keep your existing workspace, model settings and permissions. [Verify the download](docs/RELEASE.md)

## Try a first task

Paste the following handoff into a new conversation. It needs no files, browser access or desktop control.

> Turn this handoff into a table with an owner, a deadline and open questions. Mark missing information as “TBD”. Reply in this chat only.
>
> Lin will check the charts by Friday. Jo will handle the layout after the charts are final. Someone needs to check the links before publication.

Check that the owner of the link review is marked TBD. Press <kbd>Ctrl</kbd> + <kbd>F</kbd> to find “charts” or export the conversation as Markdown from the top-right menu.

- **Split a review.** Add two bots with different responsibilities. Ask the Boss to delegate, then review the individual reports.
- **Resume work.** Press <kbd>Ctrl</kbd> + <kbd>K</kbd> for task overview and cross-chat search.
- **Inspect a window.** Open Computer Use in a single task. Start in observation-only mode.

## Computer Use

> [!NOTE]
> For DSH 0.4.0-rc.2, [update to 6.39.2](https://github.com/wuuu854-boop/dsh-bot/releases/latest): synced with rc.2 and validated against it, keeping workspace v3, Computer Use `normalized`/`moveBy` APIs, the `workspace/session-stop` event, token savings for long tasks (stable runtime snapshots, difficulty-driven reasoning effort), the `cua-first-use` introduction, approval-timeout handling and hot-reload fixes. At most one new app access prompt is still forwarded per turn. Check completed actions before requesting another app in a new turn. Existing DSH grants still apply.

Enable the built-in computer control plugin in DSH. Specify the target window, allowed actions and a stopping point. Approve application access in DSH. Check the window after each change and review any actions that could not be verified.

> [!IMPORTANT]
> Remote model providers may receive instructions, tool results, accessibility trees and window images. Hide sensitive content first. Observation-only mode applies to native Computer Use tools. Files, shell commands and screen previews have separate controls.

<details>
<summary>See the desktop panel and verification results</summary>

![A fictional session with the desktop panel open in the Sumi theme](docs/ui/computer-use.png)

</details>

## Themes

Open the color swatch in the upper-right corner. Use the arrow keys to select a theme and Enter to apply it. Your selection persists between sessions.

![Orbit, Apricot, Sumi, Fjord and Canyon in a narrow panel](docs/ui/themes.png)

## Diagnostics and testing

Run these commands from the plugin directory. The tests use simulated data and do not call a model.

```powershell
node scripts/bot_cli.mjs help
node scripts/check-client.cjs
npm test
```

See the [browser test workflow](.github/workflows/checks.yml) for the isolated React and Playwright setup. The [full manual](docs/README.md), [desktop exercise](docs/COMPUTER_CONTROL.md) and [offline measurements](docs/PERFORMANCE.md) are in Chinese.

[Report an issue](https://github.com/wuuu854-boop/dsh-bot/issues) · [MIT license](LICENSE)
