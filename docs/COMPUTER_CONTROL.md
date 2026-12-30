# 用 DSH Bot 操作应用窗口

## 连续授权与闪退

1. 如果弹窗连续出现，先停止任务。不要逐个点允许，也不要为排障改成永久授权或管理员模式。暂时不需要桌面操作时，在任务空闲时选择 **关闭**。仅观察也可能触发应用授权。
2. 保存草稿，完全退出 DSH 后更新插件。重新打开后检查当前窗口里已经完成的动作，尤其是保存、提交和发送，避免重复执行。
3. 每轮只指定一个目标应用。6.38.3 每轮最多转交一次新的应用访问请求。需要另一个新授权时会暂停本轮桌面操作。先核对前一步结果，再在下一条任务里指定新的应用。DSH 已有授权和全局键鼠授权分别管理。
4. 若仍然退出，记录触发时间、DSH 和插件版本、允许还是拒绝、进程退出还是白屏。请只提供脱敏错误类型和故障模块，勿上传完整日志、会话、窗口内容或密钥。

## 第一次使用

1. 在 DSH 内置插件中启用「自动电脑操作」，确认系统支持原生辅助程序，再新建一个单人任务。建议选 PTC。DSH Bot 不修改宿主开关、模型或授权。
2. 点击输入框下的 **桌面操作**。先看当前模型和工具路径。PTC 使用宿主在 `run_code` 中给出的 `connectCua` 初始化代码，其他预设可能提供 `cua_run_code` 或直接提供 `cua`。面板列出实际检测到的路径。
3. 说明应用、窗口、允许做的操作和停止条件。用 **仅观察** 试读，再在空闲时切换到 **自动**。需要应用权限时，在 DSH 原会话中决定是否允许。如果跳转不可用，直接打开对应的 DSH 会话。
4. 使用 **添加界面验收** 写下一个可核实的结果。这只会编辑草稿。完成后查看操作数、已复查数和最近的操作。需要人工确认的结果会留在任务总览的“待处理”中。

DSH 0.3.0-rc.3 及之后（含 0.3.0-rc.5、0.4.0-rc.1/rc.2）会在第一次选择应用前显示一次说明「New feature: computer use」。6.38.2 起把它显示为 Bot 的待确认卡片（**电脑操作首次使用说明**）；点 **在 DSH 中处理**，在原会话里点 **Got it**，之后的应用授权会继续。首次说明和授权卡片默认有 30 秒倒计时；切到原会话、把指针移进卡片或使用卡片内键盘后，倒计时会取消。授权超时会以 `APP_ACCESS_TIMED_OUT` 或 `SYSTEM_INPUT_APPROVAL_TIMED_OUT` 结束，会暂停本轮桌面操作，不会自动重试；核对已完成动作后另发任务继续。要调整默认时长，可在 profile 的 `cua-windows` 配置中设置 `approvalTimeoutMs`（毫秒，或 `false` 关闭倒计时）。

DSH 0.4 起，窗口坐标的千分比选项叫 `normalized`（0–999）；小幅相对移动用 `moveBy`。Bot 仍要求绝对像素先看最新窗口截图、每次操作后回读同一窗口，并在失败或超时后暂停。

