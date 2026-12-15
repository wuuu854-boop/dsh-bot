# DSH Bot 使用手册

[回到首页](../README.md) · [English](../README.en.md) · [下载最新版](https://github.com/wuuu854-boop/dsh-bot/releases/latest)

## 开始使用

| 目标 | 指南 |
| --- | --- |
| 安装插件，检查是否加载 | [安装与配置](GUIDE.md#安装) · [环境自检](GUIDE.md#自检) |
| 找回任务、导出聊天、切换主题 | [工作台与快捷键](UI_DESIGN.md) · [搜索与草稿](GUIDE.md#工作台) |
| 创建专家，查看派活回执 | [角色与工作区](TEAM.md) · [群聊](GUIDE.md#群聊) · [晨会](GUIDE.md#每日晨会) |
| 让 Bot 操作指定应用 | [授权、仅观察与界面验收](COMPUTER_CONTROL.md) · [浏览器驱动](BROWSER_DRIVER.md) |
| 制作文档和演示材料 | [创作工具](CREATIVE_STUDIO.md) |
| 排查更新问题 | [本版说明与校验值](RELEASE.md) · [隐私和限制](GUIDE.md#限制) |

## 开发与验证

- [命令行示例](GUIDE.md#常用命令)和 [HTTP API](API.md) 适用于本机集成。操作前先确认命令是否会发送消息或修改文件。
- [性能报告](PERFORMANCE.md)列出输入、翻页、群聊补录和导出的离线测试条件、样本和复测命令。
- [持续集成](../.github/workflows/checks.yml)列出激活检查、服务端回归与独立浏览器测试使用的环境。
- [技术调研](DISTILLATION.md)和[同类产品对照](COMPETITIVE.md)记录设计时的参考资料。

## 协作流程

![用户向老大交代任务。老大将任务交给专家，收集回执后汇报。](architecture.svg)

[完整功能与命令](GUIDE.md) · [反馈问题](https://github.com/wuuu854-boop/dsh-bot/issues) · [MIT 许可证](../LICENSE)
