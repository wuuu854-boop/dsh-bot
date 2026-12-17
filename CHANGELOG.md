# Changelog

## 6.38.2 — 2026-12-17

- 适配 DSH 0.3.0-rc.3 的 Computer Use：首次使用说明 `cua-first-use` 会出现在 Bot 的待确认卡片，并可跳转到 DSH 会话确认。
- 识别 `APP_ACCESS_TIMED_OUT`、`SYSTEM_INPUT_APPROVAL_TIMED_OUT` 与宿主 `ASK_TIMED_OUT`：授权超时后暂停本轮桌面操作，不再自动重试。
- CUA 服务卸载、结果回调抛错或宿主异步取消被拒绝时，只暂停桌面操作并释放桌面占用，聊天与普通工具继续可用；插件重新加载时清理所有启动定时器。
- 为 Bot API 路由显式声明匿名准入（仅回环请求），修复 DSH 默认要求浏览器令牌后 `bot_cli`、`qq_remote` 等本地助手返回 401 的问题。
- 热重载/卸载插件时等待旧会话写句柄释放；恢复会话遇到短暂的 `already owned by an active write handle` 时有限重试，避免旧线程报“无法恢复这个任务会话”。

## 6.38.1 — 2026-12-16

- Limit new native application consent prompts to one per turn. Keep saved DSH permissions and separate system input decisions intact.
- Protect the current prompt across Bot sessions. Discard stopped or superseded callbacks and report paused desktop tasks for review.
- Prevent repeated session navigation while the first request is still opening. Keep the stop action available.
- Cover overlapping prompts, cancellation, new turns and duplicate clicks with regression tests.

[Release notes and checksum](docs/RELEASE.md) · [All commits](https://github.com/wuuu854-boop/dsh-bot/commits/main/)
