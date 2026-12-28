# DSH Bot 6.39.1

[下载插件和核对 SHA-256](https://github.com/wuuu854-boop/dsh-bot/releases/latest) · [安装步骤](../README.md#安装) · [English](../README.en.md#computer-use)

## 同步 DSH 0.4.0-rc.1

DSH 0.4 是较大的版本跨度，Bot 已按升级指南完成全部适配：

- **workspace v3**：工作区不再保存 `path`，改为拥有 environment。Bot 的默认工作区改读 `workspaceRegistry.environments.mainDirectory(defaultEnvironmentId)`，同时保留旧版 `Workspace.path` 回退。
- **Computer Use 坐标**：`relative` 更名为 `normalized`（0–999 整数千分比），并新增 `mouseMove` 的 `moveBy` 相对像素位移。Bot 的坐标守卫、防重复动作摘要和 `bot-desktop` 技能已适配；绝对像素仍需先截图，归一化坐标可用同一窗口的控件树观察。
- **会话停止**：监听 `workspace/session-stop`，DSH 归档或永久删除会话时释放 Bot 持有的匹配 Agent 写句柄，并停用对应本地例程。同时兼容 0.3 的单个 `sessionId` 形状。
- **例程**：统一由 Bot 应用内本地调度器运行。移除残留的 DSH 原生 schedule 镜像（按 0.4 已不匹配的旧 API 调用），不再在启动时尝试 `reconcileRoutines`。
- **profile 清理**：按 0.4 指南移除已失效的 `ui-sidebar-documentpreview.newFilePreview`，原文件备份为 `cordis.patch.yml.bak-20261228-rc040`；保留 CUA 超时、`offerSkill` 与 retryPolicy。
- 其余 0.4 变更（`ctx.agents` 创建、`agent/request-finish`、Cordis 对象监听器、PTC `scoped-repl`、`session/searchStream`、auxiliary models 等）核对后不涉及 Bot 使用的接口。

## 验证

- 85 项单元/集成测试通过（含 `normalized`/`moveBy`、workspace v3 environment 目录、`workspace/session-stop` 释放 Agent 与停用例程的回归）。
- DSH 0.4.0-rc.1、0.3.0-rc.5、0.3.0-rc.3 隔离宿主契约全部通过（直接 + PTC，授权 + 超时）。
- 安装态 0.4.0-rc.1 连续授权限制回归（直接 / PTC）通过；`/state`、`/bootstrap`、`/search`、`/doctor` 正常；客户端 `main` 与 `sidebar.panellist` 槽位 active。

## 已包含

- 6.39.0/6.39.1：DSH 0.4.0-rc.1 适配（workspace v3、CUA normalized/moveBy、session-stop、例程本地调度）。
- 6.38.4：DSH 0.3.0-rc.5 兼容同步。
- 6.38.3：长任务 token 优化（稳定运行环境快照；标准任务用 `high`、困难任务用 `max`）。
- 6.38.2：DSH 0.3.0-rc.3 的首次使用说明 `cua-first-use`、授权超时暂停、CUA 服务卸载、本地 API 准入、热重载写句柄释放。

## 升级与恢复

保存草稿并完全退出 DSH（或让 Bot 内置管理器重载插件）。备份插件目录，在原路径替换插件文件，保留用户目录、工作区和配置。重新打开 DSH 后先检查上次操作是否已完成。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\dsh-bot-6.39.1.zip
```

## Release notes

DSH Bot 6.39.1 completes the DSH 0.4.0-rc.1 sync. It handles `workspace/session-stop` by releasing matching Bot agents and disabling a stopped session's local routine, removes the legacy DSH-native schedule mirror so routines run only through the Bot's local scheduler, and cleans up the obsolete `newFilePreview` profile setting. The workspace v3 directory lookup, Computer Use `normalized`/`moveBy` support and all 6.38.x token and compatibility fixes remain included. Verified with 85 tests, rc.1/rc.5/rc.3 host contracts and the installed rc.1 runtime.
