# DSH Bot 6.38.4

[下载插件和核对 SHA-256](https://github.com/wuuu854-boop/dsh-bot/releases/latest) · [安装步骤](../README.md#安装) · [English](../README.en.md#computer-use)

## 同步 DSH 0.3.0-rc.5

DSH 0.3.0-rc.3 → rc.5 的官方差异集中在 Bash/Pwsh 可省略 `description`、shell 超时转后台的状态展示与构建号；Bot 使用的 Host 服务、用户问答、Computer Use、工具守卫和本地 API 路由接口没有变化。本版是兼容性同步：

- 在 DSH 0.3.0-rc.5 的隔离宿主包上跑通直接调用与 PTC 的授权/超时契约。
- 在安装态 0.3.0-rc.5 运行时复跑直接与 PTC 的连续授权限制回归：`prompts=1, passed=1, denied=11, mismatches=0`。
- 81 项单元/集成测试通过；`/health` 返回 `version: 6.38.4`，无宿主报错。

## 已包含的 6.38.3 优化

- 运行环境快照不再带秒级时间，DSH 只在内容真正变化时重新注入，避免每步重复约 13 KB 运行时上下文；示例 55 步任务从 55 份快照降到 4 份（约省 15 万 token）。
- 标准任务实际使用 `high` 推理，困难任务才用 `max`；Bot 编辑器里显式设置的值也会被尊重。
- 6.38.2 的 DSH 0.3.0-rc.3 适配（首次使用说明 `cua-first-use`、授权超时、CUA 服务卸载、本地 API 准入、热重载写句柄释放）继续有效。

## 升级与恢复

保存草稿并完全退出 DSH（或让 Bot 内置管理器重载插件）。备份插件目录，在原路径替换插件文件，保留用户目录、工作区和配置。重新打开 DSH 后先检查上次操作是否已完成。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\dsh-bot-6.38.4.zip
```

## Release notes

DSH Bot 6.38.4 syncs with DSH 0.3.0-rc.5. The rc.3 → rc.5 diff only changed optional Bash/Pwsh descriptions, background shell status and version builds; the host services, user questions, Computer Use, tool guards and local API routes used by the Bot are unchanged. Verified against rc.5 host packages and the installed rc.5 runtime. The 6.38.3 token optimizations (stable runtime snapshot and difficulty-driven reasoning effort) and all 6.38.2 rc.3 compatibility fixes remain included.
