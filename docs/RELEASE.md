# DSH Bot 6.39.0

[下载插件和核对 SHA-256](https://github.com/wuuu854-boop/dsh-bot/releases/latest) · [安装步骤](../README.md#安装) · [English](../README.en.md#computer-use)

## 同步 DSH 0.4.0-rc.1

DSH 0.4 是较大的版本跨度，Bot 已按升级指南完成兼容：

- **workspace v3**：工作区不再保存 `path`，改为拥有 environment。Bot 的默认工作区改读 `workspaceRegistry.environments.mainDirectory(defaultEnvironmentId)`，同时保留旧版 `Workspace.path` 回退。
- **Computer Use 坐标**：`relative` 更名为 `normalized`（0–999 整数千分比），并新增 `mouseMove` 的 `moveBy` 相对像素位移。Bot 的坐标守卫、防重复动作摘要和 `bot-desktop` 技能已适配；绝对像素仍需先截图，归一化坐标可用同一窗口的控件树观察。
- 已核对 0.4 的 `ctx.agents` 创建、`agent/request-finish`、Cordis 事件监听器只接受对象选项、workspace/session-stop 列表、PTC `scoped-repl`、`Computer Use` 技能按需加载等变更：Bot 不使用被移除的旧接口。
- 安装态 0.4.0-rc.1 的 `/state`、`/bootstrap`（152 条历史）、`/search`、`/doctor` 均正常；`main` 与 `sidebar.panellist` 中 Bot 的客户端槽位仍处于 active 状态，桌面路径为 `ptc`，`systemInput: ask`，`skill: true`。

## 验证

- 83 项单元/集成测试通过（新增：0.4 `normalized`/`moveBy` 守卫回归、workspace v3 environment 目录解析回归）。
- DSH 0.4.0-rc.1 与 0.3.0-rc.5 的隔离宿主契约全部通过（直接 + PTC，授权 + 超时）。
- 0.4.0-rc.1 安装态连续授权限制回归（直接 / PTC）通过：`prompts=1, passed=1, denied=11, mismatches=0`。

## 已包含

- 6.38.3：长任务 token 优化（稳定运行环境快照；标准任务用 `high`、困难任务用 `max`）。
- 6.38.2：DSH 0.3.0-rc.3 的首次使用说明 `cua-first-use`、授权超时暂停、CUA 服务卸载、本地 API 准入、热重载写句柄释放。
- 6.38.4：DSH 0.3.0-rc.5 兼容同步。

## 升级与恢复

保存草稿并完全退出 DSH（或让 Bot 内置管理器重载插件）。备份插件目录，在原路径替换插件文件，保留用户目录、工作区和配置。重新打开 DSH 后先检查上次操作是否已完成。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\dsh-bot-6.39.0.zip
```

## Release notes

DSH Bot 6.39.0 syncs with DSH 0.4.0-rc.1. The Bot now reads workspace directories through the new v3 environment records and follows the Computer Use `normalized` coordinate option and `moveBy` relative pointer motion while keeping its observation and duplicate-action guards. Existing 6.38.3 token optimizations and all 6.38.x rc.3/rc.5 compatibility fixes remain included. Verified with 83 tests, rc.5 and rc.1 host contracts, and a live installed rc.1 runtime.
