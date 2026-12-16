# DSH Bot 6.38.1

[下载插件和核对 SHA-256](https://github.com/wuuu854-boop/dsh-bot/releases/latest) · [安装步骤](../README.md#安装) · [English](../README.en.md#computer-use)

## 桌面授权稳定性

有用户反馈连续批准多个应用后 DSH 退出。这个补丁减少授权弹窗，并修正停止任务后收到旧答复的问题。

- 每轮最多转交一次新的应用访问请求。不同 Bot 同时等待授权时，保留第一个请求。需要后续授权时，先核对已完成的动作，再分步继续。
- DSH 仍负责授权决定和已保存权限。插件不会自动点击允许或拒绝。全局输入仍单独授权。
- 正在跳转到 DSH 授权页时，重复点击不会再次打开会话。用户仍可停止任务。

在 DSH 0.3.0-rc.2 的隔离运行时中，以模拟应用测试了直接工具和 PTC 两条路径。已复现并限制连续弹窗。尚未复现用户报告的进程闪退。[故障排查](COMPUTER_CONTROL.md#连续授权与闪退)

## 升级与恢复

保存草稿并完全退出 DSH。备份插件目录，在原路径替换插件文件，保留用户目录、工作区和配置。重新打开 DSH 后先检查上次操作是否已完成。需要恢复时退出 DSH，换回原插件目录。

在下载目录用 PowerShell 执行下方命令，与发布页的 SHA-256 对照。请使用指定的 ZIP，GitHub 自动生成的源码压缩包另有校验值。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\dsh-bot-6.38.1.zip
```

## Release notes

The plugin limits new application access prompts to one per turn, prevents overlapping prompts and discards stale replies. DSH still owns all grants. Both the direct and PTC routes were tested with simulated applications. The reported desktop process exit remains unconfirmed. Save drafts, quit DSH, back up the plugin folder and replace the plugin files before restarting.
