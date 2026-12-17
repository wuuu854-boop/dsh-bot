# DSH Bot 6.38.3

[下载插件和核对 SHA-256](https://github.com/wuuu854-boop/dsh-bot/releases/latest) · [安装步骤](../README.md#安装) · [English](../README.en.md#computer-use)

## 降低 token 消耗

- 运行环境快照原来包含精确到秒的当前时间。DSH 只要发现快照文本变化，就会在下一步重新注入整份约 13 KB 的运行时上下文并永久留在历史里，导致每步都产生新的未缓存输入。现在快照只保留日期（需要精确时间时用 `Get-Date`）；同一场 55 步的考试任务原本生成了 55 份快照（约 68 万字符），去除时间抖动后只需 4 份，约省 15 万 token。
- 任务难度现在真正决定推理强度：`标准` 使用 `high`，`困难` 才使用 `max`；Bot 编辑器中显式选择的值也会被尊重。此前 lead 会被强制成 `max`，即使输入框选的是标准难度，也会以 `max` 思考，增加输出 token。
- 已经因预算中止的线程保留 checkpoint，取消预算后可直接继续。若要彻底从头计算上下文，请新建任务（新线程）。

## 兼容与验证

- 保留 6.38.2 的全部 DSH 0.3.0-rc.3 适配（首次使用说明、授权超时、CUA 服务卸载、本地 API 准入、热重载写句柄释放）。
- 81 项单元/集成测试通过；DSH 0.3.0-rc.2 / rc.3 宿主契约通过。

## 升级与恢复

保存草稿并完全退出 DSH（或让 Bot 内置管理器重载插件）。备份插件目录，在原路径替换插件文件，保留用户目录、工作区和配置。重新打开 DSH 后先检查上次操作是否已完成。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\dsh-bot-6.38.3.zip
```

## Release notes

DSH Bot 6.38.3 reduces token usage for long tasks. The runtime-context snapshot no longer embeds a per-second clock, so DSH stops re-injecting the same ~13 KB context on every step (55 snapshots → 4 on the sample exam task, about 150k tokens saved). Task difficulty and per-bot reasoning effort now take effect: standard tasks run at `high` and only hard tasks use `max`. All DSH 0.3.0-rc.3 compatibility fixes from 6.38.2 remain included.
