![DSH Bot · DeepSeek Harness 的 Windows 工作台](docs/ui/cover.svg)

<p align="center">
  <strong>交代一次任务，跟进整个团队。</strong><br>
  <a href="https://github.com/wuuu854-boop/dsh-bot/releases/latest"><strong>下载</strong></a> ·
  <a href="#安装">安装</a> ·
  <a href="docs/COMPUTER_CONTROL.md">桌面操作</a> ·
  <a href="docs/README.md">使用手册</a> ·
  <a href="README.en.md">English</a>
</p>

DSH Bot 是 **DeepSeek Harness（DSH）** 的 Windows 插件。你可以在一个工作台里安排专家协作、查看应用窗口，或从几周前的聊天中找回一条决定。任务在本机执行，模型由你在 DSH 里选择。

![星港主题下的工作台，左侧是任务列表，右侧是新任务和输入区。图中使用虚构数据。](docs/ui/home.png)

## 安装

准备好 **Windows 10/11、DeepSeek Harness 0.3.0-rc.3 或更新版本（当前验证 0.4.0-rc.2）和 Node.js 22 或更高版本**。发送任务前，请在 DSH 中配置可用模型。

1. 从 [最新发布页](https://github.com/wuuu854-boop/dsh-bot/releases/latest) 下载 `dsh-bot-<版本>.zip`，解压到固定位置。
2. 在 DSH 插件管理器中安装包含 `package.json` 的目录。也可以[从源码安装](docs/GUIDE.md#安装)。
3. 重载插件，从侧栏打开 **DSH Bot**。首次安装只有一位成员，叫「老大」。需要其他角色时再添加。

**已有安装？** 完全退出 DSH，备份原插件目录，再替换插件文件。重新打开 DSH 即可，保留现有工作区、模型和授权设置。[核对安装包和更新内容](docs/RELEASE.md)

## 第一个任务

先试一件不用访问文件、桌面或网页的事。把下面的话发给老大。

> 请把这段交接记录整理成待办表，列出负责人、截止时间和待确认项。只在对话里回答，缺失的信息标为“待确认”。
>
> 小林周五前校对图表。小周负责排版，等图表定稿后再开始。发布前还需要一个人检查链接。

检查表里有没有把检查链接的人标为“待确认”。随后按 <kbd>Ctrl</kbd> + <kbd>F</kbd> 搜索“图表”，或从右上角的更多菜单导出 Markdown。

- **分头审稿**　[添加两位专家](docs/TEAM.md)，给每人设置职责。让老大派活，查看各自回执和汇总。
- **继续任务**　按 <kbd>Ctrl</kbd> + <kbd>K</kbd> 打开任务总览，筛选待处理项，或搜索跨会话消息。
- **查看窗口**　打开单人任务的 **桌面操作**，先选 **仅观察**，再用[虚构批次窗口](docs/COMPUTER_CONTROL.md)练习。

## 桌面操作与隐私

> [!NOTE]
> 升级到 DSH 0.4.0-rc.2 后，请更新到 [6.39.2](https://github.com/wuuu854-boop/dsh-bot/releases/latest)：同步 rc.2 的兼容性验证，并保留 workspace v3、Computer Use 的 `normalized`/`moveBy`、`workspace/session-stop` 会话停止事件、长任务 token 优化、首次使用说明 `cua-first-use` 确认、授权超时与热重载修复。[查看处理步骤](docs/COMPUTER_CONTROL.md#第一次使用)

在 DSH 内置插件中启用「自动电脑操作」。在任务里写清楚目标窗口、允许的动作和停止条件。应用授权由你在 DSH 中决定。写入后检查回读结果，证据不足的任务会留待复核。

> [!IMPORTANT]
> 使用远程模型时，任务文字、工具结果、窗口图像和控件树可能发给模型服务商。先收起敏感内容。**仅观察** 只约束原生 Computer Use 工具，文件、终端和屏幕预览分别管理。

<details>
<summary>查看桌面操作面板与复查记录</summary>

![远山主题下的任务对话、操作记录和复查状态，使用虚构数据](docs/ui/computer-use.png)

</details>

## 五套主题

点击右上角的色块，按方向键选择主题，按 Enter 应用。插件会记住选择。

[![从左到右为星港、杏日、远山、极夜、赤峡。点击查看主题和窄栏使用说明。](docs/ui/themes.png)](docs/UI_DESIGN.md)

## 继续阅读

[使用手册](docs/README.md) · [命令行](docs/GUIDE.md#常用命令) · [API](docs/API.md) · [性能实测](docs/PERFORMANCE.md) · [提交问题](https://github.com/wuuu854-boop/dsh-bot/issues)

[![构建与测试](https://github.com/wuuu854-boop/dsh-bot/actions/workflows/checks.yml/badge.svg?branch=main)](https://github.com/wuuu854-boop/dsh-bot/actions/workflows/checks.yml)　[MIT 许可证](LICENSE)
