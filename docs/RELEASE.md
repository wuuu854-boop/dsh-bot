# DSH Bot 6.38.0

[获取安装包](https://github.com/wuuu854-boop/dsh-bot/releases/latest) · [安装步骤](../README.md#安装) · [English](../README.en.md#install)

## 哪些地方更快了

- 连续输入时，已经显示的聊天记录和任务列表不再跟着每次按键重绘。
- 连续翻页时，搜索复用未变化的匹配结果，只生成当前页需要的摘要。
- 群聊批量补录、查找引用和导出 Markdown 时减少了重复处理。

[查看离线实测和复测方法](PERFORMANCE.md) · [开发者变更记录](../CHANGELOG.md)

## 校验安装包

在下载目录打开 PowerShell，执行以下命令。输出应与下方 SHA-256 一致。若不一致，请重新下载并检查文件名。GitHub 自动生成的 Source code 压缩包有不同的校验值。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\dsh-bot-6.38.0.zip
```

```text
9aad32bc68890eeacbf2977364bdabbea4ecbec37c7baba2308df23f9a9d1b28
```

## 升级与恢复

1. 保存尚未发送的草稿，完全退出 DSH，备份原插件目录。若有自行改动，先保留一份独立副本。
2. 解压安装包，确认目录中有 `package.json`。将新版插件放到原安装路径，保留 DSH 用户目录和配置。
3. 重新打开 DSH，检查侧栏、历史和主题。若无法加载，请完全退出 DSH，恢复原插件目录后重试。

## Release notes

Draft edits reuse the existing chat and sidebar. Search can continue across unchanged histories. Group imports and Markdown exports do less repeated work. The five themes, desktop permissions, model settings and storage format are unchanged.

Download the named ZIP above. Check the SHA-256 with PowerShell before extracting. Save unsent drafts and quit DSH completely. Back up the plugin folder, replace its contents with the new plugin and reopen DSH. To roll back, quit DSH and restore the backup at the same path.
