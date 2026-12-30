# Changelog

## 6.39.2 — 2026-12-30

- 同步 DSH 0.4.0-rc.2：官方升级指南只有 POSIX 新建文本文件默认 0644（Bot 为 Windows，Node `fs` 写文件不受影响）；其余为 UI 布局/侧栏性能、已完成轮次的分叉按钮和 CI 证据。核对后无需行为代码改动。
- 在 rc.2 的 npm 宿主包与安装态分别跑通宿主契约（直接 + PTC，授权 + 超时）和连续授权限制回归；85 项单元/集成测试保持通过；`/state`、`/bootstrap`、`/doctor` 与客户端槽位复验通过。

## 6.39.1 — 2026-12-28

- 补齐 DSH 0.4 的会话停止适配：监听 `workspace/session-stop`（同时兼容旧 `{ sessionId }` 形状）。DSH 归档或永久删除会话时，释放 Bot 持有的匹配 Agent 写句柄，并停用对应的本地例程，避免删除被旧 agent handle 阻塞。
- 例程统一由 Bot 应用内本地调度器运行；移除残留的 DSH 原生 schedule 镜像（按 0.4 已不匹配的旧 API 调用 `reconcileRoutines` / `scheduleRequest`），消除启动时错误和重复调度风险。
- 按 0.4 指南清理 profile 中已失效的 `ui-sidebar-documentpreview.newFilePreview`（原文件备份为 `cordis.patch.yml.bak-20261228-rc040`）；保留 CUA 超时、`offerSkill` 与 retryPolicy 配置。
- 85 项单元/集成测试通过；新增 `workspace/session-stop` 释放 Agent 与停用例程的回归。rc.1 / rc.5 / rc.3 宿主契约与安装态 0.4 契约继续通过。

## 6.39.0 — 2026-12-28

- 适配 DSH 0.4.0-rc.1 的 workspace v3：默认工作区改读 `workspaceRegistry.environments.mainDirectory(defaultEnvironmentId)`；旧版 `Workspace.path` 作为兼容回退。
- 适配 DSH 0.4 的 Computer Use 接口：窗口坐标的千分比选项从 `relative` 更名为 `normalized`，并支持 `mouseMove` 的 `moveBy` 相对像素位移；bot-desktop 技能同步更新。绝对像素仍需先截图，归一化坐标可用同一窗口的控件树观察。
- 核对 0.4 其余变更（`ctx.agents` 创建、`agent/request-finish`、Cordis 监听器对象选项、PTC `scoped-repl`、`workspace/session-stop` 列表等）；Bot 不使用受影响或已移除的旧接口，无需额外行为改动。
- 83 项单元/集成测试通过；DSH 0.3.0-rc.5 与 0.4.0-rc.1 的宿主契约均通过；安装态 0.4 的 state/bootstrap/search 与客户端槽位已复验。

## 6.38.4 — 2026-12-25

- 同步 DSH 0.3.0-rc.5：官方 rc.3→rc.5 的改动集中在 Bash/Pwsh 可省略 `description` 与 shell 超时后台状态展示；Bot 使用的 Host 服务、用户问答、Computer Use、工具守卫与路由接口未变，无需改行为代码。
- 在 DSH 0.3.0-rc.5 的 npm 宿主包与安装态分别跑通 host 契约（直接 + PTC，授权 + 超时）和连续授权限制回归；81 项单元/集成测试保持通过。

## 6.38.3 — 2026-12-17

- 降低长任务的 token 消耗：运行环境快照不再包含每秒变化的时间（改为日期）。DSH 只在快照真正变化时重新注入；同一场 55 步的考试任务原本 55 份快照重复约 68 万字符，去掉时间抖动后只剩 4 份（约省 15 万 token）。
- 任务难度与每 Bot 的推理强度设置现在真正生效：标准任务用 `high`，困难任务才用 `max`。此前 lead 会被强制成 `max`，难度选择对实际请求无效。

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
