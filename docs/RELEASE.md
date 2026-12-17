# DSH Bot 6.38.2

[下载插件和核对 SHA-256](https://github.com/wuuu854-boop/dsh-bot/releases/latest) · [安装步骤](../README.md#安装) · [English](../README.en.md#computer-use)

## 适配 DSH 0.3.0-rc.3 的 Computer Use

DSH 0.3.0-rc.3 在 Computer Use 中加入了首次使用说明，并让应用/系统键鼠授权默认 30 秒超时。6.38.2 适配这些变化：

- Bot 现在会显示 `cua-first-use` 的待确认卡片（电脑操作首次使用说明），点「在 DSH 中处理」即可到原会话确认。在 DSH 会话中确认首次说明后，同一次调用的应用授权不再倒计时。
- 识别 `APP_ACCESS_TIMED_OUT`、`SYSTEM_INPUT_APPROVAL_TIMED_OUT` 与宿主 `ASK_TIMED_OUT`。授权超时后暂停本轮桌面操作，不再自动重试；核对已完成操作后另发任务继续。
- CUA 服务卸载、结果回调抛错或宿主异步取消被拒绝时，只暂停桌面操作并释放占用；聊天和普通工具继续可用。
- 插件重新加载时清理所有启动定时器，旧实例不再留下延迟工作。
- 显式声明 Bot API 路由的准入策略：回环请求可匿名，其他来源拒绝；`bot_cli`、`qq_remote` 等本机助手恢复正常。
- 热重载时先等待旧会话的写句柄释放，并对短暂的 `already owned by an active write handle` 做有限重试，不会把旧任务线程卡在“无法恢复这个任务会话”。

默认超时由 DSH 管理。需要更长等待时，在 profile 的 `cua-windows` 配置中设置 `approvalTimeoutMs`（毫秒，`false` 关闭倒计时）；单次任务仍只申请一个新应用，切换会话、在授权卡片内移动指针或按键也会取消倒计时。

## 验证

- 开发目录通过 79 项单元/集成测试（含 6 项新增的 rc.3 适配回归）。
- 在同一份 mock 契约下对 DSH 0.3.0-rc.2 与 0.3.0-rc.3 宿主包分别跑通直接调用与 PTC 的授权/超时路径（`scripts/test-host.mjs`）。
- 本机 DSH 0.3.0-rc.3 运行时加载插件并用模拟应用验证连续授权限制。

## 升级与恢复

保存草稿并完全退出 DSH。备份插件目录，在原路径替换插件文件，保留用户目录、工作区和配置。重新打开 DSH 后先检查上次操作是否已完成。需要恢复时退出 DSH，换回原插件目录。

在下载目录用 PowerShell 执行下方命令，与发布页的 SHA-256 对照。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\dsh-bot-6.38.2.zip
```

## Release notes

DSH Bot 6.38.2 adapts to DSH 0.3.0-rc.3 Computer Use. The Bot surfaces the one-time `cua-first-use` introduction and routes it to the DSH session. `APP_ACCESS_TIMED_OUT`, `SYSTEM_INPUT_APPROVAL_TIMED_OUT` and `ASK_TIMED_OUT` now pause desktop work for the turn instead of retrying. Unloading CUA services, broken result callbacks and rejected asynchronous cancellations fail closed for desktop work only while chat stays usable, and plugin reload clears all startup timers. DSH still owns every approval decision.