[官方更新日志](https://api-docs.deepseek.com/zh-cn/updates/)和[自动电脑操作指南](https://api-docs.deepseek.com/zh-cn/guides/computer_use/)说明，2026 年 12 月 14 日的 DeepSeek-V4.1-Flash-1214 仍使用 `deepseek-flash`。第三方路由请自行确认具体版本、图像输入和工具支持。Bot 编辑器可在指定模型和跟随默认之间切换。恢复已有会话时请以面板显示的实际模型为准。

| 模式 | 允许范围 |
| --- | --- |
| 自动 | 在 DSH 授权范围内读取和输入。单个任务持有当前操作权。 |
| 仅观察 | 允许原生查询、控件树和窗口截图，拦截显式启动、激活、输入与修改。DSH 在选择应用时仍可能启动它。 |
| 关闭 | 拦截此任务的原生 CUA 工具。 |

这些模式约束本插件接入的原生 CUA 调用。旧版电脑预览、终端、文件、浏览器脚本和其他插件有各自的权限，切换模式不会隔离整台电脑。不要依赖无人值守或管理员模式代答授权。未经允许不使用全局键鼠。最好在无敏感数据的独立测试环境验证，宿主提示文件沙箱只有部分限制时尤其如此。

## 用虚构数据验证

在 Windows 插件目录运行下列命令。需要系统的 .NET Framework 4.x C# 编译器。脚本将测试程序编译至单独的临时目录并输出路径。加 `-BuildOnly` 只编译。

```powershell
.\scripts\Start-DesktopFixture.ps1
```

出现 **DSH Bot Lab - Synthetic batches** 窗口后，新建单人任务。确认当前模型可读图，收起敏感内容，然后尝试下面的指令。

```text
只操作 DSH Bot Lab 的 Synthetic batches 窗口。
在六个卡片中找出 units 数量最高的一项，点它一次。
把 Reference 填为 LAB-1214，点一次 Save locally。
不使用全局键鼠，不对外发送，保存后读取状态。已有记录就先检查，禁止重复保存。
界面验收：Saved MOSS 26 / LAB-1214 / count 1
```

卡片由画布绘制，控件树只显示选择区域。模型需要从窗口图中识别数量和位置。输入框与按钮可用当前控件 ID 操作。核对选中项、Reference 和保存次数。第一轮应为 MOSS 26、310 units、count 1。点击 Shuffle 后可改为找最接近 280 的项，正确结果为 FERN 42、285 units。再次打乱，排除名称含字母 E 的项并取余下数量最小的批次，应得到 IRIS 84、240 units。

窗口关闭后丢弃练习数据。演示程序不保存数据、不联网。使用远程模型做题可能传送窗口内容并产生费用。`npm run test:desktop` 只运行临时状态、模拟工具和本机回环接口回归，不会启动测试窗口或调用模型。

## 如何判断结果

- 每条 `界面验收：预期文字` 或 `UI check: expected text` 单独占一行。多个条件须同时命中最终目标窗口的一次非差分控件树读取。匹配按原文区分大小写。控件树截断时可以适当增加深度和节点上限。
- 工具返回 `dispatched` 仅表示动作已派发。Bot 将读回次数与执行次数分开，检查同一应用和窗口。截图可以核对视觉结果，文字验收必须有控件树证据。目标消失、操作失败、写入被拦截、没有变化、提示事先已存在或只看到模型回复时，请人工检查结果。
- 文字命中只证明界面显示了这些文字。涉及实际收款、远端文件、提交或收件人时，还应核对业务系统中的独立记录。
- 元素 ID 必须属于当前快照。像素坐标以返回窗口图为准，不能再加桌面偏移或 DPI 倍数。观察超过 90 秒、另一任务操作桌面或用户切换目标后，重新观察。不要盲目重复点击。
- 任务限额包含 PTC 内层的原生调用。剩余预算不足以执行并回读时，Bot 应停止操作。切换观察方式无法解除同一提交的重复保护。任务中断后重新定位，先核实最后一次输入是否已生效。
- 桌面活动只保留计数和最多 8 条动作状态。插件会隐藏原生参数与结果，并对可能包含窗口访问的 PTC 代码做脱敏。用户提示、回答、手动保存的技能和 DSH 的原始会话及附件另行保存，避免包含密码或其他私密信息。

## 常见问题

| 现象 | 操作 |
| --- | --- |
| 未开启、旧版宿主或工具未就绪 | 检查宿主版本、内置插件、预设和原生辅助程序，重新创建任务。 |
| 找不到官方技能 | 在 DSH 检查 `computer-use` 是否提供给当前智能体。插件只补充 [bot-desktop](../skills/bot-desktop/SKILL.md)。 |
| 一直待复核 | 核对原窗口是否关闭、文字能否从控件树读取、是否只读取差分，以及文字是否在输入前就已出现。 |
| 窗口操作被拦截 | 检查任务模式、焦点、其他任务占用、最近快照和预算。拒绝授权后需停止。 |
| 只想查状态 | 使用 [desktop 命令](API.md#桌面操作)。诊断不会新建会话或采集屏幕。 |

## 旧版脚本与设计调研

下文记录 2026 年 11 月 11 日的调研和旧版脚本。使用原生 CUA 时以上述操作和宿主规则为准。

### 样本（GitHub API，star 数为调研时）

| 项目 | Stars | 语言/许可 | 可蒸馏点 |
|---|---:|---|---|
| [OpenInterpreter/open-interpreter](https://github.com/OpenInterpreter/open-interpreter) | 68.9k | Rust/Apache-2.0 | 极简 computer API：screenshot / click / keyboard / display，动作少而稳定 |
| [bytedance/UI-TARS-desktop](https://github.com/bytedance/UI-TARS-desktop) | 39.6k | TypeScript/Apache-2.0 | 截图 + grounding 兜底；屏幕元数据/缩放；action schema |
| [AutoHotkey/AutoHotkey](https://github.com/AutoHotkey/AutoHotkey) | 13.5k | C++/GPL-2.0 | 窗口激活、键盘/剪贴板、热键，Windows 输入层经验 |
| [robotframework/RobotFramework](https://github.com/robotframework/RobotFramework) | 12.0k | Python/Apache-2.0 | 等待/重试/关键字分层，失败可诊断 |
| [bytedance/UI-TARS](https://github.com/bytedance/UI-TARS) | 11.7k | Python/Apache-2.0 | GUI 感知与动作空间，坐标与控件的混合策略 |
| [CursorTouch/Windows-MCP](https://github.com/CursorTouch/Windows-MCP) | 11.5k | Python/MIT | 无障碍树快照 + 元素索引；窗口/进程/剪贴板工具化 |
| [microsoft/UFO](https://github.com/microsoft/UFO) | 10.2k | Python/MIT | UIA 控件 + 应用 API 的混合控制，优先语义控件 |
| [pywinauto/pywinauto](https://github.com/pywinauto/pywinauto) | 6.4k | Python/BSD-3 | UIA backend、控件 wrapper、等待与重试 |
| [RaiMan/SikuliX1](https://github.com/RaiMan/SikuliX1) | 3.3k | Java/MIT | 图像匹配只作为最后兜底 |
| [FlaUI/FlaUI](https://github.com/FlaUI/FlaUI) | 3.2k | C#/MIT | UIA2/UIA3 树、pattern 调用、控件缓存 |
| [OpenAdaptAI/OpenAdapt](https://github.com/OpenAdaptAI/OpenAdapt) | 1.9k | Python/MIT | 记录/回放、无障碍事件与截图对齐 |
| [microsoft/WindowsAgentArena](https://github.com/microsoft/WindowsAgentArena) | 0.9k | Python/MIT | Windows agent 评测环境与可复现任务 |

没有复制上述项目的代码；只蒸馏交互模式和工程约束。

### 蒸馏出的原则

1. **语义控件优先，坐标最后**：优先 UIA 的 Invoke / SelectionItem / Toggle / ValuePattern；坐标只对 canvas、PDF、游戏、图片按钮兜底。
2. **先快照后动作**：先 `uia.py list` 拿窗口、角色、名称、值、边界、可用状态；动作后重新读取，不靠猜。
3. **动作必须可验证**：点击/输入后检查窗口标题、控件值或页面文本是否变化；没变化就停，不重复。
4. **坐标要归一化**：UIA provider 可能返回 2x 坐标（DSH 窗口就是 2x），不能直接 `SetCursorPos`；用 Win32 窗口矩形和 UIA 窗口矩形求比例。
5. **窗口/进程要可区分**：同名窗口很多，必须带 `process`、`pid`、`dpi`；激活和截图按窗口范围，不截整个桌面。
6. **等待是动作的一部分**：窗口出现、控件出现、值变化、页面加载都要有超时和明确的失败原因。
7. **截图不是默认路径**：截图只用于视觉-only 场景；能用 UIA 文本/控件就不截图，减少隐私与 token 成本。
8. **可回放**：记录窗口、元素名、动作、前后值，失败时能解释“点了什么、为什么没继续”。

### 本仓已落地

- `scripts/uia.py`
  - `list`：窗口无障碍树（role/name/value/bounds/enabled/patterns）；
  - `click`：Invoke/Select/Toggle/Expand，最后才鼠标兜底；
  - `type`：SetFocus + 键盘输入；
  - `wait`：等控件出现；
  - 坐标归一化：UIA 2x → Win32 屏幕坐标。
- `scripts/computer.py`
  - 窗口列表带 `process` / `pid` / `dpi`；
  - `window-shot`：只截目标窗口；
  - `clipboard get/set`；
  - `launch` / `wait-window`；
  - 多显示器虚拟桌面与 DPI-aware 截图。
- `scripts/edge.py`
  - Edge / Chrome / Brave / Chromium 自动选择；
  - `read --all` 跨 iframe；
  - `click --all --verify`、`wait-change`。
- `scripts/course.py`
  - 视频/PPT/题目/下一回合状态机；
  - stalled 熔断与考试页保护。

### 有意不做

- 不默认全屏截图后让模型猜坐标；
- 不引入需要管理员驱动/内核权限的远程控制；
- 不复制 GPL/闭源项目的代码；
- 不绕过验证码、DRM、考试/监考。
