# DSH Bot 6.39.2

[下载插件和核对 SHA-256](https://github.com/wuuu854-boop/dsh-bot/releases/latest) · [安装步骤](../README.md#安装) · [English](../README.en.md#computer-use)

## 同步 DSH 0.4.0-rc.2

0.4.0-rc.2 的官方升级指南只有一项：POSIX 上 `write` / `apply_patch` 新建文本文件的默认权限从 0600 改为 0644（受 umask 限制）。Bot 只支持 Windows 且用 Node `fs` 写文件，因此不受影响；其余提交是 UI 布局/侧栏性能、已结束轮次的分叉按钮和 CI 证据。核对后无需行为代码改动。验证覆盖：

- DSH 0.4.0-rc.2 隔离宿主包：直接 / PTC 与授权 / 超时的 4 项契约全部通过。
- 安装态 0.4.0-rc.2：loop/PTC 连续授权限制回归通过（`prompts=1, passed=1, denied=11, mismatches=0`）。
- 85 项单元/集成测试通过；`/state` 与 `/bootstrap` 加载 152 条历史，`/doctor` 7 项全绿；`main` / `sidebar.panellist` 的 `dsh-bot` 槽位 active；桌面路径 `ptc`、`skill: true`、`systemInput: ask`。

## DSH 0.4 适配（6.39.0 / 6.39.1）

- **workspace v3**：默认工作区读 `workspaceRegistry.environments.mainDirectory(defaultEnvironmentId)`，并保留旧 `Workspace.path` 回退。
- **Computer Use**：支持 `normalized`（0–999 千分比，替代 `relative`）与 `mouseMove` 的 `moveBy`；绝对像素仍需先看最新截图，归一化坐标可用控件树观察。
- **会话停止**：监听 `workspace/session-stop`（兼容旧 `{ sessionId }`），释放匹配 Agent 的写句柄并停用对应本地例程。
- **例程**：统一由本地调度器运行；移除按旧 API 调用的 DSH 原生 schedule 镜像。
- **profile**：移除已失效的 `ui-sidebar-documentpreview.newFilePreview`（备份 `cordis.patch.yml.bak-20261228-rc040`）。

## 已包含

- 6.38.3：长任务 token 优化（稳定运行环境快照；标准任务 `high`，困难任务 `max`）。
- 6.38.2：首次使用说明 `cua-first-use`、授权超时暂停、CUA 服务卸载、本地 API 准入、热重载写句柄释放。
- 6.38.4 / 6.39.x：DSH 0.3.0-rc.5 → 0.4.0-rc.2 的兼容同步。

## 升级与恢复

保存草稿并完全退出 DSH（或让 Bot 内置管理器重载插件）。备份插件目录，在原路径替换插件文件，保留用户目录、工作区和配置。重新打开 DSH 后先检查上次操作是否已完成。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\dsh-bot-6.39.2.zip
```

## Release notes

DSH Bot 6.39.2 syncs with DSH 0.4.0-rc.2. The rc.2 upgrade guide only changes default POSIX permissions for newly created text files (the Bot is Windows-only and uses Node `fs`), so no behavior change was required; rc.2 host contracts, the installed loop/PTC contracts, all 85 tests and the live state/slots checks pass. The complete DSH 0.4 adaptation from 6.39.0/6.39.1 (workspace v3, Computer Use `normalized`/`moveBy`, `workspace/session-stop`, local-only routines) plus all earlier token and compatibility fixes remain included.
