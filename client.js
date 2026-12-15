window.__ModuleLoader__.load({
  id: '@local/dsh-bot',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useState, useEffect, useRef, useMemo, useCallback } = React
    const ReactDOM = (() => {
      try {
        return require('react-dom')
      } catch {
        return null
      }
    })()

    const NS = 'dsh-bot'
    const API_BASE = '/dsh-bot/api'
    const SEARCH_PAGE_SIZE = 40
    const PANEL_ID = 'dsh-bot'
    const STORAGE_VOICE = 'dshbot.voice'
    const STORAGE_RAIL = 'dshbot.railPinned'

    const COPY = {
      zh: {
        panel: 'DSH Bot',
        tagline: '本地智能体 · 全权限',
        moreActions: '更多任务操作',
        online: '本机在线',
        connecting: '连接中',
        offline: '离线',
        newTask: '新任务',
        tasks: '任务',
        overview: '任务总览',
        overviewFind: '搜索任务、群聊或 Bot',
        overviewAll: '全部',
        overviewAction: '待处理',
        overviewRunning: '运行中',
        overviewArchived: '已归档',
        overviewDrafts: '草稿',
        overviewReset: '清除筛选',
        overviewNone: '没有符合条件的任务',
        overviewError: '任务总览刷新失败',
        overviewDaily: '今日用量',
        overviewResetTime: '本地时间零点重置',
        overviewApproval: '待审批',
        overviewQuestion: '待回答',
        overviewResume: '可继续',
        overviewFailed: '失败',
        overviewAborted: '已中断',
        overviewSuccess: '已完成',
        overviewReview: '待复核',
        overviewIdle: '空闲',
        overviewDraft: '草稿',
        overviewCurrent: '当前',
        overviewOpen: '打开任务总览',
        searchIncomplete: '有 {n} 个会话的正文暂时无法读取',
        exportTruncated: '内容较长，已导出截断版本',
        noTasks: '还没有任务',
        welcomeTitle: '今天想完成什么？',
        welcomeSub: '从下面选个起点，或在输入框中描述任务。',
        welcomeTeamCta: '添加专家',
        welcomeTeamHint: '让不同的 Bot 分工协作',
        starterDesktop: '操作应用窗口',
        starterSystem: '查看电脑状态',
        starterFiles: '整理下载文件',
        starterProject: '检查项目',
        starterBackup: '备份文档',
        previewDraft: '填入草稿',
        guideOpen: '使用指引',
        guideKicker: '新手上路',
        guideTitle: '4 步认识 DSH Bot',
        guideStep1Title: '一句话交代',
        guideStep1Body: '不用学命令，直接把目标、范围、完成标准说清楚。',
        guideStep1Bullet1: '说清“做到什么算完成”，比说步骤更有用。',
        guideStep1Bullet2: '不确定时先说“先别动，给我方案”。',
        guideStartTask: '新建第一个任务',
        guideStep2Title: '专家按需添加',
        guideStep2Body: '默认只有老大。需要课程、磁盘、软件等专家时再加，不用一次装一堆。',
        guideStep2Bullet1: '每个专家有独立记忆、技能和工作区。',
        guideStep2Bullet2: '也可以直接让老大判断该不该招人。',
        guideAddSpecialist: '添加一个专家',
        guideStep3Title: '常用入口',
        guideStep3Body: '这些入口能省很多重复操作。',
        guideStep3Bullet1: '模板：日报、复盘、智慧职教/刷课。',
        guideStep3Bullet2: '记忆：长期偏好、固定流程、项目背景。',
        guideStep3Bullet3: '语音在输入框右侧，主题在右上角三个点。',
        guideStep4Title: '它怎么动电脑',
        guideStep4Body: '在输入框下方打开“桌面操作”，检查当前模型、权限和窗口操作记录。',
        guideStep4Bullet1: '原生工具先读窗口控件。遇到画布时，只取目标窗口图像。',
        guideStep4Bullet2: '在 DSH 会话里决定应用授权。每次修改后复查原窗口。',
        guideStep4Bullet3: '考试、监考、交卷页面不会自动作答。',
        guideSkip: '以后再说',
        guidePrev: '上一步',
        guideNext: '下一步',
        guideDone: '开始使用',
        suggestion1: '列出当前占用资源最多的应用，并说明它们在做什么。',
        suggestion2: '按文件类型整理下载文件夹，先列出分类方案，等我确认后再移动。',
        suggestion3: '检查这个项目的依赖与测试，列出最值得优先修复的问题。',
        suggestion4: '帮我写一个每天备份文档的脚本，先说明保存位置和恢复方法。',
        inputPlaceholder: '描述任务，或拖入文件和截图…',
        inputBusy: '它正在干活。输入可即时插话。',
        attach: '添加附件',
        pasteHint: '可直接粘贴截图',
        dropHint: '松手添加文件 / 截图',
        uploading: '正在上传',
        uploadFailed: '附件上传失败',
        uploadTooLarge: '附件不能超过 20MB',
        removeAttachment: '移除附件',
        dictate: '语音输入',
        voiceStarted: 'Windows 听写已开启，说完再点一次麦克风结束',
        voiceStopped: 'Windows 听写已关闭',
        voiceStop: '结束语音输入',
        voiceUnsupported: '当前环境不支持语音识别',
        voiceFailed: '语音识别失败',
        send: '发送',
        sending: '发送中',
        stop: '停止',
        stopHint: '立即停止当前任务',
        stopDone: '已停止',
        stopping: '停止中…',
        hint: 'Enter 发送 · Shift + Enter 换行',
        difficulty: '任务难度',
        difficultySimple: '简单',
        difficultyStandard: '标准',
        difficultyHard: '困难',
        difficultySimpleHint: '直接给结果，少绕路',
        difficultyStandardHint: '完整执行并验证',
        difficultyHardHint: '深入分析，多一步核验',
        localAccess: '本地电脑',
        computer: '电脑',
        desktop: '桌面操作',
        desktopApp: '访问应用',
        desktopInput: '使用全局键鼠',
        desktopAskHint: '请到 DSH 确认应用名称和权限范围。拒绝或停止后，本轮不会自动重试。',
        desktopInputHint: '系统键鼠可能影响你正在使用的窗口。请在 DSH 单独决定是否允许。',
        desktopMode: '本任务的 CUA 模式',
        desktop_auto: '自动',
        desktop_inspect: '仅观察',
        desktop_off: '关闭',
        desktopHint_auto: '在 DSH 授权范围内操作。每次输入后，重新读取目标窗口。',
        desktopHint_inspect: '只允许 CUA 读取窗口。选择应用时 DSH 可能将其启动。',
        desktopHint_off: '禁止此任务调用原生 CUA。不改变文件和终端权限。',
        desktopBusy: '任务运行时不能切换模式。',
        desktopBlocked: '全局键鼠已禁用',
        desktopAsk: '全局键鼠由 DSH 管理',
        desktopSkill: '官方技能可用',
        desktopSkillMissing: '未检测到官方技能',
        desktopModelHint: '请确认当前提供方支持图像和 Computer Use。',
        desktop_ptc: 'PTC',
        desktop_direct: '原生工具',
        desktop_program: '独立程序',
        desktop_disabled: '未开启',
        desktop_unavailable: '工具未就绪',
        desktop_legacy: '旧版宿主',
        desktopEnable: '请在 DSH 的内置插件中开启“自动电脑操作”，然后新建任务。',
        desktopCheck: '检查 DSH 的系统支持、原生辅助程序和当前智能体预设。',
        desktopHistory: '桌面操作记录',
        desktopPrevious: '上轮桌面操作',
        desktopPrefix: '界面验收：',
        desktopExisting: '操作前就有这段文字，请核对结果',
        desktopError: '有操作失败，请核对当前窗口',
        desktopClosed: '原窗口已关闭，请核对操作结果',
        desktopBlockedAction: '有操作被拦截，请核对实际结果',
        desktopLive: '已复查 {checked}/{total}',
        desktopSystem: '全局输入 {n} 次',
        desktopEmpty: '还没有桌面操作。打开此面板不会截图。',
        desktopCount: '观察',
        desktopActions: '操作',
        desktopRechecked: '已复查',
        desktopImages: '窗口截图 {n} 次',
        desktopFailures: '失败 {n}',
        desktopDenials: '拦截 {n}',
        desktopMatched: '验收文字已命中',
        desktopMissing: '没有读到验收文字',
        desktopPending: '还有 {n} 次操作待复查',
        desktopNotRead: '等待目标窗口回读',
        desktopNoChange: '回读后界面未变，请核对结果',
        desktopReadback: '已复查窗口，请核对实际结果',
        desktopAssert: '添加界面验收',
        desktopAssertHint: '在草稿中填写预期出现的文字，Bot 会核对目标窗口的控件树。',
        desktopPrivacy: '此面板只保留操作类型和状态。控件文字与窗口图像可能发给当前模型，请先收起敏感内容。',
        desktopStatus_running: '进行中',
        desktopStatus_dispatched: '已派发',
        desktopStatus_observed: '已读取',
        desktopStatus_rechecked: '已复查',
        desktopStatus_unchanged: '无变化',
        desktopStatus_failed: '失败',
        desktopStatus_blocked: '拦截',
        desktopStatus_done: '已完成',
        desktopStatus_unknown: '未知',
        templateDesktop: '操作应用窗口',
        templateDesktopPrompt: '用 DSH 原生 Computer Use 在 <应用> 的 <窗口> 里完成 <操作>。先核对窗口，再操作并复查结果，不对外发送。\n界面验收：',
        activity: '活动',
        memory: '记忆',
        localComputer: '工具面板',
        live: '实时',
        screenUnavailable: '屏幕源未连接',
        screenHint: '选择要在此处预览的屏幕或窗口。',
        shareFailed: '无法启动预览，请检查当前环境的投屏支持和权限。',
        sharingScreen: '正在投屏',
        connectScreen: '浏览器投屏',
        disconnectScreen: '断开投屏',
        screenLocalOnly: '画面只在本机显示',
        cpu: 'CPU',
        memoryLabel: '内存',
        disk: '磁盘',
        apps: '正在运行的窗口',
        noApps: '没有可见窗口',
        workspace: '工作目录',
        copied: '已复制',
        copy: '复制',
        speak: '朗读',
        stopSpeak: '停止朗读',
        reasoning: '思考',
        reasoningHide: '收起思考',
        stalledHint: '90 秒没有新进展，可能卡在授权或等待中。',
        stalledWait: '继续等',
        waitingForInput: '等你确认后继续',
        waitingForInputHint: 'AI 已暂停，不会继续执行',
        working: '正在操作电脑',
        workingOn: '正在',
        thinking: '正在思考下一步',
        queued: '已插话',
        stopped: '已停止',
        error: '出错',
        retry: '重试',
        reset: '重建会话',
        resetConfirm: '重建会话会丢失当前上下文，但保留历史任务。继续？',
        delete: '删除任务',
        deleteConfirm: '删除这个任务？会话记录仍保留在 DSH 历史中。',
        untitled: '新任务',
        justNow: '刚刚',
        minutesAgo: '{n} 分钟前',
        hoursAgo: '{n} 小时前',
        daysAgo: '{n} 天前',
        ranSteps: '执行了 {n} 步',
        noActivity: '还没有动作',
        noActivityHint: '工具调用、命令输出和证据会按时间显示在这里。',
        team: '团队',
        teamTitle: '团队',
        teamRosterTitle: '团队名册',
        teamRosterHint: '老大负责派活和验收；成员在各自会话里执行。',
        teamAssignmentsTitle: '最近派活',
        teamNoAssignments: '还没有派活记录',
        teamFilterAll: '全部',
        teamFilterRunning: '进行中',
        teamFilterSuccess: '完成',
        teamFilterFailed: '失败',
        teamLoadMore: '加载更多',
        teamLead: '老大',
        teamMember: '队员',
        teamNoRoster: '还没有团队成员',
        meetingTitle: '每日晨会',
        meetingHint: '当天第一次打开 DSH 时，全员在 ☀️ 晨会群总结最近工作，老大出纪要。',
        meetingEnabled: '自动晨会',
        meetingWeekdaysOnly: '频率',
        meetingEveryDay: '每天',
        meetingWorkdays: '只在工作日',
        meetingOnlyWhenWork: '触发条件',
        meetingAlways: '每天都开',
        meetingWhenWork: '只在有工作时开',
        meetingRunNow: '立即开晨会',
        meetingLastMinutes: '上次晨会纪要',
        meetingNoMinutes: '还没有晨会纪要。',
        openMeetingGroup: '打开晨会群',
        meetingHistory: '历史纪要',
        meetingChars: '{n} 字',
        meetingExport: '导出纪要',
        meetingExported: '纪要已导出',
        meetingSearch: '搜索日期或内容',
        meetingNoMatch: '没有匹配的纪要',
        meetingSaved: '晨会设置已保存',
        meetingRunStarted: '晨会已开始，稍后看群',
        meetingFailed: '晨会操作失败',
        loadEarlier: '加载更早',
        noMoreHistory: '没有更早的消息了',
        replyYou: '你',
        replay: '回放',
        replayTitle: '对话回放',
        replayEmpty: '这个任务还没有可回放的消息。',
        replayBot: 'Bot',
        replayPlay: '播放',
        replayPause: '暂停',
        replayStep: '回放进度',
        problemTitle: '这次没做成',
        problemUnknown: '执行中断了，但还没有拿到明确原因。',
        problemTried: '已经尝试',
        problemRetry: '重试一次',
        problemRephrase: '换个办法',
        problemCopy: '复制诊断',
        problemCopyDone: '诊断已复制',
        copyFailed: '复制失败',
        problemDetails: '技术细节',
        problemPrompt: '刚才的任务没有完成。请先用中文说明卡在哪一步、可能原因，再换一种更简单的方法继续；不要重复失败的命令。',
        modelMissing: '还没有可用模型',
        technicalDetails: '技术细节（可选）',
        intentWebRead: '读取网页内容',
        intentWebOpen: '打开网页',
        intentWebClick: '点击网页控件',
        intentWebType: '填写网页表单',
        intentDisk: '检查磁盘空间',
        intentProcess: '查看运行中的程序',
        intentFile: '浏览文件',
        intentWait: '等待任务继续',
        intentCommand: '执行一条本机操作',
        intentImage: '查看屏幕画面',
        intentDelegate: '把任务派给',
        intentHire: '招聘新专家',
        intentSearch: '搜索',
        updateAvailable: '发现新版本 v{version}',
        updateHint: '下载新版安装包，重启 DSH 后生效。',
        updateDownload: '下载新版本',
        updateLater: '稍后提醒',
        theme: '界面主题',
        themeDark: '星港',
        themeWarm: '杏日',
        themeInk: '远山',
        themeAurora: '极夜',
        themeEmber: '赤峡',
        themeDarkHint: '夜幕蓝与月光紫',
        themeWarmHint: '暖白与杏橙',
        themeInkHint: '素纸与松墨',
        themeMistHint: '深海青与薄荷绿',
        themeClayHint: '岩灰与珊瑚红',
        modelMissingHint: '请先在 DSH 设置里接入 API 并选择默认模型，再发任务。',
        modelRetry: '重新检测',
        modelConnected: '模型已连接',
        quoteJump: '跳到原消息',
        quote: '引用',
        pinMessage: '置顶',
        unpinMessage: '取消置顶',
        pinnedMessage: '置顶消息',
        pinSaved: '已置顶',
        unpinSaved: '已取消置顶',
        pinnedList: '置顶列表',
        pinnedClearAll: '全部取消置顶',
        searchTitle: '搜索消息',
        searchPlaceholder: '搜索会话、记忆，或输入命令…',
        searchEmpty: '没有匹配的消息或记忆',
        searchFailed: '搜索失败',
        previousPage: '上一页',
        nextPage: '下一页',
        searchRange: '第 {start}–{end} 条，共 {total} 条',
        searchHint: 'Ctrl K 打开命令中心；输入关键词搜索全部会话与记忆',
        commandTitle: '命令中心',
        historyContext: '历史消息',
        searchScopeThread: '本会话',
        searchScopeAll: '全部会话',
        exportThread: '导出会话',
        exported: '会话已导出',
        exportFailed: '导出失败',
        pinsTitle: '收藏夹',
        pinsEmpty: '还没有收藏或置顶消息',
        pinsRemove: '移除收藏',
        rename: '重命名',
        renameHint: '双击重命名',
        renamed: '标题已更新',
        pin: '置顶',
        unpin: '取消置顶',
        archive: '归档',
        unarchive: '取消归档',
        showArchived: '显示已归档（{n}）',
        hideArchived: '隐藏已归档',
        archived: '已归档',
        unarchived: '已取消归档',
        teamHint: '主 Bot 派生的子代理会出现在这里，并行干活。',
        teamEmpty: '没有子代理在跑。',
        qualityTitle: '质量',
        runs: '轮次',
        success: '成功',
        failed: '失败',
        successRate: '成功率',
        verified: '已验收',
        needsReview: '待人工',
        verifiedRate: '验收率',
        verdictPassed: '通过',
        verdictReview: '待验',
        verdictFailed: '未过',
        notify: '通知',
        notifyTitle: 'QQ 通知',
        notifyHint: '只在任务完成、失败或中断时通过 QQ 提醒你；中间步骤、看门狗和自动继续不重复发。SMTP 用 QQ 邮箱授权码；桌面模式需要 QQ 已登录。',
        notifyEnabled: '启用通知',
        notifyOn: '开',
        notifyOff: '关',
        notifyRemoteControl: '允许 QQ 远程命令',
        notifyRemoteHint: '只读取「联系人」当前聊天窗口；支持 /tasks、/use N、/status、/stop、/continue、/retry（也可用 /任务、/切换 N、/状态、/停止、/继续、/重试）。',
        notifySuccessMode: '通知范围',
        notifySuccessAll: '完成和中断都发',
        notifySuccessFailures: '只发中断/失败',
        notifyQuietStart: '免打扰开始',
        notifyQuietEnd: '免打扰结束',
        notifyInterval: '最小发送间隔（秒）',
        budgetTitle: '运行预算',
        budgetHint: '单任务超过任一上限会自动写 checkpoint 并停止，避免无人值守时跑飞。',
        budgetPreset: '预算档位',
        budgetEconomy: '经济（80k token）',
        budgetStandard: '标准（200k token）',
        budgetDeep: '深度（400k token）',
        budgetCustom: '自定义',
        budgetUsage: '本线程累计 {used} token · 单任务上限 {max}',
        budgetRunUsage: '当前任务 {used} / {max} token',
        budgetDailyUsage: '今日累计 {used} / {max} token',
        budgetRunIdle: '当前没有运行中的任务',
        budgetMinutes: '最长分钟',
        budgetTools: '最多工具调用',
        budgetTokens: '单任务 token 上限',
        budgetDailyTokens: '每日 token 上限',
        budgetDailyHint: '每日累计超过上限会硬停止；默认 2,000,000。',
        notifyMethod: '发送方式',
        notifySmtp: 'QQ 邮箱 SMTP',
        notifyDesktop: 'QQ 桌面版',
        notifyEmail: 'QQ 邮箱',
        notifyAuth: 'SMTP 授权码',
        notifyTo: '收件 QQ 邮箱',
        notifyContact: 'QQ 联系人 / 群',
        notifySave: '保存',
        notifyTest: '发送测试',
        notifySaved: '通知设置已保存',
        settingsSaved: '设置已保存',
        settingsSaveFailed: '保存失败',
        budgetSaveFailed: '通知已保存，但预算保存失败',
        settingsLoadFailed: '设置读取失败',
        settingsRetry: '重新读取',
        notifyTested: '测试消息已发送',
        notifyFailed: '通知失败',
        notifyStatus: '通知状态',
        notifyNoSend: '还没有发送过',
        lastSent: '上次发送',
        safetyTitle: '安全 / 撤销',
        safetyEmpty: '还没有破坏性操作快照。',
        snapshotFiles: '个路径',
        undoSnapshot: '撤销',
        restored: '已恢复',
        undoing: '撤销中',
        undoDone: '已撤销快照',
        undoFailed: '撤销失败',
        steps: '步',
        noRuns: '还没有任务记录。',
        noRunsHint: '任务开始运行后，这里会显示最近结果和验收状态。',
        checkpointTitle: '上次任务中断，可从断点继续',
        checkpointHint: '会带上目标、最后动作和错误，不再从头重做。',
        resume: '从断点继续',
        resuming: '恢复中',
        resumed: '已从断点继续',
        skills: '技能',
        skillTitle: '技能库',
        skillHint: '需要复用时，在任务卡里手动存为技能；不会再把一次性提示词自动塞进技能库。',
        skillEmpty: '还没有技能。完成任务后在任务卡里点“存为技能”即可。',
        skillAuto: '自动',
        skillUses: '用过',
        skillSuccessRate: '成功率',
        params: '参数',
        skillRun: '运行',
        skillDelete: '删除',
        skillSaveCurrent: '保存当前任务为技能',
        skillSaved: '已保存为技能',
        skillSaveFailed: '保存技能失败',
        skillRunning: '已按技能开始新任务',
        skillRunFailed: '运行技能失败',
        skillDeleted: '技能已删除',
        bots: 'Bot',
        newBot: '新建 Bot',
        editBot: 'Bot 设置',
        manageBots: '管理 Bot',
        botName: '名字',
        botEmoji: '头像',
        botTagline: '一句话定位',
        botPersona: '额外设定',
        botPersonaHint: '只对这个 Bot 生效：角色、语气、专长和边界。',
        botPersonaPlaceholder: '例如：你擅长网页检索，先找证据再下结论。',
        botPreset: 'Agent Preset',
        botPresetAuto: '跟随默认',
        botModel: '模型',
        botModelAuto: '跟随默认',
        botWorkspace: '工作目录',
        botWorkspaceHint: '留空使用全局工作目录；必须是绝对路径。',
        botPrivilege: '权限模式',
        botPrivilegeStandard: '标准（文件沙箱）',
        botPrivilegeAdmin: '完全权限 + 管理员',
        adminAckLabel: '我理解管理员操作会直接执行，并允许该 Bot 使用管理员权限',
        adminConfirmRequired: '勾选管理员权限确认后才能保存',
        botPrivilegeHint: '完全权限会关闭 DSH 文件沙箱，并允许 bot 用 admin_exec.py 提权执行管理员命令。只对你信任的 Bot 开启。',
        botAutonomy: '任务模式',
        botAutonomyInteractive: '交互（必要时可拍板）',
        botAutonomyUnattended: '无人值守（不打断，按模型判断）',
        botAutonomyHint: '无人值守模式会禁用 bot_ask，不允许用问句结束；信息不足时按最合理假设继续，最多自动接管 8 次。适合你不在电脑前时使用。',
        botMemoryHint: '每个 Bot 有独立的长期记忆。',
        botDelete: '删除 Bot',
        botDeleteConfirm: '删除这个 Bot 及其任务和例程？DSH 历史会话仍会保留。',
        botDefault: '默认',
        botSave: '保存',
        botSaving: '保存中',
        botCreated: 'Bot 已创建',
        botUpdated: 'Bot 已更新',
        privilegeLiveFailed: '权限已保存，但当前会话切换失败',
        botDeleted: 'Bot 已删除',
        botNamePlaceholder: '例如：侦察员',
        botNameRequired: '请填写 Bot 名字',
        botTaglinePlaceholder: '例如：网页与资料检索',
        botWorkspacePlaceholder: 'D:\\projects',
        catalogFailed: '目录读取失败，可手动填写模型',
        routines: '例程',
        routineTitle: '例程',
        routineHint: '把重复的事交给时间。DSH 开着时，例程会自动运行。',
        routineEmpty: '还没有例程。',
        routineEmptyHint: '选一个模板开始，时间和内容之后都能改。',
        routinePresetDailyTitle: '每日工作摘要',
        routinePresetDailyPrompt: '每天汇总今天完成的任务、失败的任务和明天要注意的事，控制在 5 条以内。',
        routinePresetWeeklyTitle: '每周文件盘点',
        routinePresetWeeklyPrompt: '盘点本周工作区新增和修改的文件，列出重要变化和需要清理的临时文件。',
        routinePresetHourlyTitle: '每小时任务巡检',
        routinePresetHourlyPrompt: '检查当前运行中和最近失败的任务；没有异常就只回复一句“正常”。',
        routineNew: '新建例程',
        routineEdit: '编辑例程',
        routineName: '名称',
        routinePrompt: '每次执行什么',
        routinePromptPlaceholder: '例如：扫描工作区变化，给我一句话摘要。',
        routineSchedule: '运行计划',
        routineDaily: '每天',
        routineWeekly: '每周',
        routineEvery: '每隔',
        routineCron: 'Cron',
        routineCronUnsupported: '暂不支持',
        routineTime: '时间',
        routineWeekdays: '星期',
        routineInterval: '间隔',
        routineMinutes: '分钟',
        routineHours: '小时',
        routineExpression: 'Cron 表达式',
        routineEnabled: '运行中',
        routinePaused: '已暂停',
        routineRun: '立即运行',
        routineDelete: '删除例程',
        routineDeleteConfirm: '删除这个例程？已经跑过的任务会保留。',
        routineCreate: '创建',
        routineSave: '保存',
        routineSaveRun: '保存并运行',
        routineSaved: '例程已保存',
        routineDeleted: '例程已删除',
        routineRunning: '已开始',
        routineNext: '下次',
        routineNoSchedule: '未排期',
        routineError: '例程操作失败',
        routineNameRequired: '请填写名称',
        routinePromptRequired: '请填写执行内容',
        routineEveryHint: '至少 1 分钟',
        dailyAt: '每天 {time}',
        weeklyAt: '每周 {days} {time}',
        everyMinutes: '每 {n} 分钟',
        everyHours: '每 {n} 小时',
        cronAt: 'Cron {expression}',
        lastRun: '上次 {when}',
        neverRun: '还没跑过',
        weekday1: '一',
        weekday2: '二',
        weekday3: '三',
        weekday4: '四',
        weekday5: '五',
        weekday6: '六',
        weekday7: '日',
        botCount: '{n} 个 Bot',
        taskRoutine: '例行',
        memoryTitle: '长期记忆',
        memoryHint: 'DSH 会把这页内容带进每次任务。写下你的偏好、项目背景和常用流程。',
        saveMemory: '保存记忆',
        memorySaved: '记忆已保存',
        memoryEmpty: '还没有记忆。',
        stats: '本次任务',
        turns: '轮次',
        tools: '工具',
        tokens: 'Tokens',
        elapsed: '耗时',
        model: '模型',
        loading: '正在连接本机…',
        backendDown: '后端未就绪',
        backendHint: '请确认插件已启用，然后刷新页面。',
        reload: '重试',
        offlineBanner: '与 DSH Bot 的连接断开了。',
        stopHint: '停止当前任务',
        taskRunning: '执行中',
        taskIdle: '待命',
        openComputer: '电脑',
        closeComputer: '收起',
        memorySaveFailed: '保存失败',
        memoryLoadFailed: '记忆读取失败',
        memoryRetry: '重新读取',
        sendFailed: '发送失败',
        uploadLimit: '每条消息最多 8 个附件',
        newTaskFailed: '新建任务失败',
        resetFailed: '重建失败',
        notifTitle: 'DSH 回来了',
        notifBody: '任务已完成，回来看看。',
        connectFailed: '无法获取屏幕',
        scrollBottom: '回到最新',
        contextWindow: '上下文',
        memoryPath: '记忆文件',
        copiedPath: '路径已复制',
        sessionLabel: 'SESSION',
        localLabel: 'LOCAL',
        refresh: '刷新',
        lastUpdated: '更新于',
        voiceOn: '语音开',
        voiceOff: '语音关',
        runLog: '动作日志',
        currentTool: '当前工具',
        diskFree: '可用',
        appCount: '{n} 个窗口',
        botStatus: '本机代理',
        taskMenu: '任务菜单',
        confirm: '确认',
        cancel: '取消',
        discardChanges: '有未保存的修改，确定关闭？',
        close: '关闭',
        open: '打开',
        collapse: '收起',
        expand: '展开',
        noPreview: '暂无预览',
        clickRefresh: '点击刷新',
        noScreen: '未连接',
        voice: '语音',
        fullAccess: '本机权限',
        adminMode: '管理员权限',
        adminModeHint: '该 Bot 有管理员权限，系统级操作会直接执行；可在 Bot 编辑里改回标准权限。',
        system: '系统',
        host: '主机',
        user: '用户',
        modelAuto: '自动',
        threadEmpty: '这个任务还没有消息。',
        steerHint: '发送将即时插入当前步骤',
        queueHint: '发送将排到下一轮',
        waitingFirst: '等待你的第一句话',
        botOnline: '在线',
        modelLabel: '模型',
        apiError: '请求失败',
        sessionReset: '会话已重建',
        menu: '菜单',
        sendHint: 'Ctrl / Cmd + Enter 也可发送',
        template: '模板',
        templateTitle: '任务模板',
        templateHomework: '网页作业',
        templateHomeworkPrompt: '打开作业页面 <粘贴作业 URL>。先核对页面和题目，逐题给出解题思路和建议答案。在授权范围内填写练习并检查结果。提交前让我确认，遇到考试和监考页面停止。',
        templateRead: '网页速读',
        templateReadPrompt: '阅读 <URL> 的正文，优先读取页面文字或窗口控件。输出 5 条要点、关键数据和原文出处。不要截图。',
        templateCleanup: '磁盘清理',
        templateCleanupPrompt: '只盘点 C 盘和 E 盘的空间、缓存、旧备份、回收站和重复文件，输出可清理清单与预计释放空间；不要删除任何文件，等我确认。',
        templateReview: '今日复盘',
        templateReviewPrompt: '汇总最近 24 小时团队各 Bot 的运行记录：完成了什么、失败/中断了什么、下一步建议。不要重新执行任务。',
        templateResearch: '深度调研',
        templateResearchPrompt: '对 <主题> 做一次深度调研：先列 3 个关键问题，用 web_search 找至少 4 个独立来源，交叉验证并标注冲突；把带链接、日期和结论的报告写到 report/research-<日期>.md，最后给出 5 条可执行建议。不要编造来源。',
        templateWorkbench: '隔离工作台',
        templateWorkbenchPrompt: '用 python scripts/sandbox.py status 检查本机隔离方式；用 create --name <任务名> [--copy <路径>] 建一个工作台，open --name <任务名> 打开。之后的实验只在工作台里做，结束报告 workspace/profile 路径和改动，不要动日常浏览器资料。',
        templateOcr: '看图 / OCR',
        templateOcrPrompt: '从 <应用> 的 <窗口> 提取文字。先读控件，仍有缺失时只读取这个窗口的图像，保留标题、数字和原有顺序，标记看不清的部分。只读，不修改。',
        templateCheckup: '电脑体检',
        templateCheckupPrompt: '只读检查本机的剩余磁盘空间、内存、CPU 和启动项。汇总指标并给出建议，不截图、不改设置、不删除文件。',
        templatePpt: '做 PPT',
        templatePptPrompt: '为 <主题> 做一份真正可用的 PPT：先确认受众、页数、风格（midnight/warm/mono/aurora/ember），然后用 python scripts/studio.py ppt --out <路径.pptx> --spec <spec.json> 生成；spec 至少包含 title、subtitle、theme、slides（bullets/stats/quote/section）。生成后只检查页数和文件存在，不要检查 XML/字体/形状几何，不要寻找 LibreOffice；通过就立即汇报路径和每页要点。',
        templateDoc: '写文档',
        templateDocPrompt: '把 <主题/素材> 写成 docx：先整理 Markdown（标题、段落、表格、列表），再用 python scripts/studio.py doc --out <路径.docx> --markdown <文件.md> 生成；检查标题、表格和段落，给我文件路径和 3 条修改建议。',
        templateSheet: '做表格',
        templateSheetPrompt: '把 <数据/CSV> 做成带样式的 xlsx：先整理 CSV 或 JSON，再用 python scripts/studio.py sheet --out <路径.xlsx> --csv <文件.csv> --title <标题> 生成；检查行数、表头、数字格式和图表，给我文件路径与数据摘要。',
        templateGame: '做小游戏',
        templateGamePrompt: '做一个可直接玩的单文件 HTML 小游戏：用 python scripts/studio.py game --out <路径.html> --kind snake|memory|runner --title <标题> 生成；然后打开检查，给我玩法、操作键和文件路径。需要更多关卡/美术/音效时在生成物上继续迭代。',
        templateMusic: '做音乐',
        templateMusicPrompt: '生成一段 <风格：lofi/upbeat/ambient> 的本地音乐：用 python scripts/studio.py music --out <路径.wav> --style <风格> --seconds <秒数> 生成 wav + mid；给出时长、BPM、文件路径。说明这是本地合成，不是云端模型；需要重新编曲就改参数重生成。',
        templateVocational: '智慧职教 / 刷课',
        templateVocationalPrompt: '打开智慧职教课程页 <粘贴 URL>，区分已完成和待学习内容。按顺序查看课程资料和视频，记录进度，练习题给出解析。页面没有变化时先核对状态，遇到登录、考试、监考或交卷时停止。',
        attachment: '附件',
        attachmentCopy: '复制路径',
        attachmentCopied: '已复制',
        attachmentPreview: '预览图片',
        attachmentPrev: '上一张',
        attachmentNext: '下一张',
        attachmentDownload: '下载',
        zoomIn: '放大',
        zoomOut: '缩小',
        zoomReset: '重置缩放',
        attachmentImages: '图片',
        attachmentPdfs: 'PDF',
        attachmentSheets: '表格',
        attachmentCodeFiles: '代码',
        attachmentFiles: '文件',
        imageRefreshed: '画面已刷新',
        context: '上下文',
        thinkingDone: '思考完成',
        questionKicker: '需要你拍板',
        questionTitle: 'DSH 在等你回答',
        questionSubmit: '提交回答',
        questionSkip: '跳过',
        questionOther: '其他 / 自定义',
        questionMulti: '可多选',
        questionHint: '回答后它会继续。',
        questionSubmitting: '提交中',
        approvalKicker: '需要授权',
        approvalTitle: 'AI 正在等你授权',
        approvalAllow: '允许一次',
        approvalDeny: '拒绝',
        approvalReason: '原因',
        approvalHint: 'AI 已暂停，不会继续执行；这次决定只影响当前调用。',
        approvalNativeKicker: 'DSH 原生授权',
        approvalNativeTitle: 'DSH 正在等你授权',
        approvalNativeHint: '授权弹窗在 DSH 主界面左侧会话里，Bot 不能代点。请回到 DSH 处理，或先停止任务。',
        approvalNativeOpen: '回到 DSH 处理',
        approvalNativeManual: '请点左上角「新会话」返回 DSH 处理授权，不要刷新页面。',
        stoppedByUser: '你停止了这一轮',
        retryHint: '让 DSH 继续',
        offlineHint: '后台没有响应，正在重试…',
        memoryPlaceholder: '例如：\n- 我在 Windows 上工作，常用 PowerShell\n- 项目都在 D:\\projects\n- 回答默认用中文，少客套',
        memoryHistory: '版本历史',
        memoryHistoryHint: '每次保存都会提交一次 Git 版本，可查看差异并回滚。',
        memoryHistoryEmpty: '还没有提交记录。保存一次就会生成。',
        memoryDiff: '差异',
        memoryRestore: '恢复这一版',
        memoryRestored: '已恢复到所选版本',
        memoryNoGit: '本机没有 Git，记忆仍可保存，但不会有历史。',
        memoryDirty: '有未提交修改',
        tool_bash: '运行命令',
        tool_read: '读取文件',
        tool_write: '写入文件',
        tool_edit: '修改文件',
        tool_glob: '扫描文件',
        tool_grep: '搜索内容',
        tool_web_search: '联网搜索',
        tool_web_fetch: '抓取网页',
        tool_subagent: '派出子代理',
        tool_workflow: '编排工作流',
        tool_present: '交付文件',
        tool_todo_write: '更新计划',
        tool_create_goal: '设定目标',
        tool_update_goal: '推进目标',
        tool_ask_user_question: '询问你',
        tool_bot_ask: '等你决定',
        tool_skill: '加载技能',
        tool_read_image: '查看图片',
        tool_job_output: '读取后台任务',
        tool_job_list: '查看后台任务',
        tool_send_message: '联系子代理',
        tool_terminal_open: '打开终端',
        tool_terminal_read: '读取终端',
        tool_run_code: '执行代码',
        tool_exit_plan_mode: '退出计划模式',
        tool_cordis_inspect_query: '检查运行时',
        tool_schedule_create: '创建定时任务',
        tool_default: '执行工具',
        group: '群聊',
        groups: '群聊',
        newGroup: '新建群聊',
        editGroup: '群聊设置',
        groupName: '群名称',
        groupNamePlaceholder: '例如：增长复盘、网站上线',
        groupMembers: '成员（至少 2 位）',
        groupCreate: '建群',
        groupSave: '保存',
        groupSaving: '保存中',
        groupDelete: '删除群聊',
        groupDeleteConfirm: '删除这个群聊？成员各自的会话历史会一起移除。',
        groupMinMembers: '至少选 2 位成员',
        groupHint: '不 @ 时按下面的消息路由；@ 名字只发给他。',
        groupRouting: '消息路由',
        groupRoutingAll: '全员：不 @ 时所有成员都回复',
        groupRoutingLeader: '群主：不 @ 时先由群主处理，可派活',
        groupRoutingHint: '群主模式更安静；需要全员讨论时使用 @all。',
        groupMembersCount: '{n} 位成员',
        groupMentionAll: '全员',
        groupEmpty: '群里还没有消息',
        groupWelcome: '发一句话，@ 谁谁答。',
        groupCreated: '群聊已创建',
        groupUpdated: '群聊已更新',
        groupDeleted: '群聊已删除',
        speaker: '成员',
        atMember: '@ 成员',
        tool_bot_dispatch: '派活给成员',
        role: '团队角色',
        roleMember: '队员',
        roleLead: '老大（可给队员派活）',
        roleHint: '老大只跟你对话，把任务派给队员；队员在各自会话里执行，结果自动回到老大。',
        botEffort: '思考强度',
        botEffortAuto: '跟随默认',
        botEffortHint: '跟随默认会使用 DSH 当前选择。指定模型对新会话生效。思考强度默认老大 max，队员 high。',
        teamTemplate: '添加专家',
        teamTemplateConfirm: '建立/刷新团队模板？会创建或补全「老大 / 磁盘清理 / 大学事务」三个 Bot，不会覆盖你改过的设定。',
        teamTemplateDone: '团队已就绪：直接和老大对话就行',
        teamTemplateFailed: '建立团队失败',
        assignmentTo: '已派给',
        assignmentRunning: '进行中',
        assignmentDone: '已完成',
        assignmentFailed: '失败',
        assignmentAborted: '已中断',
        assignmentSummary: '结果',
        assignmentStats: '{steps} 步 · {duration} · {tokens}',
        assignmentRetried: '已重新派活，回执会回到这里',
        assignmentRetryCount: '第 {n} 次重试',
        hireMember: '新成员',
      },
      en: {
        panel: 'DSH Bot',
        tagline: 'LOCAL AGENT · FULL ACCESS',
        moreActions: 'More task actions',
        online: 'Connected',
        connecting: 'CONNECTING',
        offline: 'Offline',
        newTask: 'New task',
        tasks: 'Tasks',
        overview: 'Task overview',
        overviewFind: 'Search tasks, groups or bots',
        overviewAll: 'All',
        overviewAction: 'Needs attention',
        overviewRunning: 'Running',
        overviewArchived: 'Archived',
        overviewDrafts: 'Drafts',
        overviewReset: 'Clear filters',
        overviewNone: 'No matching tasks',
        overviewError: 'Unable to refresh tasks',
        overviewDaily: 'Today',
        overviewResetTime: 'Resets at local midnight',
        overviewApproval: 'Approval',
        overviewQuestion: 'Question',
        overviewResume: 'Resumable',
        overviewFailed: 'Failed',
        overviewAborted: 'Interrupted',
        overviewSuccess: 'Completed',
        overviewReview: 'Review',
        overviewIdle: 'Idle',
        overviewDraft: 'Draft',
        overviewCurrent: 'Current',
        overviewOpen: 'Open task overview',
        searchIncomplete: 'Message history unavailable for {n} chats',
        exportTruncated: 'Long conversation exported with truncation',
        noTasks: 'No tasks yet',
        welcomeTitle: 'What’s on your mind?',
        welcomeSub: 'Choose a starting point or describe a task below.',
        welcomeTeamCta: 'Add a specialist',
        welcomeTeamHint: 'Share tasks between bots',
        starterDesktop: 'Control an app',
        starterSystem: 'Check this computer',
        starterFiles: 'Organize downloads',
        starterProject: 'Review a project',
        starterBackup: 'Back up documents',
        previewDraft: 'Add to draft',
        guideOpen: 'Guide',
        guideKicker: 'GETTING STARTED',
        guideTitle: 'Meet DSH Bot in 4 steps',
        guideStep1Title: 'Just describe the job',
        guideStep1Body: 'No commands to learn. State the goal, scope and what “done” means.',
        guideStep1Bullet1: 'Say what counts as finished, not every step.',
        guideStep1Bullet2: 'When unsure, ask for a plan before changes.',
        guideStartTask: 'Create my first task',
        guideStep2Title: 'Add specialists on demand',
        guideStep2Body: 'You start with the Boss only. Add course, disk or software experts when needed.',
        guideStep2Bullet1: 'Each specialist has its own memory, skills and workspace.',
        guideStep2Bullet2: 'Or let the Boss decide whether hiring is worthwhile.',
        guideAddSpecialist: 'Add a specialist',
        guideStep3Title: 'Everyday entries',
        guideStep3Body: 'These save repeated setup work.',
        guideStep3Bullet1: 'Templates: daily report, review, vocational course runner.',
        guideStep3Bullet2: 'Memory: long-term preferences, routines and project context.',
        guideStep3Bullet3: 'Voice sits by the composer; themes sit under the top-right menu.',
        guideStep4Title: 'How it drives the computer',
        guideStep4Body: 'Open Desktop under the composer to check the model, permissions and recent actions.',
        guideStep4Bullet1: 'Read the target controls first. For a canvas, use only that window image.',
        guideStep4Bullet2: 'Decide app access in the DSH session. Recheck the same window after each change.',
        guideStep4Bullet3: 'Exam and proctored pages are never auto-answered.',
        guideSkip: 'Later',
        guidePrev: 'Back',
        guideNext: 'Next',
        guideDone: 'Start using it',
        suggestion1: 'List the busiest apps on this computer and explain what they are doing.',
        suggestion2: 'Group my downloads by file type. Show a plan and wait for confirmation before moving files.',
        suggestion3: 'Review dependencies and tests in this project and prioritize the issues to fix.',
        suggestion4: 'Write a daily document backup script. Explain where backups go and how to restore them.',
        inputPlaceholder: 'Describe a task or drop files and images…',
        inputBusy: 'It is working. Type to steer it mid-step.',
        attach: 'Attach files',
        pasteHint: 'Paste a screenshot directly',
        dropHint: 'Drop files / screenshots here',
        uploading: 'Uploading',
        uploadFailed: 'Upload failed',
        uploadTooLarge: 'Attachments must be under 20MB',
        removeAttachment: 'Remove attachment',
        dictate: 'Voice input',
        voiceStarted: 'Windows voice typing is on; click the mic again to stop',
        voiceStopped: 'Windows voice typing is off',
        voiceStop: 'Stop voice input',
        voiceUnsupported: 'Speech recognition is unavailable here',
        voiceFailed: 'Speech recognition failed',
        send: 'Send',
        sending: 'Sending',
        stop: 'Stop',
        stopHint: 'Stop the running task immediately',
        stopDone: 'Stopped',
        stopping: 'Stopping…',
        hint: 'Enter to send · Shift + Enter for a new line',
        difficulty: 'Task difficulty',
        difficultySimple: 'Simple',
        difficultyStandard: 'Standard',
        difficultyHard: 'Hard',
        difficultySimpleHint: 'Give the result with minimal detours',
        difficultyStandardHint: 'Execute fully and verify',
        difficultyHardHint: 'Deeper analysis with extra checks',
        localAccess: 'Local computer',
        computer: 'Computer',
        desktop: 'Computer Use',
        desktopApp: 'App access',
        desktopInput: 'System input',
        desktopAskHint: 'Check the app and scope in DSH. A denied or stopped operation will not be replayed automatically.',
        desktopInputHint: 'System input can affect other windows. Decide separately in DSH.',
        desktopMode: 'CUA mode for this task',
        desktop_auto: 'Auto',
        desktop_inspect: 'Inspect',
        desktop_off: 'Off',
        desktopHint_auto: 'Use DSH app permissions. Read the target window again after each action.',
        desktopHint_inspect: 'CUA input is blocked. Selecting an app may launch it.',
        desktopHint_off: 'Native CUA is blocked here. File and shell permissions stay unchanged.',
        desktopBusy: 'Stop or finish the task before switching modes.',
        desktopBlocked: 'System input blocked',
        desktopAsk: 'System input managed by DSH',
        desktopSkill: 'Host skill available',
        desktopSkillMissing: 'Host skill not detected',
        desktopModelHint: 'Check that your provider supports images and Computer Use.',
        desktop_ptc: 'PTC',
        desktop_direct: 'Native tool',
        desktop_program: 'CUA program',
        desktop_disabled: 'Disabled',
        desktop_unavailable: 'Unavailable',
        desktop_legacy: 'Legacy host',
        desktopEnable: 'Enable Computer Use under DSH built-in plugins, then start a new task.',
        desktopCheck: 'Check the OS, DSH native helper and current agent preset.',
        desktopHistory: 'Desktop activity',
        desktopPrevious: 'Previous desktop activity',
        desktopPrefix: 'UI check: ',
        desktopExisting: 'The text was already visible. Check the result.',
        desktopError: 'An action failed. Check the window.',
        desktopClosed: 'The original window closed. Check the result.',
        desktopBlockedAction: 'An action was blocked. Check the result.',
        desktopLive: 'Checked {checked}/{total}',
        desktopSystem: 'System input {n}',
        desktopEmpty: 'No actions yet. Opening this panel does not capture the screen.',
        desktopCount: 'Reads',
        desktopActions: 'Actions',
        desktopRechecked: 'Rechecked',
        desktopImages: 'Window captures {n}',
        desktopFailures: 'Failed {n}',
        desktopDenials: 'Blocked {n}',
        desktopMatched: 'Expected text found',
        desktopMissing: 'Expected text missing',
        desktopPending: '{n} actions awaiting a new observation',
        desktopNotRead: 'Awaiting the target window',
        desktopNoChange: 'No visible change. Check the result.',
        desktopReadback: 'Window rechecked. Review the result.',
        desktopAssert: 'Add a UI check',
        desktopAssertHint: 'Enter expected text in the draft. Bot checks the target accessibility tree.',
        desktopPrivacy: 'This panel keeps action types and status. The model may receive window text and images. Hide sensitive content first.',
        desktopStatus_running: 'Running',
        desktopStatus_dispatched: 'Dispatched',
        desktopStatus_observed: 'Observed',
        desktopStatus_rechecked: 'Rechecked',
        desktopStatus_unchanged: 'Unchanged',
        desktopStatus_failed: 'Failed',
        desktopStatus_blocked: 'Blocked',
        desktopStatus_done: 'Done',
        desktopStatus_unknown: 'Unknown',
        templateDesktop: 'Use an app window',
        templateDesktopPrompt: 'Use native DSH Computer Use in <app> and <window> to <task>. Check the target and read back the result. Do not send anything externally.\nUI check: ',
        activity: 'Activity',
        memory: 'Memory',
        localComputer: 'Tools',
        live: 'Live',
        screenUnavailable: 'No screen source',
        screenHint: 'Choose a screen or window to preview here.',
        shareFailed: 'Could not start the preview. Check screen sharing support and permissions.',
        sharingScreen: 'Sharing',
        connectScreen: 'Share screen',
        disconnectScreen: 'Stop sharing',
        screenLocalOnly: 'This preview stays on this machine',
        cpu: 'CPU',
        memoryLabel: 'Memory',
        disk: 'Disk',
        apps: 'Open windows',
        noApps: 'No visible windows',
        workspace: 'Workspace',
        copied: 'Copied',
        copy: 'Copy',
        speak: 'Read aloud',
        stopSpeak: 'Stop reading',
        reasoning: 'Thinking',
        reasoningHide: 'Hide thinking',
        stalledHint: 'No progress for 90 seconds; it may be stuck waiting for approval.',
        stalledWait: 'Keep waiting',
        waitingForInput: 'Waiting for your decision',
        waitingForInputHint: 'The AI is paused and will not continue',
        working: 'Working the computer',
        workingOn: 'Working',
        thinking: 'Thinking about the next step',
        queued: 'Steered',
        stopped: 'Stopped',
        error: 'Error',
        retry: 'Retry',
        reset: 'Rebuild session',
        resetConfirm: 'Rebuilding loses the current context but keeps task history. Continue?',
        delete: 'Delete task',
        deleteConfirm: 'Delete this task? The session log stays in DSH history.',
        untitled: 'New task',
        justNow: 'just now',
        minutesAgo: '{n}m ago',
        hoursAgo: '{n}h ago',
        daysAgo: '{n}d ago',
        ranSteps: 'Ran {n} steps',
        noActivity: 'No activity yet',
        noActivityHint: 'Tool calls, command output and evidence appear here in order.',
        team: 'Team',
        teamTitle: 'Team',
        teamRosterTitle: 'Team roster',
        teamRosterHint: 'The lead delegates and reviews; members work in their own sessions.',
        teamAssignmentsTitle: 'Recent delegations',
        teamNoAssignments: 'No delegations yet',
        teamFilterAll: 'All',
        teamFilterRunning: 'Running',
        teamFilterSuccess: 'Done',
        teamFilterFailed: 'Failed',
        teamLoadMore: 'Load more',
        teamLead: 'Lead',
        teamMember: 'Member',
        teamNoRoster: 'No teammates yet',
        meetingTitle: 'Daily stand-up',
        meetingHint: 'On the first DSH open of the day, everyone reports in the ☀️ stand-up group and the lead writes the minutes.',
        meetingEnabled: 'Automatic stand-up',
        meetingWeekdaysOnly: 'Schedule',
        meetingEveryDay: 'Every day',
        meetingWorkdays: 'Weekdays only',
        meetingOnlyWhenWork: 'Trigger',
        meetingAlways: 'Every day',
        meetingWhenWork: 'Only when there was work',
        meetingRunNow: 'Run now',
        meetingLastMinutes: 'Last minutes',
        meetingNoMinutes: 'No stand-up minutes yet.',
        openMeetingGroup: 'Open stand-up group',
        meetingHistory: 'Earlier minutes',
        meetingChars: '{n} chars',
        meetingExport: 'Export minutes',
        meetingExported: 'Minutes exported',
        meetingSearch: 'Search date or content',
        meetingNoMatch: 'No matching minutes',
        meetingSaved: 'Stand-up settings saved',
        meetingRunStarted: 'Stand-up started — check the group shortly',
        meetingFailed: 'Stand-up action failed',
        loadEarlier: 'Load earlier',
        noMoreHistory: 'No earlier messages',
        replyYou: 'You',
        replay: 'Replay',
        replayTitle: 'Conversation replay',
        replayEmpty: 'No messages to replay yet.',
        replayBot: 'Bot',
        replayPlay: 'Play',
        replayPause: 'Pause',
        replayStep: 'Replay position',
        problemTitle: 'That attempt did not finish',
        problemUnknown: 'The run stopped without a clear reason.',
        problemTried: 'Tried',
        problemRetry: 'Retry once',
        problemRephrase: 'Try another way',
        problemCopy: 'Copy diagnostics',
        problemCopyDone: 'Diagnostics copied',
        copyFailed: 'Copy failed',
        problemDetails: 'Technical details',
        problemPrompt: 'The previous task did not finish. First explain in plain language where it got stuck and why, then try a simpler approach; do not repeat the failed command.',
        modelMissing: 'No model connected',
        technicalDetails: 'Technical details (optional)',
        intentWebRead: 'Reading web content',
        intentWebOpen: 'Opening a web page',
        intentWebClick: 'Clicking a web control',
        intentWebType: 'Filling a web form',
        intentDisk: 'Checking disk space',
        intentProcess: 'Checking running programs',
        intentFile: 'Browsing files',
        intentWait: 'Waiting for the task',
        intentCommand: 'Running a local operation',
        intentImage: 'Looking at the screen',
        intentDelegate: 'Delegating to',
        intentHire: 'Hiring a specialist',
        intentSearch: 'Searching',
        updateAvailable: 'New version v{version} available',
        updateHint: 'Download the new build and restart DSH to apply it.',
        updateDownload: 'Download update',
        updateLater: 'Remind me later',
        theme: 'Theme',
        themeDark: 'Orbit',
        themeWarm: 'Apricot',
        themeInk: 'Sumi',
        themeAurora: 'Fjord',
        themeEmber: 'Canyon',
        themeDarkHint: 'Midnight and moonlight',
        themeWarmHint: 'Linen and tangerine',
        themeInkHint: 'Rice paper and pine ink',
        themeMistHint: 'Deep teal and mint',
        themeClayHint: 'Volcanic rock and coral',
        modelMissingHint: 'Connect an API and choose a default model in DSH settings before sending a task.',
        modelRetry: 'Retry',
        modelConnected: 'Model connected',
        quoteJump: 'Jump to the original message',
        quote: 'Quote',
        pinMessage: 'Pin',
        unpinMessage: 'Unpin',
        pinnedMessage: 'Pinned message',
        pinSaved: 'Pinned',
        unpinSaved: 'Unpinned',
        pinnedList: 'Pinned list',
        pinnedClearAll: 'Clear all pins',
        searchTitle: 'Search messages',
        searchPlaceholder: 'Search chats, memory, or type a command…',
        searchEmpty: 'No matching messages or memories',
        searchFailed: 'Search failed',
        previousPage: 'Previous',
        nextPage: 'Next',
        searchRange: '{start}–{end} of {total}',
        searchHint: 'Ctrl K opens the command center; type to search all chats and memory',
        commandTitle: 'Command center',
        historyContext: 'Message context',
        searchScopeThread: 'This chat',
        searchScopeAll: 'All chats',
        exportThread: 'Export conversation',
        exported: 'Conversation exported',
        exportFailed: 'Export failed',
        pinsTitle: 'Pinned & saved',
        pinsEmpty: 'No pinned or saved messages yet',
        pinsRemove: 'Remove from saved',
        rename: 'Rename',
        renameHint: 'Double-click to rename',
        renamed: 'Title updated',
        pin: 'Pin',
        unpin: 'Unpin',
        archive: 'Archive',
        unarchive: 'Unarchive',
        showArchived: 'Show archived ({n})',
        hideArchived: 'Hide archived',
        archived: 'Archived',
        unarchived: 'Unarchived',
        teamHint: 'Subagents spawned by the main bot show up here and work in parallel.',
        teamEmpty: 'No subagents running.',
        qualityTitle: 'Quality',
        runs: 'Runs',
        success: 'Success',
        failed: 'Failed',
        successRate: 'Success rate',
        verified: 'Verified',
        needsReview: 'Review',
        verifiedRate: 'Verified rate',
        verdictPassed: 'Pass',
        verdictReview: 'Review',
        verdictFailed: 'Fail',
        notify: 'Notify',
        notifyTitle: 'QQ notifications',
        notifyHint: 'Only sends when a task completes, fails or is interrupted; intermediate steps, watchdog and auto-continue do not send. SMTP uses a QQ Mail authorization code; desktop mode needs a logged-in QQ.',
        notifyEnabled: 'Enable notifications',
        notifyOn: 'On',
        notifyOff: 'Off',
        notifyRemoteControl: 'Allow QQ remote commands',
        notifyRemoteHint: 'Reads only the contact’s current chat window; supports /tasks, /use N, /status, /stop, /continue, /retry.',
        notifySuccessMode: 'Notify on',
        notifySuccessAll: 'Completion and interruption',
        notifySuccessFailures: 'Interruption/failure only',
        notifyQuietStart: 'Quiet start',
        notifyQuietEnd: 'Quiet end',
        notifyInterval: 'Minimum interval (seconds)',
        budgetTitle: 'Run budget',
        budgetHint: 'A run that exceeds any limit is checkpointed and stopped instead of running away unattended.',
        budgetPreset: 'Budget profile',
        budgetEconomy: 'Economy (80k tokens)',
        budgetStandard: 'Standard (200k tokens)',
        budgetDeep: 'Deep (400k tokens)',
        budgetCustom: 'Custom',
        budgetUsage: 'This thread: {used} tokens · per-run cap {max}',
        budgetRunUsage: 'Current run: {used} / {max} tokens',
        budgetDailyUsage: 'Today: {used} / {max} tokens',
        budgetRunIdle: 'No active run',
        budgetMinutes: 'Max minutes',
        budgetTools: 'Max tool calls',
        budgetTokens: 'Per-run token cap',
        budgetDailyTokens: 'Daily token cap',
        budgetDailyHint: 'The run stops when today’s total exceeds the cap; default 2,000,000.',
        notifyMethod: 'Transport',
        notifySmtp: 'QQ Mail SMTP',
        notifyDesktop: 'QQ desktop',
        notifyEmail: 'QQ email',
        notifyAuth: 'SMTP authorization code',
        notifyTo: 'Recipient QQ email',
        notifyContact: 'QQ contact / group',
        notifySave: 'Save',
        notifyTest: 'Send test',
        notifySaved: 'Notification settings saved',
        settingsSaved: 'Settings saved',
        settingsSaveFailed: 'Save failed',
        budgetSaveFailed: 'Notification saved, but budget save failed',
        settingsLoadFailed: 'Could not load settings',
        settingsRetry: 'Reload',
        notifyTested: 'Test message sent',
        notifyFailed: 'Notification failed',
        notifyStatus: 'Notification status',
        notifyNoSend: 'Nothing sent yet',
        lastSent: 'Last sent',
        safetyTitle: 'Safety / Undo',
        safetyEmpty: 'No destructive-operation snapshots yet.',
        snapshotFiles: 'paths',
        undoSnapshot: 'Undo',
        restored: 'restored',
        undoing: 'Undoing',
        undoDone: 'Snapshot restored',
        undoFailed: 'Undo failed',
        steps: 'steps',
        noRuns: 'No task history yet.',
        noRunsHint: 'Recent results and verification status appear here once a task runs.',
        checkpointTitle: 'Last run was interrupted — resume from checkpoint',
        checkpointHint: 'Carries the goal, last action and error; no restart from scratch.',
        resume: 'Resume from checkpoint',
        resuming: 'Resuming',
        resumed: 'Resumed from checkpoint',
        skills: 'Skills',
        skillTitle: 'Skills',
        skillHint: 'Save a task as a skill when you want to reuse it; one-off prompts are no longer auto-added.',
        skillEmpty: 'No skills yet. Save one from a task card when you want to reuse it.',
        skillAuto: 'auto',
        skillUses: 'used',
        skillSuccessRate: 'success',
        params: 'params',
        skillRun: 'Run',
        skillDelete: 'Delete',
        skillSaveCurrent: 'Save current task as skill',
        skillSaved: 'Saved as skill',
        skillSaveFailed: 'Save skill failed',
        skillRunning: 'Started a new task from the skill',
        skillRunFailed: 'Run skill failed',
        skillDeleted: 'Skill deleted',
        bots: 'Bots',
        newBot: 'New bot',
        editBot: 'Bot settings',
        manageBots: 'Manage bots',
        botName: 'Name',
        botEmoji: 'Avatar',
        botTagline: 'Tagline',
        botPersona: 'Extra instructions',
        botPersonaHint: 'Applies only to this bot: role, tone, strengths, boundaries.',
        botPersonaPlaceholder: 'e.g. You are great at web research. Find evidence before concluding.',
        botPreset: 'Agent preset',
        botPresetAuto: 'Follow default',
        botModel: 'Model',
        botModelAuto: 'Follow default',
        botWorkspace: 'Workspace',
        botWorkspaceHint: 'Leave blank for the shared workspace. Must be an absolute path.',
        botPrivilege: 'Permission mode',
        botPrivilegeStandard: 'Standard (file sandbox)',
        botPrivilegeAdmin: 'Full access + Administrator',
        adminAckLabel: 'I understand administrator operations run directly and allow this bot to use administrator rights',
        adminConfirmRequired: 'Confirm the administrator warning before saving',
        botPrivilegeHint: 'Full access disables the DSH file sandbox and lets the bot run administrator commands through admin_exec.py. Enable only for bots you trust.',
        botAutonomy: 'Task mode',
        botAutonomyInteractive: 'Interactive (ask when needed)',
        botAutonomyUnattended: 'Unattended (no questions, model judgment)',
        botAutonomyHint: 'Unattended disables bot_ask and question endings; the bot proceeds with the most reasonable assumption and auto-continues at most 8 times. Use when you are away.',
        botMemoryHint: 'Each bot has its own long-term memory.',
        botDelete: 'Delete bot',
        botDeleteConfirm: 'Delete this bot with its tasks and routines? DSH history is kept.',
        botDefault: 'Default',
        botSave: 'Save',
        botSaving: 'Saving',
        botCreated: 'Bot created',
        botUpdated: 'Bot updated',
        privilegeLiveFailed: 'Permission saved, but the live session could not switch',
        botDeleted: 'Bot deleted',
        botNamePlaceholder: 'e.g. Scout',
        botNameRequired: 'Enter a bot name',
        botTaglinePlaceholder: 'e.g. Web and document research',
        botWorkspacePlaceholder: 'D:\\projects',
        catalogFailed: 'Could not read the catalog; enter the model manually',
        routines: 'Routines',
        routineTitle: 'Routines',
        routineHint: 'Give recurring work to the clock. Runs while DSH is open.',
        routineEmpty: 'No routines yet.',
        routineEmptyHint: 'Start with a template; time and content can be edited later.',
        routinePresetDailyTitle: 'Daily work summary',
        routinePresetDailyPrompt: 'Summarize today’s completed tasks, failed tasks, and what to watch tomorrow, in at most 5 bullet points.',
        routinePresetWeeklyTitle: 'Weekly file review',
        routinePresetWeeklyPrompt: 'Review files added or changed in the workspace this week; list important changes and temporary files to clean up.',
        routinePresetHourlyTitle: 'Hourly task check',
        routinePresetHourlyPrompt: 'Check running and recently failed tasks; if there are no issues, reply only “OK”.',
        routineNew: 'New routine',
        routineEdit: 'Edit routine',
        routineName: 'Name',
        routinePrompt: 'What to run',
        routinePromptPlaceholder: 'e.g. Scan the workspace and give me a one-line summary.',
        routineSchedule: 'Schedule',
        routineDaily: 'Daily',
        routineWeekly: 'Weekly',
        routineEvery: 'Every',
        routineCron: 'Cron',
        routineCronUnsupported: 'not supported yet',
        routineTime: 'Time',
        routineWeekdays: 'Weekdays',
        routineInterval: 'Interval',
        routineMinutes: 'minutes',
        routineHours: 'hours',
        routineExpression: 'Cron expression',
        routineEnabled: 'Active',
        routinePaused: 'Paused',
        routineRun: 'Run now',
        routineDelete: 'Delete routine',
        routineDeleteConfirm: 'Delete this routine? Finished tasks are kept.',
        routineCreate: 'Create',
        routineSave: 'Save',
        routineSaveRun: 'Save & run',
        routineSaved: 'Routine saved',
        routineDeleted: 'Routine deleted',
        routineRunning: 'Started',
        routineNext: 'Next',
        routineNoSchedule: 'Unscheduled',
        routineError: 'Routine action failed',
        routineNameRequired: 'Enter a name',
        routinePromptRequired: 'Enter what to run',
        routineEveryHint: 'At least one minute',
        dailyAt: 'Daily {time}',
        weeklyAt: 'Weekly {days} {time}',
        everyMinutes: 'Every {n} min',
        everyHours: 'Every {n} h',
        cronAt: 'Cron {expression}',
        lastRun: 'Last run {when}',
        neverRun: 'Never run',
        weekday1: 'Mon',
        weekday2: 'Tue',
        weekday3: 'Wed',
        weekday4: 'Thu',
        weekday5: 'Fri',
        weekday6: 'Sat',
        weekday7: 'Sun',
        botCount: '{n} bots',
        taskRoutine: 'Routine',
        memoryTitle: 'Long-term memory',
        memoryHint: 'DSH carries this page into every task. Write your preferences, project context, and recurring workflows.',
        saveMemory: 'Save memory',
        memorySaved: 'Memory saved',
        memoryEmpty: 'No memory yet.',
        stats: 'This task',
        turns: 'Turns',
        tools: 'Tools',
        tokens: 'Tokens',
        elapsed: 'Elapsed',
        model: 'Model',
        loading: 'Connecting to this machine…',
        backendDown: 'Backend not ready',
        backendHint: 'Make sure the plugin is enabled, then refresh the page.',
        reload: 'Retry',
        offlineBanner: 'Connection to DSH Bot was interrupted.',
        stopHint: 'Stop the current task',
        taskRunning: 'Running',
        taskIdle: 'Ready',
        openComputer: 'Computer',
        closeComputer: 'Hide',
        memorySaveFailed: 'Save failed',
        memoryLoadFailed: 'Could not load memory',
        memoryRetry: 'Reload',
        sendFailed: 'Send failed',
        uploadLimit: 'Up to 8 files per message',
        newTaskFailed: 'Could not create task',
        resetFailed: 'Rebuild failed',
        notifTitle: 'DSH is back',
        notifBody: 'The task is finished.',
        connectFailed: 'Screen capture failed',
        scrollBottom: 'Jump to latest',
        contextWindow: 'Context',
        memoryPath: 'Memory file',
        copiedPath: 'Path copied',
        sessionLabel: 'SESSION',
        localLabel: 'LOCAL',
        refresh: 'Refresh',
        lastUpdated: 'Updated',
        voiceOn: 'Voice on',
        voiceOff: 'Voice off',
        runLog: 'Run log',
        currentTool: 'Current tool',
        diskFree: 'free',
        appCount: '{n} windows',
        botStatus: 'Local agent',
        taskMenu: 'Task menu',
        confirm: 'Confirm',
        cancel: 'Cancel',
        discardChanges: 'Discard unsaved changes?',
        close: 'Close',
        open: 'Open',
        collapse: 'Collapse',
        expand: 'Expand',
        noPreview: 'No preview',
        clickRefresh: 'Click to refresh',
        noScreen: 'Not connected',
        voice: 'Voice',
        fullAccess: 'Local access',
        adminMode: 'Administrator',
        adminModeHint: 'This bot has administrator rights and system-level operations run directly. Switch it back to Standard in the bot editor if needed.',
        system: 'System',
        host: 'Host',
        user: 'User',
        modelAuto: 'Auto',
        threadEmpty: 'No messages in this task yet.',
        steerHint: 'Sends into the current step',
        queueHint: 'Queues for the next turn',
        waitingFirst: 'Waiting for your first sentence',
        botOnline: 'Online',
        modelLabel: 'Model',
        apiError: 'Request failed',
        sessionReset: 'Session rebuilt',
        menu: 'Menu',
        sendHint: 'Ctrl / Cmd + Enter also sends',
        template: 'Templates',
        templateTitle: 'Task templates',
        templateHomework: 'Web homework',
        templateHomeworkPrompt: 'Open the practice page <paste assignment URL>. Explain each problem, suggest answers and check authorized edits. Ask me before submitting. Stop at exams and proctored pages.',
        templateRead: 'Web digest',
        templateReadPrompt: 'Read the text or accessible controls at <URL>. Return five key points, key figures and their sources. Do not capture images.',
        templateCleanup: 'Disk cleanup',
        templateCleanupPrompt: 'Only inventory C: and E: for space, caches, old backups, recycle bin and duplicates. Output a cleanup list and estimated reclaim; delete nothing until I confirm.',
        templateReview: 'Daily review',
        templateReviewPrompt: 'Summarize the team runs from the last 24 hours: what completed, what failed or was interrupted, and next actions. Do not re-run tasks.',
        templateResearch: 'Deep research',
        templateResearchPrompt: 'Research <topic>: list 3 key questions, search at least 4 independent sources with web_search, cross-check and flag conflicts, then write a linked report to report/research-<date>.md with dates, conclusions and 5 actionable recommendations. Never invent sources.',
        templateWorkbench: 'Isolated workbench',
        templateWorkbenchPrompt: 'Run python scripts/sandbox.py status, create a workbench with create --name <task> [--copy <path>], then open --name <task>. Do experiments only inside that workbench and report the workspace/profile paths; do not touch the everyday browser profile.',
        templateOcr: 'Image / OCR',
        templateOcrPrompt: 'Extract text from <app> in <window>. Read its controls first. If needed, capture only this window. Preserve headings, numbers and order. Flag uncertain text and make no changes.',
        templateCheckup: 'PC checkup',
        templateCheckupPrompt: 'Check disk space, memory, CPU and startup entries. Summarize the figures and recommend next steps. Do not capture images, modify settings or delete files.',
        templatePpt: 'Make a deck',
        templatePptPrompt: 'Build a real PPT about <topic>: confirm audience, slide count and theme (midnight/warm/mono/aurora/ember), then run python scripts/studio.py ppt --out <deck.pptx> --spec <spec.json>; spec needs title, subtitle, theme and slides (bullets/stats/quote/section). After generation only verify page count and that the file exists—do not inspect XML/fonts/shape geometry or hunt for LibreOffice. Return the path and per-slide points immediately.',
        templateDoc: 'Write a document',
        templateDocPrompt: 'Turn <topic/material> into a DOCX: prepare Markdown first, then run python scripts/studio.py doc --out <report.docx> --markdown <report.md>. Verify headings, tables and paragraphs; return the path and 3 revision suggestions.',
        templateSheet: 'Make a sheet',
        templateSheetPrompt: 'Turn <data/CSV> into a styled XLSX: prepare CSV/JSON, then run python scripts/studio.py sheet --out <data.xlsx> --csv <data.csv> --title <title>. Verify row count, header, number formats and chart; return the path and a short data summary.',
        templateGame: 'Make a game',
        templateGamePrompt: 'Build a playable single-file HTML game: run python scripts/studio.py game --out <game.html> --kind snake|memory|runner --title <title>, then open and verify it. Return controls and the path. Iterate on the generated file for levels/art/sound.',
        templateMusic: 'Make music',
        templateMusicPrompt: 'Generate local <style: lofi/upbeat/ambient> music: run python scripts/studio.py music --out <theme.wav> --style <style> --seconds <seconds> to produce WAV + MIDI. Return duration, BPM and path. State that it is local synthesis, not a cloud model; regenerate with new parameters for another arrangement.',
        templateVocational: 'Vocational course',
        templateVocationalPrompt: 'Open the course page <URL>. Identify completed and pending lessons. Review materials in order, track progress and explain practice problems. Recheck stalled pages. Stop at sign-in, exams, proctoring or submission.',
        attachment: 'Attachment',
        attachmentCopy: 'Copy path',
        attachmentCopied: 'Copied',
        attachmentPreview: 'Preview image',
        attachmentPrev: 'Previous image',
        attachmentNext: 'Next image',
        attachmentDownload: 'Download',
        zoomIn: 'Zoom in',
        zoomOut: 'Zoom out',
        zoomReset: 'Reset zoom',
        attachmentImages: 'Images',
        attachmentPdfs: 'PDF',
        attachmentSheets: 'Sheets',
        attachmentCodeFiles: 'Code',
        attachmentFiles: 'Files',
        imageRefreshed: 'Preview refreshed',
        context: 'Context',
        thinkingDone: 'Thought',
        questionKicker: 'DECISION NEEDED',
        questionTitle: 'DSH is waiting for you',
        questionSubmit: 'Submit answer',
        questionSkip: 'Skip',
        questionOther: 'Other / custom',
        questionMulti: 'Select all that apply',
        questionHint: 'It will continue after you answer.',
        questionSubmitting: 'Submitting',
        approvalKicker: 'APPROVAL NEEDED',
        approvalTitle: 'The AI is waiting for your approval',
        approvalAllow: 'Allow once',
        approvalDeny: 'Reject',
        approvalReason: 'Reason',
        approvalHint: 'The AI is paused and will not continue; this decision applies to this call only.',
        approvalNativeKicker: 'DSH APPROVAL',
        approvalNativeTitle: 'DSH is waiting for approval',
        approvalNativeHint: 'The approval popup is in the DSH session list on the left; the Bot cannot answer it. Return to DSH to decide, or stop this task.',
        approvalNativeOpen: 'Return to DSH',
        approvalNativeManual: 'Click “New chat” at the top-left to return to DSH and handle the approval; do not refresh the page.',
        stoppedByUser: 'You stopped this turn',
        retryHint: 'Let DSH continue',
        offlineHint: 'Backend is not answering, retrying…',
        memoryPlaceholder: 'For example:\n- I work on Windows and use PowerShell\n- Projects live in D:\\projects\n- Reply in Chinese, skip the fluff',
        memoryHistory: 'Version history',
        memoryHistoryHint: 'Each save is a Git commit. Inspect the diff or roll back here.',
        memoryHistoryEmpty: 'No commits yet. Save once to create the first one.',
        memoryDiff: 'Diff',
        memoryRestore: 'Restore this version',
        memoryRestored: 'Restored to the selected version',
        memoryNoGit: 'Git is not available; memory still saves but without history.',
        memoryDirty: 'Uncommitted changes',
        tool_bash: 'Run command',
        tool_read: 'Read file',
        tool_write: 'Write file',
        tool_edit: 'Edit file',
        tool_glob: 'Scan files',
        tool_grep: 'Search content',
        tool_web_search: 'Search web',
        tool_web_fetch: 'Fetch page',
        tool_subagent: 'Spawn subagent',
        tool_workflow: 'Orchestrate',
        tool_present: 'Deliver files',
        tool_todo_write: 'Update plan',
        tool_create_goal: 'Set goal',
        tool_update_goal: 'Advance goal',
        tool_ask_user_question: 'Ask you',
        tool_bot_ask: 'Decision needed',
        tool_skill: 'Load skill',
        tool_read_image: 'View image',
        tool_job_output: 'Read job',
        tool_job_list: 'List jobs',
        tool_send_message: 'Message subagent',
        tool_terminal_open: 'Open terminal',
        tool_terminal_read: 'Read terminal',
        tool_run_code: 'Run code',
        tool_exit_plan_mode: 'Exit plan mode',
        tool_cordis_inspect_query: 'Inspect runtime',
        tool_schedule_create: 'Schedule task',
        tool_default: 'Run tool',
        group: 'Group',
        groups: 'Groups',
        newGroup: 'New group',
        editGroup: 'Group settings',
        groupName: 'Group name',
        groupNamePlaceholder: 'e.g. Growth review, Site launch',
        groupMembers: 'Members (at least 2)',
        groupCreate: 'Create group',
        groupSave: 'Save',
        groupSaving: 'Saving',
        groupDelete: 'Delete group',
        groupDeleteConfirm: 'Delete this group? Member sessions and their history will be removed.',
        groupMinMembers: 'Pick at least 2 members',
        groupHint: 'When not @-mentioned, use the routing below; @name sends only to that member.',
        groupRouting: 'Message routing',
        groupRoutingAll: 'Everyone: all members reply when not mentioned',
        groupRoutingLeader: 'Leader: leader handles first and can delegate',
        groupRoutingHint: 'Leader mode is quieter; use @all when you want a full discussion.',
        groupMembersCount: '{n} members',
        groupMentionAll: 'everyone',
        groupEmpty: 'No messages in this group yet',
        groupWelcome: 'Say something, @ whoever should answer.',
        groupCreated: 'Group created',
        groupUpdated: 'Group updated',
        groupDeleted: 'Group deleted',
        speaker: 'Member',
        atMember: '@ member',
        tool_bot_dispatch: 'Dispatch to member',
        role: 'Team role',
        roleMember: 'Member',
        roleLead: 'Lead (can delegate)',
        roleHint: 'The lead is the only bot you talk to; it delegates to members and receives their reports.',
        botEffort: 'Reasoning effort',
        botEffortAuto: 'Follow default',
        botEffortHint: 'Follow the DSH default or choose a model for new sessions. Effort defaults to max for leads and high for members.',
        teamTemplate: 'Add specialist',
        teamTemplateConfirm: 'Create or refresh the team template? Adds Boss / Disk cleanup / University bots; existing edits are kept.',
        teamTemplateDone: 'Team is ready — just talk to the Boss',
        teamTemplateFailed: 'Could not set up the team',
        assignmentTo: 'Delegated to',
        assignmentRunning: 'Running',
        assignmentDone: 'Done',
        assignmentFailed: 'Failed',
        assignmentAborted: 'Aborted',
        assignmentSummary: 'Result',
        assignmentStats: '{steps} steps · {duration} · {tokens}',
        assignmentRetried: 'Delegation retried; its receipt will return here',
        assignmentRetryCount: 'Retry {n}',
        hireMember: 'New member',
      },
    }

    const TOOL_KEYS = {
      bash: 'tool_bash',
      pwsh: 'tool_bash',
      read: 'tool_read',
      write: 'tool_write',
      edit: 'tool_edit',
      glob: 'tool_glob',
      grep: 'tool_grep',
      web_search: 'tool_web_search',
      web_fetch: 'tool_web_fetch',
      subagent: 'tool_subagent',
      subagent_fork: 'tool_subagent',
      workflow: 'tool_workflow',
      present: 'tool_present',
      todo_write: 'tool_todo_write',
      create_goal: 'tool_create_goal',
      update_goal: 'tool_update_goal',
      ask_user_question: 'tool_ask_user_question',
      bot_ask: 'tool_bot_ask',
      skill: 'tool_skill',
      read_image: 'tool_read_image',
      job_output: 'tool_job_output',
      job_list: 'tool_job_list',
      send_message: 'tool_send_message',
      terminal_open: 'tool_terminal_open',
      terminal_read: 'tool_terminal_read',
      run_code: 'tool_run_code',
      exit_plan_mode: 'tool_exit_plan_mode',
      cordis_inspect_query: 'tool_cordis_inspect_query',
      schedule_create: 'tool_schedule_create',
    }

    const ICONS = {
      plus: ['M12 5v14', 'M5 12h14'],
      send: ['M12 19V5', 'm5 12 7-7 7 7'],
      stop: ['M7 7h10v10H7z'],
      computer: ['M4 5h16v11H4z', 'M9 20h6', 'M12 16v4'],
      activity: ['M3 12h4l2 6 4-14 2 8h6'],
      play: ['M8 5v14l11-7z'],
      brain: ['M9 4a3 3 0 0 0-3 3v1a3 3 0 0 0-1 5.8V15a3 3 0 0 0 3 3h1V4z', 'M15 4a3 3 0 0 1 3 3v1a3 3 0 0 1 1 5.8V15a3 3 0 0 1-3 3h-1V4z'],
      trash: ['M4 7h16', 'M9 7V4h6v3', 'M7 7l1 13h8l1-13', 'M10 11v5', 'M14 11v5'],
      close: ['M6 6l12 12', 'M18 6 6 18'],
      copy: ['M9 9h10v10H9z', 'M5 15V5h10'],
      speaker: ['M4 10v4h4l5 4V6l-5 4H4z', 'M17 9a4 4 0 0 1 0 6', 'M20 6a8 8 0 0 1 0 12'],
      speakerOff: ['M4 10v4h4l5 4V6l-5 4H4z', 'M17 9l4 4', 'M21 9l-4 4'],
      chevronDown: ['m6 9 6 6 6-6'],
      chevronRight: ['m9 6 6 6-6 6'],
      chevronLeft: ['m15 6-6 6 6 6'],
      arrowUp: ['M12 19V5', 'm5 12 7-7 7 7'],
      quote: ['M9 14 4 9l5-5', 'M4 9h9a7 7 0 0 1 7 7v2'],
      search: ['M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14z', 'm16 16 5 5'],
      pin: ['M9 4h6l-1 5 3 3v2H7v-2l3-3-1-5z', 'M12 14v6'],
      refresh: ['M20 11a8 8 0 1 0-2.3 5.7', 'M20 5v6h-6'],
      spark: ['M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3z'],
      terminal: ['M4 5h16v14H4z', 'm7 9 3 3-3 3', 'M13 15h4'],
      file: ['M6 3h8l4 4v14H6z', 'M14 3v5h5'],
      image: ['M4 4h16v16H4z', 'm4 16 5-5 4 4 3-3 4 4', 'M15 8h.01'],
      pdf: ['M6 3h8l4 4v14H6z', 'M14 3v5h5', 'M9 14h6', 'M9 17h4'],
      sheet: ['M4 4h16v16H4z', 'M4 10h16', 'M10 4v16'],
      code: ['m9 8-4 4 4 4', 'm15 8 4 4-4 4'],
      globe: ['M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18', 'M3 12h18', 'M12 3c3 3.5 3 14 0 18', 'M12 3c-3 3.5-3 14 0 18'],
      agents: ['M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', 'M17 14a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', 'M3 20c0-3 2.2-5 5-5s5 2 5 5', 'M14 20c0-2.2 1.3-4 3-4s3 1.4 3 5'],
      check: ['m5 13 4 4L19 7'],
      alert: ['M12 4 3 20h18L12 4z', 'M12 10v4', 'M12 17h.01'],
      clock: ['M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18', 'M12 7v5l3 2'],
      pencil: ['M4 20h4L20 8l-4-4L4 16v4z', 'M14 6l4 4'],
      folder: ['M3 6h7l2 2h9v11H3z'],
      menu: ['M4 7h16', 'M4 12h16', 'M4 17h16'],
      arrowDown: ['M12 5v14', 'm5 12 7 7 7-7'],
      dots: ['M5 12h.01', 'M12 12h.01', 'M19 12h.01'],
      rail: ['M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'M9 4v16'],
      launch: ['M6 18 18 6M6 6h12v12'],
      message: ['M20 14a4 4 0 0 1-4 4H9l-5 3V8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4z'],
      pointer: ['m4 4 6 16 2.8-7.2L20 10z', 'm14 14 6 6'],
      archive: ['M3 4h18v4H3zM5 8v12h14V8M10 12h4'],
      paperclip: ['M9 12l6-6a3 3 0 0 1 4 4l-8 8a5 5 0 0 1-7-7l7-7'],
      mic: ['M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z', 'M5 11a7 7 0 0 0 14 0', 'M12 18v3'],
      sparkles: ['M12 3l1.5 5L19 9.5 13.5 11 12 16l-1.5-5L5 9.5 10.5 8 12 3z', 'M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z'],
      help: ['M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18', 'M9.5 9a2.5 2.5 0 1 1 4.3 1.7c-.8.7-1.8 1.2-1.8 2.8', 'M12 17h.01'],
    }

    function Icon({ name, size = 18, strokeWidth = 1.6 }) {
      const paths = ICONS[name] || ICONS.dots
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': true,
          focusable: false,
        },
        paths.map((d, index) => h('path', { key: index, d })),
      )
    }

    // A small, self-contained mark. No remote assets, fonts or animation loop.
    function Orb({ size = 48, working = false, className = '' }) {
      return h('svg', {
        viewBox: '0 0 80 80', width: size, height: size, focusable: false, 'aria-hidden': true,
        className: `gb-orb${working ? ' is-working' : ''}${className ? ` ${className}` : ''}`,
        fill: 'none',
      },
        h('g', { transform: 'rotate(-8 40 40)' },
          h('path', { d: 'M41 21 47 8', stroke: 'var(--gb-suit)', strokeWidth: 3, strokeLinecap: 'round' }),
          h('circle', { cx: 48, cy: 7, r: 4.3, fill: 'var(--gb-lamp)' }),
          h('path', { d: 'M13 32C3 31 1 49 8 53L17 54M67 32C77 31 79 49 72 53L63 54', fill: 'var(--gb-wing)' }),
          h('path', { d: 'M9 43C9 24 23 15 40 15C59 15 71 25 71 43Q71 66 40 67Q9 66 9 43', fill: 'var(--gb-wing)' }),
          h('path', { d: 'M10 40C10 24 23 14 40 14C58 14 70 24 70 41Q70 61 40 62Q10 61 10 40', fill: 'var(--gb-suit)' }),
          h('path', { d: 'M20 27Q30 16 46 19', stroke: '#fff', strokeWidth: 3.1, opacity: .8, strokeLinecap: 'round' }),
          h('rect', { x: 15, y: 29, width: 48, height: 26, rx: 13, fill: '#171d2d' }),
          h('path', { d: 'M18 41Q19 31 29 31H48Q31 33 18 45', fill: '#414967', opacity: .7 }),
          h('path', { d: 'M29 39v6m19-6v6', className: 'gb-orb-eyes', stroke: 'var(--gb-lamp)', strokeWidth: 5.2, strokeLinecap: 'round' }),
        ),
      )
    }

    function Gooey({ children, className = '' }) {
      return h('div', { className: `gb-gooey ${className}`.trim() }, children)
    }

    function interpolate(template, params) {
      if (!params) return template
      return String(template).replace(/\{(\w+)\}/g, (_, key) =>
        params[key] === undefined || params[key] === null ? '' : String(params[key]),
      )
    }

    function translate(ctx, key, params) {
      let value = null
      try {
        const bound = ctx.locale.bind(NS)
        value = bound(key, params)
      } catch {
        value = null
      }
      if (!value || value === key) {
        let locale = 'zh'
        try {
          const snapshot = ctx.locale.getLocale()
          locale = snapshot?.id || snapshot?.locale || 'zh'
        } catch {
          locale = 'zh'
        }
        value = COPY[locale]?.[key] || COPY.zh[key] || COPY.en[key] || key
      }
      return interpolate(value, params)
    }

    function useLocaleTick(ctx) {
      const [tick, setTick] = useState(0)
      useEffect(() => {
        let off = null
        try {
          off = ctx.locale.subscribe(() => setTick((value) => value + 1))
        } catch {
          off = null
        }
        return () => {
          try {
            off?.()
          } catch {
            /* ignore */
          }
        }
      }, [ctx])
      return tick
    }

    async function apiRequest(path, init) {
      const options = {
        credentials: 'same-origin',
        ...init,
        headers: {
          'x-dsh-bot-client': '1',
          ...(init?.body ? { 'content-type': 'application/json' } : {}),
          ...(init?.headers || {}),
        },
      }
      const response = await fetch(`${API_BASE}${path}`, options)
      const text = await response.text()
      let data = null
      try {
        data = text ? JSON.parse(text) : null
      } catch {
        data = null
      }
      if (!response.ok || !data || data.ok === false) {
        throw new Error(data?.error || `HTTP ${response.status}`)
      }
      return data
    }

    const apiGet = (path) => apiRequest(path, { method: 'GET' })
    const apiPost = (path, body) =>
      apiRequest(path, { method: 'POST', body: JSON.stringify(body || {}) })

    function formatClock(value) {
      if (!value) return ''
      const date = new Date(value)
      return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
    }

    function formatRelative(value, t) {
      const seconds = Math.max(0, Math.round((Date.now() - Number(value || 0)) / 1000))
      if (seconds < 60) return t('justNow')
      const minutes = Math.round(seconds / 60)
      if (minutes < 60) return t('minutesAgo', { n: minutes })
      const hours = Math.round(minutes / 60)
      if (hours < 24) return t('hoursAgo', { n: hours })
      const days = Math.round(hours / 24)
      return t('daysAgo', { n: days })
    }

    function formatDuration(ms) {
      const value = Math.max(0, Number(ms) || 0)
      if (value < 1000) return `${Math.round(value)}ms`
      if (value < 60_000) return `${(value / 1000).toFixed(value < 10_000 ? 1 : 0)}s`
      const minutes = Math.floor(value / 60_000)
      const seconds = Math.round((value % 60_000) / 1000)
      return `${minutes}m ${String(seconds).padStart(2, '0')}s`
    }

    function formatBytes(bytes) {
      const value = Math.max(0, Number(bytes) || 0)
      if (value < 1024) return `${value} B`
      const units = ['KB', 'MB', 'GB', 'TB']
      let size = value / 1024
      let index = 0
      while (size >= 1024 && index < units.length - 1) {
        size /= 1024
        index += 1
      }
      return `${size.toFixed(size >= 10 ? 0 : 1)} ${units[index]}`
    }

    function formatTokens(value) {
      const n = Number(value) || 0
      if (n < 1000) return String(n)
      if (n < 1_000_000) return `${(n / 1000).toFixed(n < 10_000 ? 1 : 0)}k`
      return `${(n / 1_000_000).toFixed(1)}m`
    }

    function truncateText(value, limit) {
      const text = String(value || '')
      return text.length > limit ? `${text.slice(0, limit)}…` : text
    }

    function snippetAround(value, query, limit = 180) {
      const text = String(value || '')
      const needle = String(query || '').trim().toLowerCase()
      const index = needle ? text.toLowerCase().indexOf(needle) : -1
      if (index < 0) return truncateText(text, limit)
      const start = Math.max(0, index - 60)
      const end = Math.min(text.length, start + limit)
      return `${start > 0 ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`
    }

    function highlightText(value, query) {
      const text = String(value || '')
      const needle = String(query || '').trim()
      if (!needle) return text
      const lower = text.toLowerCase()
      const target = needle.toLowerCase()
      const parts = []
      let cursor = 0
      let index = lower.indexOf(target)
      let key = 0
      while (index >= 0) {
        if (index > cursor) parts.push(text.slice(cursor, index))
        parts.push(h('mark', { key: `mark-${key}` }, text.slice(index, index + needle.length)))
        key += 1
        cursor = index + needle.length
        index = lower.indexOf(target, cursor)
      }
      if (cursor < text.length) parts.push(text.slice(cursor))
      return parts
    }

    function baseName(value) {
      if (typeof value !== 'string') return ''
      const parts = value.split(/[\\/]/)
      return parts[parts.length - 1] || value
    }

    function firstLine(value) {
      return String(value || '').split('\n')[0].slice(0, 120)
    }

    function toolLabel(name, t) {
      if (name === 'cua-app-access') return t('desktopApp')
      if (name === 'cua-system-input') return t('desktopInput')
      if (name === 'cua' || name === 'cua_run_code') return t('desktop')
      return t(TOOL_KEYS[name] || 'tool_default')
    }

    function toolTarget(name, args, t) {
      if (!args || typeof args !== 'object') return ''
      if (args.command) return firstLine(args.command)
      if (args.file_path) return baseName(args.file_path)
      if (args.path) return baseName(args.path)
      if (args.query) return truncateText(args.query, 80)
      if (args.url) {
        try {
          return new URL(args.url).host
        } catch {
          return truncateText(args.url, 80)
        }
      }
      if (args.description) return truncateText(args.description, 80)
      if (args.prompt) return truncateText(args.prompt, 80)
      if (args.text) return truncateText(args.text, 80)
      return ''
    }

    function toolIntent(item, t) {
      const name = item?.name || ''
      const args = item?.args || {}
      const command = String(args.command || args.code || '')
      if (name === 'bot_delegate' || name === 'bot_dispatch') {
        const target = String(args.bot || '').trim()
        return target ? `${t('intentDelegate')} ${target}` : t('intentDelegate')
      }
      if (name === 'bot_hire') return t('intentHire')
      if (name === 'read_image') return t('intentImage')
      if (name === 'web_search') {
        const query = String(args.query || '').trim()
        return query ? `${t('intentSearch')}：${truncateText(query, 40)}` : t('intentSearch')
      }
      if (name === 'web_fetch') return t('intentWebRead')
      if (name === 'bash' || name === 'run_code' || name === 'pwsh') {
        if (/edge\.py["'\s]+read/i.test(command)) return t('intentWebRead')
        if (/edge\.py["'\s]+open|edge\.py["'\s]+navigate/i.test(command)) return t('intentWebOpen')
        if (/edge\.py["'\s]+click/i.test(command)) return t('intentWebClick')
        if (/edge\.py["'\s]+type|edge\.py["'\s]+select/i.test(command)) return t('intentWebType')
        if (/Get-(PSDrive|Volume)|wmic\s+logicaldisk|df\s+-h|diskpart/i.test(command)) return t('intentDisk')
        if (/Get-Process|tasklist|ps\s+aux/i.test(command)) return t('intentProcess')
        if (/Get-ChildItem|\bdir\b|\bls\b|Get-Item/i.test(command)) return t('intentFile')
        if (/Start-Sleep|sleep\s+\d/i.test(command)) return t('intentWait')
        return t('intentCommand')
      }
      if (name === 'read' || name === 'write' || name === 'edit' || name === 'glob' || name === 'grep') {
        return t(`tool_${name}`)
      }
      return toolLabel(name, t)
    }

    async function copyText(text) {
      try {
        await navigator.clipboard.writeText(String(text))
        return true
      } catch {
        try {
          const area = document.createElement('textarea')
          area.value = String(text)
          area.style.position = 'fixed'
          area.style.opacity = '0'
          document.body.appendChild(area)
          area.select()
          document.execCommand('copy')
          document.body.removeChild(area)
          return true
        } catch {
          return false
        }
      }
    }

    function speakText(text, t) {
      if (!('speechSynthesis' in window)) return
      const clean = String(text || '')
        .replace(/```[\s\S]*?```/g, ' ')
        .replace(/[#*_`>]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 900)
      if (!clean) return
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(clean)
      const chinese = /[\u3400-\u9fff]/.test(clean)
      utterance.lang = chinese ? 'zh-CN' : 'en-US'
      utterance.rate = 1.04
      utterance.pitch = 0.96
      try {
        const voices = window.speechSynthesis.getVoices()
        const match = voices.find((voice) => voice.lang && voice.lang.toLowerCase().startsWith(chinese ? 'zh' : 'en'))
        if (match) utterance.voice = match
      } catch {
        /* voice list is optional */
      }
      window.speechSynthesis.speak(utterance)
    }

    function splitTableRow(line) {
      return String(line || '')
        .trim()
        .replace(/^\|/, '')
        .replace(/\|$/, '')
        .split('|')
        .map((cell) => cell.trim())
    }

    function parseMarkdown(text) {
      const lines = String(text || '').split('\n')
      const blocks = []
      let index = 0
      while (index < lines.length) {
        const line = lines[index]
        if (/^\s*```/.test(line)) {
          const lang = line.replace(/^\s*```/, '').trim()
          index += 1
          const code = []
          while (index < lines.length && !/^\s*```/.test(lines[index])) {
            code.push(lines[index])
            index += 1
          }
          index += 1
          blocks.push({ type: 'code', lang, code: code.join('\n') })
          continue
        }
        if (!line.trim()) {
          index += 1
          continue
        }
        if (
          /^\s*\|.*\|\s*$/.test(line) &&
          index + 1 < lines.length &&
          /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(lines[index + 1])
        ) {
          const header = splitTableRow(line)
          const rows = []
          index += 2
          while (index < lines.length && /^\s*\|.*\|\s*$/.test(lines[index])) {
            rows.push(splitTableRow(lines[index]))
            index += 1
          }
          blocks.push({ type: 'table', header, rows })
          continue
        }
        const heading = /^(#{1,3})\s+(.*)$/.exec(line)
        if (heading) {
          blocks.push({ type: 'heading', level: heading[1].length, text: heading[2] })
          index += 1
          continue
        }
        if (/^\s*附件[：:]\s*$/.test(line)) {
          const items = []
          let cursor = index + 1
          while (cursor < lines.length) {
            const match = /^\s*[-*]\s*\[([^\]]+)\]\(<([^>]+)>\)\s*$/.exec(lines[cursor])
            if (!match) break
            items.push({ name: match[1], path: match[2] })
            cursor += 1
          }
          if (items.length > 0) {
            blocks.push({ type: 'attachments', items })
            index = cursor
            continue
          }
        }
        if (/^\s*[-*]\s+/.test(line)) {
          const items = []
          while (index < lines.length && /^\s*[-*]\s+/.test(lines[index])) {
            items.push(lines[index].replace(/^\s*[-*]\s+/, ''))
            index += 1
          }
          blocks.push({ type: 'ul', items })
          continue
        }
        if (/^\s*\d+\.\s+/.test(line)) {
          const items = []
          while (index < lines.length && /^\s*\d+\.\s+/.test(lines[index])) {
            items.push(lines[index].replace(/^\s*\d+\.\s+/, ''))
            index += 1
          }
          blocks.push({ type: 'ol', items })
          continue
        }
        if (/^\s*>\s?/.test(line)) {
          const items = []
          while (index < lines.length && /^\s*>\s?/.test(lines[index])) {
            items.push(lines[index].replace(/^\s*>\s?/, ''))
            index += 1
          }
          blocks.push({ type: 'quote', items })
          continue
        }
        const paragraph = []
        while (
          index < lines.length &&
          lines[index].trim() &&
          !/^\s*(```|#{1,3}\s|[-*]\s|\d+\.\s|>\s?|\|)/.test(lines[index])
        ) {
          paragraph.push(lines[index])
          index += 1
        }
        if (paragraph.length === 0) {
          paragraph.push(lines[index])
          index += 1
        }
        blocks.push({ type: 'p', text: paragraph.join('\n') })
      }
      return blocks
    }

    function renderInline(text, keyPrefix) {
      const value = String(text || '')
      const pattern = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g
      const parts = []
      let last = 0
      let match
      let index = 0
      while ((match = pattern.exec(value)) !== null) {
        if (match.index > last) parts.push(value.slice(last, match.index))
        const token = match[0]
        if (token.startsWith('`')) {
          parts.push(h('code', { key: `${keyPrefix}-c-${index}`, className: 'gb-inline-code' }, token.slice(1, -1)))
        } else if (token.startsWith('**')) {
          parts.push(h('strong', { key: `${keyPrefix}-b-${index}` }, token.slice(2, -2)))
        } else {
          const link = /\[([^\]]+)\]\(([^)]+)\)/.exec(token)
          parts.push(
            h(
              'a',
              {
                key: `${keyPrefix}-a-${index}`,
                href: link ? link[2] : '#',
                target: '_blank',
                rel: 'noreferrer noopener',
                className: 'gb-link',
              },
              link ? link[1] : token,
            ),
          )
        }
        last = match.index + token.length
        index += 1
      }
      if (last < value.length) parts.push(value.slice(last))
      return parts.length > 0 ? parts : [value]
    }

    function CodeBlock({ code, lang, t }) {
      const [copied, setCopied] = useState(false)
      const onCopy = async () => {
        const ok = await copyText(code)
        if (ok) {
          setCopied(true)
          setTimeout(() => setCopied(false), 1600)
        }
      }
      return h(
        'div',
        { className: 'gb-codeblock' },
        h(
          'div',
          { className: 'gb-codeblock-head' },
          h('span', null, lang || 'code'),
          h(
            'button',
            { type: 'button', className: 'gb-code-copy', onClick: onCopy, title: t('copy') },
            h(Icon, { name: 'copy', size: 13 }),
            h('span', null, copied ? t('copied') : t('copy')),
          ),
        ),
        h('pre', null, h('code', null, code)),
      )
    }

    function EmptyState({ icon = 'file', title, hint, children, className = '' }) {
      return h(
        'div',
        { className: `gb-team-empty${className ? ` ${className}` : ''}` },
        h(Icon, { name: icon, size: 22 }),
        title ? h('b', { className: 'gb-empty-title' }, title) : null,
        hint ? h('span', { className: 'gb-empty-hint' }, hint) : null,
        children || null,
      )
    }

    function attachmentKind(name) {
      const extension = String(name || '').split('.').pop().toLowerCase()
      if (['png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp'].includes(extension)) return 'image'
      if (extension === 'pdf') return 'pdf'
      if (['xls', 'xlsx', 'csv'].includes(extension)) return 'sheet'
      if (['js', 'jsx', 'ts', 'tsx', 'py', 'json', 'html', 'css', 'sh'].includes(extension)) return 'code'
      return 'file'
    }

    function attachmentIcon(name) {
      return attachmentKind(name)
    }

    function AttachmentCards({ items, t }) {
      const [copied, setCopied] = useState('')
      const [previewIndex, setPreviewIndex] = useState(-1)
      const [zoom, setZoom] = useState(1)
      const [pan, setPan] = useState({ x: 0, y: 0 })
      const dragRef = useRef(null)
      const closeRef = useRef(null)
      const cardsRef = useRef(null)
      const imageItems = items.filter((item) => {
        const fileName = String(item.path || '').split(/[\\/]/).pop() || item.name
        return attachmentKind(fileName) === 'image'
      })
      const preview = previewIndex >= 0 ? imageItems[previewIndex] || null : null
      const copy = async (item) => {
        const ok = await copyText(item.path)
        if (!ok) return
        setCopied(item.path)
        window.setTimeout(() => setCopied(''), 1400)
      }
      const changeZoom = (delta) => {
        setZoom((value) => {
          const next = Math.max(1, Math.min(4, Math.round((value + delta) * 100) / 100))
          if (next <= 1) setPan({ x: 0, y: 0 })
          return next
        })
      }
      useEffect(() => {
        setZoom(1)
        setPan({ x: 0, y: 0 })
      }, [previewIndex])
      useEffect(() => {
        if (!preview) return undefined
        const onKey = (event) => {
          if (event.key === 'Escape') setPreviewIndex(-1)
          if (event.key === 'ArrowLeft' && imageItems.length > 1) {
            event.preventDefault()
            setPreviewIndex((index) => (index - 1 + imageItems.length) % imageItems.length)
          }
          if (event.key === 'ArrowRight' && imageItems.length > 1) {
            event.preventDefault()
            setPreviewIndex((index) => (index + 1) % imageItems.length)
          }
          if (event.key === '+' || event.key === '=') changeZoom(0.25)
          if (event.key === '-') changeZoom(-0.25)
          if (event.key === '0') {
            setZoom(1)
            setPan({ x: 0, y: 0 })
          }
        }
        window.addEventListener('keydown', onKey)
        closeRef.current?.focus?.()
        return () => window.removeEventListener('keydown', onKey)
      }, [Boolean(preview), imageItems.length])
      const movePreview = (delta) => {
        if (imageItems.length < 2) return
        setPreviewIndex((index) => (index + delta + imageItems.length) % imageItems.length)
      }
      const renderPreview = () => {
        if (!preview) return null
        const fileName = String(preview.path || '').split(/[\\/]/).pop() || preview.name
        const dialog = h(
          'div',
          {
            className: 'gb-attachment-lightbox',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-label': preview.name,
            onMouseDown: (event) => {
              if (event.target === event.currentTarget) setPreviewIndex(-1)
            },
          },
          h(
            'span',
            { className: 'gb-attachment-lightbox-count' },
            `${previewIndex + 1} / ${imageItems.length}`,
          ),
          imageItems.length > 1
            ? h(
                'button',
                {
                  type: 'button',
                  className: 'gb-attachment-lightbox-nav is-prev',
                  onClick: (event) => {
                    event.stopPropagation()
                    movePreview(-1)
                  },
                  'aria-label': t('attachmentPrev'),
                },
                h(Icon, { name: 'chevronLeft', size: 22 }),
              )
            : null,
          imageItems.length > 1
            ? h(
                'button',
                {
                  type: 'button',
                  className: 'gb-attachment-lightbox-nav is-next',
                  onClick: (event) => {
                    event.stopPropagation()
                    movePreview(1)
                  },
                  'aria-label': t('attachmentNext'),
                },
                h(Icon, { name: 'chevronRight', size: 22 }),
              )
            : null,
          h(
            'div',
            { className: 'gb-attachment-lightbox-zoom' },
            h(
              'button',
              { type: 'button', onClick: () => changeZoom(-0.25), 'aria-label': t('zoomOut') },
              '−',
            ),
            h('span', null, `${Math.round(zoom * 100)}%`),
            h(
              'button',
              { type: 'button', onClick: () => changeZoom(0.25), 'aria-label': t('zoomIn') },
              '+',
            ),
            h(
              'button',
              {
                type: 'button',
                onClick: () => {
                  setZoom(1)
                  setPan({ x: 0, y: 0 })
                },
                'aria-label': t('zoomReset'),
              },
              t('zoomReset'),
            ),
          ),
          h(
            'div',
            {
              className: `gb-attachment-lightbox-stage${zoom > 1 ? ' is-zoomed' : ''}`,
              onPointerDown: (event) => {
                if (zoom <= 1) return
                event.currentTarget.setPointerCapture?.(event.pointerId)
                dragRef.current = { x: event.clientX - pan.x, y: event.clientY - pan.y }
              },
              onPointerMove: (event) => {
                if (!dragRef.current) return
                setPan({
                  x: event.clientX - dragRef.current.x,
                  y: event.clientY - dragRef.current.y,
                })
              },
              onPointerUp: () => {
                dragRef.current = null
              },
              onPointerCancel: () => {
                dragRef.current = null
              },
              onWheel: (event) => {
                event.preventDefault()
                changeZoom(event.deltaY < 0 ? 0.2 : -0.2)
              },
            },
            h('img', {
              key: fileName,
              src: `${API_BASE}/file?name=${encodeURIComponent(fileName)}`,
              alt: preview.name,
              draggable: false,
              style: { transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` },
              onClick: (event) => event.stopPropagation(),
              onDoubleClick: (event) => {
                event.stopPropagation()
                if (zoom > 1) {
                  setZoom(1)
                  setPan({ x: 0, y: 0 })
                } else {
                  setZoom(2)
                }
              },
            }),
          ),
          h(
            'a',
            {
              className: 'gb-attachment-lightbox-download',
              href: `${API_BASE}/file?name=${encodeURIComponent(fileName)}&download=1`,
              download: preview.name,
              onClick: (event) => event.stopPropagation(),
              'aria-label': `${t('attachmentDownload')}: ${preview.name}`,
            },
            h(Icon, { name: 'arrowDown', size: 15 }),
            h('span', null, t('attachmentDownload')),
          ),
          h(
            'button',
            {
              type: 'button',
              ref: closeRef,
              className: 'gb-attachment-lightbox-close',
              onClick: () => setPreviewIndex(-1),
              'aria-label': t('close'),
            },
            h(Icon, { name: 'close', size: 18 }),
            h('span', null, t('close')),
          ),
        )
        // Escape transformed message bubbles without covering DSH's other panes.
        const root = cardsRef.current?.closest('.gb-root')
        return root && ReactDOM?.createPortal ? ReactDOM.createPortal(dialog, root) : dialog
      }
      const attachmentGroups = ['image', 'pdf', 'sheet', 'code', 'file']
        .map((kind) => ({
          kind,
          label:
            {
              image: 'attachmentImages',
              pdf: 'attachmentPdfs',
              sheet: 'attachmentSheets',
              code: 'attachmentCodeFiles',
              file: 'attachmentFiles',
            }[kind],
          items: items.filter((item) => {
            const fileName = String(item.path || '').split(/[\\/]/).pop() || item.name
            return attachmentKind(fileName) === kind
          }),
        }))
        .filter((group) => group.items.length > 0)
      return h(
        'div',
        null,
        h(
          'div',
          { ref: cardsRef, className: 'gb-attachments' },
          attachmentGroups.map((group) =>
            h(
              'div',
              { className: 'gb-attachment-group', key: group.kind },
              attachmentGroups.length > 1
                ? h('span', { className: 'gb-attachment-group-label' }, `${t(group.label)} · ${group.items.length}`)
                : null,
              h(
                'div',
                { className: 'gb-attachment-group-row' },
                group.items.map((item, index) =>
                  (() => {
                    const fileName = String(item.path || '').split(/[\\/]/).pop() || item.name
                    const isImage = attachmentKind(fileName) === 'image'
                    return h(
                      'div',
                      { key: `${item.path}-${index}`, className: 'gb-attachment', title: item.path },
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'gb-attachment-main',
                          'aria-label': isImage ? `${t('attachmentPreview')}: ${item.name}` : `${t('attachmentCopy')}: ${item.name}`,
                          onClick: () => {
                            if (!isImage) {
                              copy(item)
                              return
                            }
                            const imageIndex = imageItems.findIndex((image) => image.path === item.path)
                            setPreviewIndex(imageIndex >= 0 ? imageIndex : 0)
                          },
                        },
                        isImage
                          ? h('img', {
                              className: 'gb-attachment-thumb',
                              src: `${API_BASE}/file?name=${encodeURIComponent(fileName)}`,
                              alt: '',
                              loading: 'lazy',
                            })
                          : h(Icon, { name: attachmentIcon(fileName), size: 12 }),
                        h('span', { className: 'gb-attachment-name' }, item.name),
                      ),
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'gb-attachment-copy',
                          onClick: () => copy(item),
                          title: copied === item.path ? t('attachmentCopied') : t('attachmentCopy'),
                          'aria-label': copied === item.path ? t('attachmentCopied') : t('attachmentCopy'),
                        },
                        h(Icon, { name: copied === item.path ? 'check' : 'copy', size: 11 }),
                      ),
                    )
                  })(),
                ),
              ),
            ),
          ),
        ),
        renderPreview(),
      )
    }

    function Markdown({ text, t }) {
      const blocks = useMemo(() => parseMarkdown(text), [text])
      return h(
        'div',
        { className: 'gb-md' },
        blocks.map((block, index) => {
          if (block.type === 'code') {
            return h(CodeBlock, { key: index, code: block.code, lang: block.lang, t })
          }
          if (block.type === 'attachments') {
            return h(AttachmentCards, { key: index, items: block.items, t })
          }
          if (block.type === 'heading') {
            const tag = block.level === 1 ? 'h1' : block.level === 2 ? 'h2' : 'h3'
            return h(tag, { key: index, className: 'gb-md-heading' }, renderInline(block.text, `h${index}`))
          }
          if (block.type === 'table') {
            return h(
              'div',
              { key: index, className: 'gb-md-table-wrap' },
              h(
                'table',
                { className: 'gb-md-table' },
                h(
                  'thead',
                  null,
                  h(
                    'tr',
                    null,
                    block.header.map((cell, cellIndex) =>
                      h('th', { key: cellIndex }, renderInline(cell, `th${index}-${cellIndex}`)),
                    ),
                  ),
                ),
                h(
                  'tbody',
                  null,
                  block.rows.map((row, rowIndex) =>
                    h(
                      'tr',
                      { key: rowIndex },
                      row.map((cell, cellIndex) =>
                        h('td', { key: cellIndex }, renderInline(cell, `td${index}-${rowIndex}-${cellIndex}`)),
                      ),
                    ),
                  ),
                ),
              ),
            )
          }
          if (block.type === 'ul' || block.type === 'ol') {
            return h(
              block.type,
              { key: index, className: 'gb-md-list' },
              block.items.map((item, itemIndex) =>
                h('li', { key: itemIndex }, renderInline(item, `li${index}-${itemIndex}`)),
              ),
            )
          }
          if (block.type === 'quote') {
            return h(
              'blockquote',
              { key: index, className: 'gb-md-quote' },
              block.items.map((item, itemIndex) =>
                h('p', { key: itemIndex }, renderInline(item, `q${index}-${itemIndex}`)),
              ),
            )
          }
          return h('p', { key: index }, renderInline(block.text, `p${index}`))
        }),
      )
    }

    function StatusDot({ running, idle = false }) {
      return h('span', {
        className: `gb-status-dot${running ? ' is-running' : ''}${idle ? ' is-idle' : ''}`,
        'aria-hidden': true,
      })
    }

    function Spinner({ size = 14 }) {
      return h('span', { className: 'gb-spinner', style: { width: size, height: size }, 'aria-hidden': true })
    }

    function AssistantMessage({ item, t, onSpeak, onQuote, onPin, pinned, voice, hideReasoning = false }) {
      const [showReasoning, setShowReasoning] = useState(false)
      const [copied, setCopied] = useState(false)
      const reasoning = item.reasoning || ''
      const text = item.text || ''
      const speaker = item.speaker || null
      const onCopy = async () => {
        const ok = await copyText(text)
        if (ok) {
          setCopied(true)
          setTimeout(() => setCopied(false), 1500)
        }
      }
      const jumpToQuote = () => {
        if (!item.quote?.id) return
        const target = document.getElementById(`gb-msg-${item.quote.id}`)
        if (!target) return
        target.scrollIntoView({ behavior: 'smooth', block: 'center' })
        target.classList.add('is-flash')
        setTimeout(() => target.classList.remove('is-flash'), 1400)
      }
      return h(
        'article',
        { className: `gb-assistant${item.streaming ? ' is-streaming' : ''}`, id: item.id ? `gb-msg-${item.id}` : undefined },
        h(
          'div',
          { className: `gb-assistant-avatar${speaker ? ' is-member' : ''}` },
          speaker
            ? h('span', { className: 'gb-member-avatar' }, speaker.emoji || '◉')
            : h(Orb, { size: 32, working: Boolean(item.streaming) }),
        ),
        h(
          'div',
          { className: 'gb-assistant-body' },
          h(
            'div',
            { className: 'gb-assistant-head' },
            h('span', { className: 'gb-author' }, speaker ? `${speaker.name}` : 'DSH Bot'),
            h('span', { className: 'gb-sep' }, '·'),
            h('span', { className: 'gb-time' }, item.streaming ? t('working') : formatClock(item.time)),
            item.model ? h('span', { className: 'gb-model-tag' }, item.model.replace('deepseek-', 'DS ').replace('mimo-', 'MiMo ').toUpperCase()) : null,
          ),
          reasoning && !hideReasoning
            ? h(
                'div',
                { className: 'gb-reasoning' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'gb-reasoning-toggle',
                    onClick: () => setShowReasoning((value) => !value),
                    'aria-expanded': showReasoning,
                  },
                  h(Icon, { name: showReasoning ? 'chevronDown' : 'chevronRight', size: 13 }),
                  h('span', null, showReasoning ? t('reasoningHide') : t('reasoning')),
                  h('span', { className: 'gb-reasoning-count' }, `${reasoning.length} chars`),
                ),
                showReasoning
                  ? h('div', { className: 'gb-reasoning-body' }, reasoning.split('\n').map((line, index) => h('p', { key: index }, line)))
                  : null,
              )
            : null,
          item.quote
            ? h(
                'button',
                {
                  type: 'button',
                  className: 'gb-quote',
                  onClick: jumpToQuote,
                  title: t('quoteJump'),
                },
                h(
                  'span',
                  { className: 'gb-quote-author' },
                  item.quote.name ? `@${item.quote.name}` : t('replyYou'),
                ),
                h('p', null, item.quote.text),
              )
            : null,
          text
            ? h(Markdown, { text, t })
            : item.streaming
              ? h(
                  'div',
                  { className: 'gb-typing' },
                  h('span', null),
                  h('span', null),
                  h('span', null),
                )
              : null,
          item.streaming && text
            ? h('span', { className: 'gb-cursor', 'aria-hidden': true })
            : null,
          h(
            'div',
            { className: 'gb-message-tools' },
            text
              ? h(
                  'button',
                  { type: 'button', className: 'gb-ghost-btn', onClick: onCopy, title: t('copy') },
                  h(Icon, { name: 'copy', size: 13 }),
                  h('span', null, copied ? t('copied') : t('copy')),
                )
              : null,
            text
              ? h(
                  'button',
                  { type: 'button', className: 'gb-ghost-btn', onClick: () => onSpeak(text), title: t('speak') },
                  h(Icon, { name: voice ? 'speakerOff' : 'speaker', size: 13 }),
                  h('span', null, t('speak')),
                )
              : null,
            text && onQuote
              ? h(
                  'button',
                  { type: 'button', className: 'gb-ghost-btn', onClick: () => onQuote(item), title: t('quote') },
                  h(Icon, { name: 'quote', size: 13 }),
                  h('span', null, t('quote')),
                )
              : null,
            text && onPin
              ? h(
                  'button',
                  {
                    type: 'button',
                    className: 'gb-ghost-btn',
                    onClick: () => onPin(item),
                    title: pinned ? t('unpinMessage') : t('pinMessage'),
                  },
                  h(Icon, { name: 'pin', size: 13 }),
                  h('span', null, pinned ? t('unpinMessage') : t('pinMessage')),
                )
              : null,
          ),
        ),
      )
    }

    function userAttachmentView(raw) {
      const text = String(raw || '')
      const lines = text.split('\n')
      const start = lines.findIndex((line) => /^\s*附件[：:]\s*$/.test(line))
      if (start < 0) return null
      const items = []
      for (let index = start + 1; index < lines.length; index += 1) {
        const match = /^\s*[-*]\s*\[([^\]]+)\]\(<([^>]+)>\)\s*$/.exec(lines[index])
        if (!match) break
        items.push({ name: match[1], path: match[2] })
      }
      if (items.length === 0) return null
      return { body: lines.slice(0, start).join('\n').trim(), items }
    }

    function UserMessage({ item, pending, t }) {
      const attachmentView = userAttachmentView(item.text)
      return h(
        'div',
        { className: `gb-user${pending ? ' is-pending' : ''}`, id: item.id ? `gb-msg-${item.id}` : undefined },
        h(
          'div',
          { className: 'gb-user-bubble' },
          item.quote
            ? h(
                'div',
                { className: 'gb-quote gb-quote-static' },
                h(
                  'span',
                  { className: 'gb-quote-author' },
                  item.quote.name ? `@${item.quote.name}` : t('replyYou'),
                ),
                h('p', null, item.quote.text),
              )
            : null,
          attachmentView
            ? attachmentView.body
              ? h('div', { className: 'gb-user-text' }, attachmentView.body)
              : null
            : h('div', { className: 'gb-user-text' }, item.text),
          attachmentView ? h(AttachmentCards, { items: attachmentView.items, t }) : null,
          h(
            'div',
            { className: 'gb-user-meta' },
            pending ? h(Spinner, { size: 10 }) : null,
            h('span', null, pending ? t('sending') : formatClock(item.time)),
          ),
        ),
      )
    }

    function ActivityRow({ item, t, open, onToggle }) {
      const label = toolIntent(item, t)
      const status = item.status || 'running'
      return h(
        'div',
        { className: `gb-act${open ? ' is-open' : ''}` },
        h(
          'button',
          { type: 'button', className: 'gb-act-row', onClick: onToggle, 'aria-expanded': open },
          h(
            'span',
            { className: `gb-act-icon is-${status}` },
            status === 'running'
              ? h(Spinner, { size: 12 })
              : h(Icon, { name: status === 'error' ? 'alert' : status === 'stopped' ? 'stop' : 'check', size: 12 }),
          ),
          h(
            'span',
            { className: 'gb-act-main' },
            h('span', { className: 'gb-act-label' }, label),
          ),
          item.durationMs ? h('span', { className: 'gb-act-duration' }, formatDuration(item.durationMs)) : null,
          h(Icon, { name: open ? 'chevronDown' : 'chevronRight', size: 12 }),
        ),
        open
          ? h(
              'div',
              { className: 'gb-act-detail' },
              h('div', { className: 'gb-act-kicker' }, t('technicalDetails')),
              item.argsRaw
                ? h(
                    'div',
                    { className: 'gb-act-section' },
                    h('div', { className: 'gb-act-kicker' }, 'INPUT'),
                    h('pre', null, item.argsRaw),
                  )
                : null,
              item.result
                ? h(
                    'div',
                    { className: 'gb-act-section' },
                    h('div', { className: 'gb-act-kicker' }, 'OUTPUT'),
                    h('pre', null, truncateText(item.result, 2400)),
                  )
                : null,
              item.error
                ? h(
                    'div',
                    { className: 'gb-act-section is-error' },
                    h('div', { className: 'gb-act-kicker' }, 'ERROR'),
                    h('pre', null, `${item.error.name || ''} ${item.error.code || ''}\n${item.error.reason || ''}`.trim()),
                  )
                : null,
            )
          : null,
      )
    }

    function ActivityRun({ items, t }) {
      const [expanded, setExpanded] = useState(items.length <= 2 || items.some((item) => item.status === 'running'))
      const [openId, setOpenId] = useState(null)
      const running = items.some((item) => item.status === 'running')
      const failed = items.some((item) => item.status === 'error')
      const total = items.reduce((sum, item) => sum + (Number(item.durationMs) || 0), 0)
      const speaker = items[0]?.speaker || null
      return h(
        'div',
        { className: `gb-run${running ? ' is-running' : ''}${failed ? ' is-failed' : ''}${speaker ? ' is-member' : ''}` },
        h(
          'button',
          {
            type: 'button',
            className: 'gb-run-head',
            onClick: () => setExpanded((value) => !value),
            'aria-expanded': expanded,
          },
          speaker
            ? h('span', { className: 'gb-run-speaker' }, h('i', null, speaker.emoji || '◉'), speaker.name)
            : null,
          h(
            'span',
            { className: `gb-run-orb${running ? ' is-running' : ''}` },
            running ? h(Spinner, { size: 12 }) : h(Icon, { name: failed ? 'alert' : 'check', size: 12 }),
          ),
          h(
            'span',
            { className: 'gb-run-title' },
            running ? t('working') : t('ranSteps', { n: items.length }),
            total ? h('span', { className: 'gb-run-duration' }, ` · ${formatDuration(total)}`) : null,
          ),
          h('span', { className: 'gb-run-chevron' }, h(Icon, { name: expanded ? 'chevronDown' : 'chevronRight', size: 13 })),
        ),
        expanded ? h('div', { className: 'gb-run-list' }, items.map((item) => h(ActivityRow, {
          key: item.callId || item.seq,
          item,
          t,
          open: openId === item.callId,
          onToggle: () => setOpenId((value) => (value === item.callId ? null : item.callId)),
        }))) : null,
      )
    }

    function Notice({ item, t, onRetry }) {
      const tone = item.tone || 'muted'
      return h(
        'div',
        { className: `gb-notice is-${tone}` },
        h(Icon, { name: tone === 'error' ? 'alert' : tone === 'warn' ? 'alert' : 'spark', size: 14 }),
        h('span', { className: 'gb-notice-text' }, item.text),
        tone === 'error' && onRetry
          ? h('button', { type: 'button', className: 'gb-ghost-btn', onClick: onRetry }, t('retry'))
          : null,
      )
    }

    function AssignmentCard({ item, t, onRetry }) {
      const [retrying, setRetrying] = useState(false)
      const status = item.status || 'running'
      const canRetry =
        Boolean(item.assignmentId) &&
        item.action !== 'hire' &&
        (status === 'failed' || status === 'aborted') &&
        item.canRetry !== false && (Number(item.retryCount) || 0) < 3 &&
        typeof onRetry === 'function'
      const retry = async () => {
        if (retrying) return
        setRetrying(true)
        try {
          await onRetry(item.assignmentId)
        } finally {
          setRetrying(false)
        }
      }
      const label =
        status === 'running'
          ? t('assignmentRunning')
          : status === 'success'
            ? t('assignmentDone')
            : status === 'aborted'
              ? t('assignmentAborted')
              : t('assignmentFailed')
      return h(
        'div',
        { className: `gb-assignment is-${status}` },
        h(
          'div',
          { className: 'gb-assignment-head' },
          h('span', { className: 'gb-assignment-avatar' }, item.toEmoji || '◉'),
          h(
            'div',
            { className: 'gb-assignment-text' },
            h(
              'div',
              { className: 'gb-assignment-title' },
              h('strong', null, `${item.action === 'hire' ? t('hireMember') : t('assignmentTo')} ${item.toName || ''}`),
              h('span', { className: 'gb-assignment-status' }, label),
              item.retryCount
                ? h(
                    'span',
                    { className: 'gb-assignment-retry-count' },
                    t('assignmentRetryCount', { n: item.retryCount }),
                  )
                : null,
            ),
            item.title ? h('div', { className: 'gb-assignment-task' }, truncateText(item.title, 160)) : null,
            item.steps || item.durationMs || item.tokens
              ? h(
                  'div',
                  { className: 'gb-assignment-meta' },
                  t('assignmentStats', {
                    steps: item.steps || 0,
                    duration: formatDuration(item.durationMs || 0),
                    tokens: formatTokens(item.tokens || 0),
                  }),
                )
              : null,
          ),
          status === 'running'
            ? h(Spinner, { size: 13 })
            : h(Icon, { name: status === 'success' ? 'check' : 'alert', size: 14 }),
        ),
        item.summary
          ? h(
              'div',
              { className: 'gb-assignment-summary' },
              h('span', null, t('assignmentSummary')),
              h('p', null, truncateText(item.summary, 600)),
            )
          : null,
        canRetry
          ? h(
              'div',
              { className: 'gb-assignment-actions' },
              h(
                'button',
                { type: 'button', className: 'gb-small-btn', disabled: retrying, onClick: retry },
                retrying ? h(Spinner, { size: 11 }) : h(Icon, { name: 'refresh', size: 11 }),
                t('retry'),
              ),
            )
          : null,
      )
    }

    function MessageItem({ item, t, voice, onSpeak, onRetry, onQuote, onPin, pinned, hideReasoning = false }) {
      if (item.kind === 'user') return h(UserMessage, { item, t })
      if (item.kind === 'assistant') return h(AssistantMessage, { item, t, voice, onSpeak, onQuote, onPin, pinned, hideReasoning })
      if (item.kind === 'notice') return h(Notice, { item, t, onRetry })
      return null
    }

    function ReasoningBox({ reasoning, t, streaming }) {
      const [open, setOpen] = useState(Boolean(streaming))
      const text = String(reasoning || '')
      const lines = text.split('\n')
      return h(
        'article',
        { className: `gb-thought${streaming ? ' is-streaming' : ''}` },
        h(
          'div',
          { className: 'gb-thought-head' },
          streaming ? h(Spinner, { size: 12 }) : h(Icon, { name: 'brain', size: 13 }),
          h('span', { className: 'gb-thought-label' }, streaming ? t('thinking') : t('thinkingDone')),
          h('span', { className: 'gb-thought-count gb-mono' }, `${text.length} chars`),
          h(
            'button',
            {
              type: 'button',
              className: 'gb-thought-toggle',
              onClick: () => setOpen((value) => !value),
              'aria-expanded': open,
            },
            h(Icon, { name: open ? 'chevronDown' : 'chevronRight', size: 12 }),
            open ? t('reasoningHide') : t('reasoning'),
          ),
        ),
        open
          ? h(
              'div',
              { className: 'gb-thought-body' },
              lines.map((line, index) => h('p', { key: index }, line || ' ')),
            )
          : null,
      )
    }

    // Decorative artwork is static between theme changes, even while the thread polls.
    const Landscape = React.memo(function Landscape({ theme }) {
      const id = 'gb-art-' + React.useId().replace(/[^a-z0-9-]/gi, '')
      const ink = theme === 'ink', morning = theme === 'warm', canyon = theme === 'ember'
      const fjord = theme === 'aurora', night = !ink && !morning && !canyon
      const paint = (key) => `url(#${id}-${key})`
      const path = (d, fill, opacity = 1) => h('path', { d, fill, opacity })
      const line = (d, stroke, opacity = 1, strokeWidth = 1) =>
        h('path', { d, stroke, opacity, strokeWidth, strokeLinecap: 'round', fill: 'none' })
      const gradient = (name, stops, props = {}) => h('linearGradient', {
        x1: '0%', x2: '0%', y1: '0%', y2: '100%', ...props, id: id + '-' + name,
      }, stops.map(([offset, color, opacity = 1]) =>
        h('stop', { key: offset, offset, stopColor: color, stopOpacity: opacity })))
      const glow = 'var(--gb-horizon)', sky = 'var(--gb-sky)', sun = 'var(--gb-sun)'
      const ridge = 'var(--gb-ridge)', near = 'var(--gb-near)', bg = 'var(--gb-bg)'
      const star = 'M0 -6Q.7 -.7 5 0Q.7 .7 0 6Q-.7 .7 -5 0Q-.7 -.7 0 -6Z'
      const peak = (x, y, height) => h('path', {
        key: x, fill: near, transform: `translate(${x} ${y}) scale(${height / 30})`,
        d: 'M0 0l-4 11 2-1-4 9 3-2-5 10 7-1v4h2v-4l7 1-5-10 3 2-4-9 2 1Z',
      })
      const planet = morning ? 535 : ink ? 528 : 269
      return h('div', { className: 'gb-landscape', 'aria-hidden': true },
        h('svg', { className: 'gb-scenery', viewBox: '0 0 800 240', fill: 'none', focusable: false },
          h('defs', null,
            gradient('sky', [[0, bg], [.32, sky], [.68, glow], [.78, sky], [1, bg]]),
            gradient('back', [[0, ridge, .68], [1, glow, .1]]),
            gradient('front', [[0, near], [.68, near, .78], [1, bg, .42]]),
            gradient('sun', [[0, sun], [1, sun, canyon ? .4 : .12]]),
            gradient('water', [[0, glow, .78], [1, bg, 0]]),
            gradient('mist', [[0, bg, 0], [.78, bg, 0], [1, bg]]),
            gradient('edge', [[0, bg], [.19, bg, .24], [.39, bg, 0], [.61, bg, 0], [.81, bg, .24], [1, bg]], { x2: '100%', y2: '0%' }),
            h('radialGradient', { id: id + '-light' },
              h('stop', { stopColor: sun, stopOpacity: .36 }),
              h('stop', { stopColor: sun, stopOpacity: 0, offset: 1 }),
            ),
          ),
          h('rect', { width: 800, height: 240, fill: paint('sky') }),
          h('circle', { cx: planet, cy: 92, r: ink ? 62 : 93, fill: paint('light'), opacity: ink ? .46 : 1 }),
          fjord && h('g', null,
            path('M102 144C290 50 328 118 520 22Q630 5 739 67Q590 25 509 70C398 124 273 75 102 144', paint('water'), .65),
            path('M62 153C252 86 391 123 545 42Q501 81 600 76C463 90 478 120 360 115Z', paint('water'), .53),
            line('M124 145Q184 103 322 103T575 27', sun, .34),
          ),
          night && Array.from({ length: 68 }, (_, i) => h('circle', {
            key: i, cx: 67 + (i * 183.7 + i * i * 2.9) % 666, cy: 18 + (i * 59.2 + i * i * 7.74) % 120,
            r: i % 9 ? .8 : 1.45, fill: sun, opacity: .24 + (i % 6) * .105,
          })),
          night && [[168, 91], [339, 43], [478, 116], [575, 52], [618, 100], [501, 76]].map(([x, y]) =>
            h('path', { key: x, d: star, transform: `translate(${x} ${y}) scale(${x % 3 ? .65 : 1})`, fill: sun })),
          night && line('M476 60l39-22M191 120l25-14', sun, .45),
          h('circle', { cx: planet, cy: 92, r: canyon ? 56 : ink ? 24 : 33, fill: ink ? sun : paint('sun'), opacity: ink ? .88 : 1 }),
          theme === 'dark' && h('g', { transform: 'rotate(-21 269 92)' },
            line('M236 86Q181 85 218 96C256 106 373 98 302 86', sun, .78, 2),
            line('M227 98Q270 106 319 96', sun, .44),
            h('circle', { cx: 321, cy: 96, r: 2.5, fill: sun }),
          ),
          canyon && line('M223 64H315M219 71H319M214 99H324M215 105H323M217 112H321', sky, .62, 2),
          !night && h('g', null,
            line('M228 74q5-2 8 3 2-7 10-9M264 60q5 0 6 3 1-5 6-6M253 90q4-1 7 3 3-5 7-5', ridge, .94, 1.7),
            path('M49 105H287Q233 102 216 100Q189 93 163 101ZM439 106H641Q615 97 600 101Q572 85 544 101Z', '#fff', .35),
            path('M501 69H711Q648 64 612 64Q591 54 577 63ZM100 123H357L236 118Z', '#fff', .31),
          ),
          path('M0 154L92 109 130 122 201 95 232 122 256 116 334 147 373 132 402 149 458 113 494 129 596 102 682 138 772 89 800 104V183H0Z', paint('back')),
          canyon ? h('g', null,
            path('M0 115H168L178 106 196 105 203 129 220 142 265 141 274 124 279 84 312 85 318 134 362 158 503 158 526 140 540 81 554 80 559 111 573 112 586 54 639 54 652 98 667 120 776 118 800 96V189H0Z', ridge, .86),
            path('M279 84L285 89 282 126 295 159 262 147ZM540 81L546 92 542 129 556 148 512 162 529 125ZM586 54L592 65 585 111 613 134 571 118Z', glow, .46),
            path('M0 90L128 80 154 85 161 122 187 129 199 160 342 184 459 195 632 140 655 130 661 103 678 96 689 48 751 50 800 57V240H0Z', paint('front')),
            path('M350 165Q541 164 430 174Q253 195 533 211L599 226Q318 205 372 187Q391 181 434 177Q571 161 350 165', glow, .7),
          ) : h('g', null,
            path(ink || morning
              ? 'M0 89Q69 40 142 107T254 120Q295 82 328 128T428 147Q482 124 506 141Q538 123 579 100T665 116Q731 42 800 86V186H0Z'
              : 'M0 116L121 69 162 94 185 88 237 139 260 125 282 128 297 118 356 154 387 145 415 163 490 128 508 132 549 94 560 97 589 68 613 90 626 89 700 139 800 75V185H0Z', ridge, .84),
            night && path('M499 140L549 94 560 97 589 68 613 90 626 89 656 110 623 96 615 99 587 79 579 94 573 92 552 115 550 106 541 108 530 127 533 114ZM99 96L121 69 162 94 185 88 223 124 185 98 164 111 172 101 123 80 127 87Z', sun, .57),
            path('M0 142Q60 157 140 123T267 139Q298 149 375 164L508 161Q619 119 648 124T800 106V175H0Z', near, .56),
            path('M0 162H800V240H0Z', paint('water')),
            path('M215 165L365 164 250 166ZM283 172L515 171 448 173ZM300 182L450 180 418 183ZM356 189L476 188 397 190ZM212 197L446 193 340 197ZM434 177L564 175 484 178', sun, .48),
            path('M0 106Q95 100 175 148L261 169 298 172 210 176 240 179 121 190 304 214 0 240ZM800 122L703 99Q667 104 576 154L536 158 511 165 549 168 636 167 572 182 480 196 571 217 800 240Z', paint('front')),
            !morning && [103, 118, 132, 148, 161, 170, 185, 197, 209, 575, 594, 608, 618, 633, 659, 675, 697].map((x, i) => {
              const height = 14 + (i * 13 % 29)
              return peak(x, (x < 400 ? 105 + x * .31 : 170 - (x - 575) * .37) - height, height)
            }),
            ink && h('g', null,
              path('M440 176L475 175 466 179 448 180Z M461 154L443 173 461 171Z', near),
              line('M462 151v24M450 182h24', near, .68),
            ),
            morning && h('g', null,
              path('M582 80a15 15 0 1 1 30 0q0 8-12 21h-6Q582 87 582 80M595 104h5v4h-5Z', ridge),
              path('M597 65q-12 13 0 36Q609 78 597 65', sun),
              path('M295 100a8 8 0 1 1 16 0q0 5-7 12h-2Q295 104 295 100M301 114h4v3h-4Z', near, .8),
            ),
          ),
          h('rect', { width: 800, height: 240, fill: paint('edge') }),
          h('rect', { width: 800, height: 240, fill: paint('mist') }),
        ),
        h(Orb, { className: 'gb-mascot', size: 112 }),
      )
    })

    function Welcome({ t, onChoose, onCreateTeam, showTeamCta, theme, desktop }) {
      const suggestions = [
        desktop ? ['starterDesktop', 'templateDesktopPrompt', 'pointer'] : ['starterSystem', 'suggestion1', 'computer'],
        ['starterFiles', 'suggestion2', 'folder'],
        ['starterProject', 'suggestion3', 'activity'],
        ['starterBackup', 'suggestion4', 'terminal'],
      ]
      return h('section', { className: 'gb-welcome' },
        h(Landscape, { theme }),
        h('h1', { className: 'gb-hero-title' }, t('welcomeTitle')),
        h('p', { className: 'gb-hero-sub' }, t('welcomeSub')),
        h('div', { className: 'gb-chips' },
          suggestions.map(([key, prompt, icon]) =>
            h('button', {
              key, type: 'button', className: 'gb-chip', title: t(prompt),
              onClick: () => onChoose(t(prompt)), 'aria-label': t('previewDraft') + ' · ' + t(key),
            },
              h('span', { className: 'gb-chip-icon' }, h(Icon, { name: icon, size: 18 })),
              h('span', null, t(key)),
              h(Icon, { name: 'launch', size: 15 }),
            ),
          ),
        ),
        showTeamCta && onCreateTeam && h('button', {
          type: 'button', className: 'gb-welcome-team', title: t('welcomeTeamHint'), onClick: onCreateTeam,
        }, h(Icon, { name: 'agents', size: 16 }), t('welcomeTeamCta'), h(Icon, { name: 'chevronRight', size: 13 })),
      )
    }

    function WorkingStrip({ items, t, waiting }) {
      if (waiting) {
        return h(
          'div',
          { className: 'gb-working-strip is-waiting' },
          h(Icon, { name: 'alert', size: 14 }),
          h('span', null, t('waitingForInput')),
          h('span', { className: 'gb-working-target' }, t('waitingForInputHint')),
        )
      }
      const running = [...items].reverse().find((item) => item.kind === 'activity' && item.status === 'running')
      const recent = items
        .filter((item) => item.kind === 'activity' && item.status === 'success')
        .slice(-2)
        .map((item) => toolIntent(item, t))
        .filter(Boolean)
      return h(
        'div',
        { className: 'gb-working-strip' },
        h(Spinner, { size: 14 }),
        h('span', null, running ? `${t('workingOn')} ${toolIntent(running, t)}` : t('thinking')),
        recent.length ? h('span', { className: 'gb-working-target' }, recent.join(' · ')) : null,
      )
    }

    function focusableItems(node) {
      return [...node.querySelectorAll('button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], summary, [tabindex]:not([tabindex="-1"])')]
        .filter((item) => item.getClientRects().length && getComputedStyle(item).visibility === 'visible')
    }

    function cycleFocus(node, event) {
      if (event.key !== 'Tab' || event.defaultPrevented) return
      const items = focusableItems(node)
      if (!items.length) return
      const first = items[0], last = items[items.length - 1]
      if (!node.contains(document.activeElement) || document.activeElement === (event.shiftKey ? first : last)) {
        event.preventDefault()
        const next = event.shiftKey ? last : first
        next.focus()
      }
    }

    function useFocusTrap() {
      const ref = useRef(null)
      useEffect(() => {
        const node = ref.current
        if (!node) return undefined
        const previous = document.activeElement
        focusableItems(node)[0]?.focus()
        const onKey = (event) => cycleFocus(node, event)
        node.addEventListener('keydown', onKey)
        return () => {
          node.removeEventListener('keydown', onKey)
          if (previous instanceof HTMLElement && previous.isConnected) previous.focus()
        }
      }, [])
      return ref
    }

    function BotEditor({ bot, catalog, onClose, onSave, onDelete, t }) {
      const isNew = !bot?.id
      const [name, setName] = useState(bot?.name || '')
      const [emoji, setEmoji] = useState(bot?.emoji || '◉')
      const [tagline, setTagline] = useState(bot?.tagline || '')
      const [persona, setPersona] = useState(bot?.persona || '')
      const [presetId, setPresetId] = useState(bot?.presetId || '')
      const [provider, setProvider] = useState((bot?.modelPinned === false ? '' : bot?.provider) || '')
      const [model, setModel] = useState((bot?.modelPinned === false ? '' : bot?.model) || '')
      const [effort, setEffort] = useState(bot?.reasoningEffort || '')
      const [workspace, setWorkspace] = useState(bot?.workspaceOverride || '')
      const [privilege, setPrivilege] = useState(bot?.privilege || 'standard')
      const [adminAck, setAdminAck] = useState(false)
      const [autonomy, setAutonomy] = useState(bot?.autonomy || 'interactive')
      const [role, setRole] = useState(bot?.role || 'member')
      const [busy, setBusy] = useState(false)
      const [error, setError] = useState('')
      const [dirty, setDirty] = useState(false)
      const modalRef = useFocusTrap()

      useEffect(() => {
        setName(bot?.name || '')
        setEmoji(bot?.emoji || '◉')
        setTagline(bot?.tagline || '')
        setPersona(bot?.persona || '')
        setPresetId(bot?.presetId || '')
        setProvider((bot?.modelPinned === false ? '' : bot?.provider) || '')
        setModel((bot?.modelPinned === false ? '' : bot?.model) || '')
        setEffort(bot?.reasoningEffort || '')
        setWorkspace(bot?.workspaceOverride || '')
        setPrivilege(bot?.privilege || 'standard')
        setAdminAck(false)
        setAutonomy(bot?.autonomy || 'interactive')
        setRole(bot?.role || 'member')
        setError('')
        setDirty(false)
      }, [bot?.id])

      const requestClose = () => {
        if (busy) return
        if (dirty && !window.confirm(t('discardChanges'))) return
        onClose?.()
      }

      useEffect(() => {
        const onKey = (event) => {
          if (event.key === 'Escape') requestClose()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [dirty, busy, t, onClose])

      const presets = catalog?.presets || []
      const providers = catalog?.providers || []
      const activeProvider = providers.find((item) => item.id === provider)
      const models = activeProvider?.models || []

      const chooseProvider = (value) => {
        setProvider(value)
        const next = providers.find((item) => item.id === value)
        setModel(next?.models?.[0]?.id || '')
      }

      const submit = async () => {
        if (busy) return
        if (!String(name || '').trim()) {
          setError(t('botNameRequired'))
          return
        }
        if (privilege === 'admin' && !adminAck && bot?.privilege !== 'admin') {
          setError(t('adminConfirmRequired'))
          return
        }
        setBusy(true)
        setError('')
        try {
          await onSave({
            id: bot?.id || null,
            name: String(name).trim(),
            emoji: String(emoji || '◉').trim().slice(0, 8) || '◉',
            tagline: String(tagline || '').trim(),
            persona: String(persona || '').trim(),
            presetId: presetId || null,
            provider: provider || null,
            model: model || null,
            reasoningEffort: effort || null,
            workspace: String(workspace || '').trim() || null,
            privilege,
            autonomy,
            role,
          })
        } catch (caught) {
          setError(caught?.message || String(caught))
        } finally {
          setBusy(false)
        }
      }

      return h(
        'div',
        {
          className: 'gb-modal-backdrop',
          role: 'presentation',
          onMouseDown: (event) => {
            if (event.target === event.currentTarget) requestClose()
          },
        },
        h(
          'div',
          { className: 'gb-modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('editBot'), ref: modalRef },
          h(
            'div',
            { className: 'gb-modal-head' },
            h('div', null, h('div', { className: 'gb-kicker-small' }, t('bots')), h('h2', null, isNew ? t('newBot') : t('editBot'))),
            h(
              'button',
              { type: 'button', className: 'gb-icon-btn', onClick: requestClose, 'aria-label': t('close') },
              h(Icon, { name: 'close', size: 16 }),
            ),
          ),
          h(
            'div',
            { className: 'gb-modal-body', onChange: () => setDirty(true) },
            h(
              'div',
              { className: 'gb-field-row' },
              h(
                'label',
                { className: 'gb-field gb-field-emoji' },
                h('span', null, t('botEmoji')),
                h('input', {
                  value: emoji,
                  maxLength: 8,
                  onChange: (event) => setEmoji(event.target.value),
                  placeholder: '◉',
                }),
              ),
              h(
                'label',
                { className: 'gb-field' },
                h('span', null, t('botName')),
                h('input', {
                  value: name,
                  maxLength: 32,
                  onChange: (event) => setName(event.target.value),
                  placeholder: t('botNamePlaceholder'),
                }),
              ),
            ),
            h(
              'label',
              { className: 'gb-field' },
              h('span', null, t('botTagline')),
              h('input', {
                value: tagline,
                maxLength: 80,
                onChange: (event) => setTagline(event.target.value),
                placeholder: t('botTaglinePlaceholder'),
              }),
            ),
            h(
              'label',
              { className: 'gb-field' },
              h('span', null, t('botPersona')),
              h('textarea', {
                value: persona,
                rows: 4,
                maxLength: 8000,
                onChange: (event) => setPersona(event.target.value),
                placeholder: t('botPersonaPlaceholder'),
              }),
              h('small', null, t('botPersonaHint')),
            ),
            h(
              'div',
              { className: 'gb-field-row' },
              h(
                'label',
                { className: 'gb-field' },
                h('span', null, t('botPreset')),
                h(
                  'select',
                  { value: presetId, onChange: (event) => setPresetId(event.target.value) },
                  h('option', { value: '' }, t('botPresetAuto')),
                  presets.map((preset) =>
                    h('option', { key: preset.id, value: preset.id }, preset.name || preset.id),
                  ),
                ),
              ),
              h(
                'label',
                { className: 'gb-field' },
                h('span', null, t('botModel')),
                h(
                  'select',
                  { value: provider, onChange: (event) => chooseProvider(event.target.value) },
                  h('option', { value: '' }, t('botModelAuto')),
                  provider && !activeProvider ? h('option', { value: provider }, provider) : null,
                  providers.map((item) => h('option', { key: item.id, value: item.id }, item.name || item.id)),
                ),
                provider
                  ? h(
                      'select',
                      { value: model, onChange: (event) => setModel(event.target.value) },
                      !models.some((item) => item.id === model) ? h('option', { value: model }, model || t('botModelAuto')) : null,
                      models.map((item) => h('option', { key: item.id, value: item.id }, item.name || item.id)),
                    )
                  : null,
              ),
            ),
            h(
              'label',
              { className: 'gb-field' },
              h('span', null, t('botEffort')),
              h(
                'select',
                { value: effort, onChange: (event) => setEffort(event.target.value) },
                h('option', { value: '' }, t('botEffortAuto')),
                h('option', { value: 'high' }, 'high'),
                h('option', { value: 'max' }, 'max'),
              ),
              h('small', null, t('botEffortHint')),
            ),
            h(
              'label',
              { className: 'gb-field' },
              h('span', null, t('botWorkspace')),
              h('input', {
                value: workspace,
                maxLength: 320,
                onChange: (event) => setWorkspace(event.target.value),
                placeholder: t('botWorkspacePlaceholder'),
              }),
              h('small', null, t('botWorkspaceHint')),
            ),
            h(
              'label',
              { className: 'gb-field' },
              h('span', null, t('role')),
              h(
                'select',
                { value: role, onChange: (event) => setRole(event.target.value) },
                h('option', { value: 'member' }, t('roleMember')),
                h('option', { value: 'lead' }, t('roleLead')),
              ),
              h('small', null, t('roleHint')),
            ),
            h(
              'label',
              { className: 'gb-field' },
              h('span', null, t('botPrivilege')),
              h(
                'select',
                { value: privilege, onChange: (event) => setPrivilege(event.target.value) },
                h('option', { value: 'standard' }, t('botPrivilegeStandard')),
                h('option', { value: 'admin' }, t('botPrivilegeAdmin')),
              ),
              h('small', null, t('botPrivilegeHint')),
              privilege === 'admin'
                ? h(
                    'label',
                    { className: 'gb-admin-ack' },
                    h('input', {
                      type: 'checkbox',
                      checked: adminAck,
                      onChange: (event) => setAdminAck(event.target.checked),
                    }),
                    h('span', null, t('adminAckLabel')),
                  )
                : null,
            ),
            h(
              'label',
              { className: 'gb-field' },
              h('span', null, t('botAutonomy')),
              h(
                'select',
                { value: autonomy, onChange: (event) => setAutonomy(event.target.value) },
                h('option', { value: 'interactive' }, t('botAutonomyInteractive')),
                h('option', { value: 'unattended' }, t('botAutonomyUnattended')),
              ),
              h('small', null, t('botAutonomyHint')),
            ),
            error ? h('div', { className: 'gb-modal-error' }, h(Icon, { name: 'alert', size: 13 }), h('span', null, error)) : null,
          ),
          h(
            'div',
            { className: 'gb-modal-foot' },
            !isNew && bot?.id !== 'bot-default'
              ? h(
                  'button',
                  {
                    type: 'button',
                    className: 'gb-danger-btn',
                    disabled: busy,
                    onClick: async () => {
                      if (!window.confirm(t('botDeleteConfirm'))) return
                      setBusy(true)
                      try {
                        await onDelete(bot)
                      } catch (caught) {
                        setError(caught?.message || String(caught))
                        setBusy(false)
                      }
                    },
                  },
                  h(Icon, { name: 'trash', size: 13 }),
                  t('botDelete'),
                )
              : h('span'),
            h(
              'div',
              { className: 'gb-modal-foot-right' },
              h('button', { type: 'button', className: 'gb-ghost-btn', onClick: requestClose, disabled: busy }, t('cancel')),
              h(
                'button',
                { type: 'button', className: 'gb-primary-btn', onClick: submit, disabled: busy },
                busy ? h(Spinner, { size: 12 }) : h(Icon, { name: 'check', size: 13 }),
                busy ? t('botSaving') : t('botSave'),
              ),
            ),
          ),
        ),
      )
    }

    function GroupEditor({ group, bots, onClose, onSave, onDelete, t }) {
      const isNew = !group?.id
      const memberBots = Array.isArray(bots) ? bots : []
      const [name, setName] = useState(group?.name || '')
      const [emoji, setEmoji] = useState(group?.emoji || '◈')
      const [memberIds, setMemberIds] = useState(Array.isArray(group?.memberIds) ? [...group.memberIds] : [])
      const [routing, setRouting] = useState(group?.routing === 'leader' ? 'leader' : 'all')
      const [busy, setBusy] = useState(false)
      const [error, setError] = useState('')
      const [dirty, setDirty] = useState(false)
      const modalRef = useFocusTrap()

      useEffect(() => {
        setName(group?.name || '')
        setEmoji(group?.emoji || '◈')
        setMemberIds(Array.isArray(group?.memberIds) ? [...group.memberIds] : [])
        setRouting(group?.routing === 'leader' ? 'leader' : 'all')
        setError('')
        setDirty(false)
      }, [group?.id])

      const requestClose = () => {
        if (busy) return
        if (dirty && !window.confirm(t('discardChanges'))) return
        onClose?.()
      }

      useEffect(() => {
        const onKey = (event) => {
          if (event.key === 'Escape') requestClose()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [dirty, busy, t, onClose])

      const toggle = (id) => {
        setDirty(true)
        setMemberIds((previous) =>
          previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id].slice(0, 8),
        )
      }

      const submit = async () => {
        if (busy) return
        if (!String(name || '').trim()) {
          setError(t('groupName'))
          return
        }
        if (memberIds.length < 2) {
          setError(t('groupMinMembers'))
          return
        }
        setBusy(true)
        setError('')
        try {
          await onSave({
            threadId: group?.id || null,
            name: String(name).trim(),
            emoji: String(emoji || '◈').trim().slice(0, 8) || '◈',
            memberIds,
            routing,
          })
        } catch (caught) {
          setError(caught?.message || String(caught))
          setBusy(false)
        }
      }

      return h(
        'div',
        {
          className: 'gb-modal-backdrop',
          role: 'presentation',
          onMouseDown: (event) => {
            if (event.target === event.currentTarget) requestClose()
          },
        },
        h(
          'div',
          { className: 'gb-modal gb-modal-group', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('editGroup'), ref: modalRef },
          h(
            'div',
            { className: 'gb-modal-head' },
            h(
              'div',
              null,
              h('div', { className: 'gb-kicker-small' }, t('groups')),
              h('h2', null, isNew ? t('newGroup') : t('editGroup')),
            ),
            h(
              'button',
              { type: 'button', className: 'gb-icon-btn', onClick: requestClose, 'aria-label': t('close') },
              h(Icon, { name: 'close', size: 16 }),
            ),
          ),
          h(
            'div',
            { className: 'gb-modal-body', onChange: () => setDirty(true) },
            h(
              'div',
              { className: 'gb-field-row' },
              h(
                'label',
                { className: 'gb-field gb-field-emoji' },
                h('span', null, t('group')),
                h('input', {
                  value: emoji,
                  maxLength: 8,
                  onChange: (event) => setEmoji(event.target.value),
                  placeholder: '◈',
                }),
              ),
              h(
                'label',
                { className: 'gb-field' },
                h('span', null, t('groupName')),
                h('input', {
                  value: name,
                  maxLength: 32,
                  onChange: (event) => setName(event.target.value),
                  placeholder: t('groupNamePlaceholder'),
                }),
              ),
            ),
            h(
              'div',
              { className: 'gb-field' },
              h('span', null, t('groupMembers')),
              h(
                'div',
                { className: 'gb-member-picks' },
                memberBots.map((bot) =>
                  h(
                    'button',
                    {
                      key: bot.id,
                      type: 'button',
                      className: `gb-member-pick${memberIds.includes(bot.id) ? ' is-on' : ''}`,
                      onClick: () => toggle(bot.id),
                      'aria-pressed': memberIds.includes(bot.id),
                    },
                    h('span', { className: 'gb-member-pick-avatar' }, bot.emoji || '◉'),
                    h(
                      'span',
                      { className: 'gb-member-pick-text' },
                      h('strong', null, bot.name),
                      h('small', null, bot.tagline || bot.modelLabel || ''),
                    ),
                    memberIds.includes(bot.id) ? h(Icon, { name: 'check', size: 13 }) : null,
                  ),
                ),
              ),
              h('small', null, t('groupHint')),
            ),
            h(
              'label',
              { className: 'gb-field' },
              h('span', null, t('groupRouting')),
              h(
                'select',
                {
                  value: routing,
                  onChange: (event) => setRouting(event.target.value),
                },
                h('option', { value: 'all' }, t('groupRoutingAll')),
                h('option', { value: 'leader' }, t('groupRoutingLeader')),
              ),
              h('small', null, t('groupRoutingHint')),
            ),
            error ? h('div', { className: 'gb-modal-error' }, h(Icon, { name: 'alert', size: 13 }), h('span', null, error)) : null,
          ),
          h(
            'div',
            { className: 'gb-modal-foot' },
            !isNew
              ? h(
                  'button',
                  {
                    type: 'button',
                    className: 'gb-danger-btn',
                    disabled: busy,
                    onClick: async () => {
                      if (!window.confirm(t('groupDeleteConfirm'))) return
                      setBusy(true)
                      try {
                        await onDelete(group)
                      } catch (caught) {
                        setError(caught?.message || String(caught))
                        setBusy(false)
                      }
                    },
                  },
                  h(Icon, { name: 'trash', size: 13 }),
                  t('groupDelete'),
                )
              : h('span'),
            h(
              'div',
              { className: 'gb-modal-foot-right' },
              h('button', { type: 'button', className: 'gb-ghost-btn', onClick: requestClose, disabled: busy }, t('cancel')),
              h(
                'button',
                { type: 'button', className: 'gb-primary-btn', onClick: submit, disabled: busy },
                busy ? h(Spinner, { size: 12 }) : h(Icon, { name: 'check', size: 13 }),
                busy ? t('groupSaving') : isNew ? t('groupCreate') : t('groupSave'),
              ),
            ),
          ),
        ),
      )
    }

    function HistoryContext({ messages, targetId, botName, onClose, t }) {
      const modalRef = useFocusTrap()
      useEffect(() => {
        modalRef.current?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: 'center' })
      }, [targetId])
      return h('div', { className: 'gb-modal-backdrop', onClick: (event) => {
        if (event.target === event.currentTarget) onClose()
      } }, h('section', {
        className: 'gb-overview', role: 'dialog', 'aria-label': t('historyContext'), 'aria-modal': true, ref: modalRef,
        onKeyDown: (event) => { event.stopPropagation(); if (event.key === 'Escape') onClose() },
      },
        h('div', { className: 'gb-overview-top' },
          h('h2', null, t('historyContext')),
          h('button', { type: 'button', className: 'gb-icon-btn', onClick: onClose, 'aria-label': t('close') },
            h(Icon, { name: 'close', size: 16 }))),
        h('div', { className: 'gb-context-list', tabIndex: 0 }, messages.map((row) =>
          h('article', { key: row.id, 'aria-current': row.id === targetId },
            h('strong', null, row.kind === 'user' ? t('replyYou') : row.name || botName),
            h('time', null, new Date(row.time).toLocaleString()),
            h('p', null, row.text)))),
      ))
    }

    function QuotaMeter({ quota, t, compact = false }) {
      if (!quota?.limit) return null
      const used = Math.max(0, Number(quota.tokens) || 0)
      const ratio = used / quota.limit
      const label = used.toLocaleString() + ' / ' + quota.limit.toLocaleString() + ' tokens'
      const tone = ratio >= 1 ? ' is-full' : ratio >= 0.8 ? ' is-high' : ''
      return h('span', { className: 'gb-quota' + tone, title: label + ' · ' + t('overviewResetTime') },
        h('span', { className: 'gb-quota-caption' },
          h('span', null, t('overviewDaily')),
          h('span', { className: 'gb-quota-used' }, compact ? formatTokens(used) + ' / ' + formatTokens(quota.limit) : label),
          h('strong', null, Math.floor(ratio * 100) + '%'),
        ),
        h('span', { className: 'gb-quota-line' },
          h('span', { style: { width: Math.min(100, ratio * 100) + '%' } }),
        ),
      )
    }

    const actionStates = new Set(['approval', 'question', 'resume', 'failed', 'aborted', 'review'])
    const taskPriority = (item) => {
      if (item.status === 'approval' || item.status === 'question') return 0
      if (item.running) return 1
      if (actionStates.has(item.status)) return 2
      return 3
    }

    function TaskOverview({ activeId, draftIds, onOpen, onClose, t }) {
      const modalRef = useFocusTrap()
      const searchRef = useRef(null)
      const [data, setData] = useState(null)
      const [error, setError] = useState('')
      const [retry, setRetry] = useState(0)
      const [query, setQuery] = useState('')
      const [filter, setFilter] = useState('All')
      useEffect(() => { searchRef.current?.focus() }, [])
      useEffect(() => {
        const controller = new AbortController()
        let timer
        const refresh = async () => {
          if (!document.hidden) {
            try {
              const result = await apiRequest('/overview', { signal: controller.signal })
              if (controller.signal.aborted) return
              setData(result)
              setError('')
            } catch (failure) {
              if (controller.signal.aborted) return
              setError(failure.message)
            }
          }
          if (!controller.signal.aborted) timer = setTimeout(refresh, 5000)
        }
        refresh()
        return () => {
          clearTimeout(timer)
          controller.abort()
        }
      }, [retry])
      const needle = query.trim().toLocaleLowerCase()
      const tasks = (data?.threads || []).filter((row) =>
        !needle || [row.title || t('untitled'), ...row.owners].some((text) => text.toLocaleLowerCase().includes(needle)),
      )
      const filters = {
        All: (row) => !row.archived,
        Action: (row) => !row.archived && actionStates.has(row.status),
        Running: (row) => !row.archived && row.running,
        Drafts: (row) => draftIds.has(row.id),
        Archived: (row) => row.archived,
      }
      const rows = tasks.filter(filters[filter]).sort((a, b) => taskPriority(a) - taskPriority(b) || b.updatedAt - a.updatedAt)
      const open = (task) => {
        onClose()
        onOpen(task.id)
      }
      const onKeyDown = (event) => {
        if (event.isComposing || event.nativeEvent?.isComposing) return
        event.stopPropagation()
        if (event.key === 'Escape') onClose()
        if (event.target === searchRef.current && event.key === 'Enter' && rows.length) {
          event.preventDefault()
          open(rows[0])
        }
      }
      return h('div', {
        className: 'gb-modal-backdrop gb-overview-backdrop',
        onClick: (event) => { if (event.target === event.currentTarget) onClose() },
      }, h('section', {
        ref: modalRef, role: 'dialog', 'aria-modal': true, 'aria-label': t('overview'),
        className: 'gb-overview', onKeyDown,
      },
        h('div', { className: 'gb-overview-top' },
          h(Icon, { name: 'activity', size: 20 }),
          h('h2', null, t('overview')),
          h('button', { type: 'button', className: 'gb-icon-btn', onClick: onClose, 'aria-label': t('close') },
            h(Icon, { name: 'close', size: 17 })),
        ),
        h('label', { className: 'gb-overview-search' },
          h(Icon, { name: 'search', size: 16 }),
          h('input', { ref: searchRef, type: 'search', value: query, placeholder: t('overviewFind'),
            'aria-label': t('overviewFind'), onChange: (event) => setQuery(event.target.value) }),
        ),
        h('div', { className: 'gb-overview-filters' },
          Object.entries(filters).map(([key, test]) =>
            h('button', { key, type: 'button', 'aria-pressed': filter === key, onClick: () => setFilter(key) },
              t('overview' + key), h('span', null, tasks.filter(test).length)))),
        error ? h('div', { role: 'alert', className: 'gb-overview-alert' },
          t('overviewError') + ' · ' + error,
          h('button', { type: 'button', className: 'gb-small-btn', onClick: () => {
            searchRef.current?.focus()
            setRetry((value) => value + 1)
          } }, t('retry')),
        ) : null,
        h('div', { className: 'gb-overview-list', key: filter + ':' + needle },
          !data && !error ? h(Spinner, { size: 18 }) : null,
          data && !rows.length ? h('div', { className: 'gb-overview-empty' }, t('overviewNone'),
            h('button', { type: 'button', className: 'gb-small-btn', onClick: () => { setQuery(''); setFilter('All') } }, t('overviewReset')),
          ) : null,
          rows.map((row) => {
            const current = row.id === activeId
            const status = t('overview' + row.status[0].toUpperCase() + row.status.slice(1))
            const owners = row.owners.join(' · ')
            return h('button', {
              type: 'button', key: row.id, className: 'gb-overview-row', 'aria-current': current,
              onClick: () => open(row), title: [row.title || t('untitled'), owners].join(' · '),
            },
              h('span', { className: 'gb-overview-avatar', 'aria-hidden': true }, row.emoji || '◉'),
              h('span', { className: 'gb-overview-detail' },
                h('strong', null, row.title || t('untitled')),
                h('span', null,
                  current ? h('b', null, t('overviewCurrent')) : null,
                  draftIds.has(row.id) ? h('b', { className: 'gb-draft-flag' }, t('overviewDraft')) : null,
                  row.archived ? t('overviewArchived') + ' · ' : null,
                  row.kind === 'group' ? t('group') + ' · ' : null, owners,
                ),
              ),
              h('span', { className: 'gb-overview-status is-' + row.status }, status),
              h('time', null, formatRelative(row.updatedAt, t)),
              h(Icon, { name: 'chevronRight', size: 14 }),
            )
          }),
        ),
        data ? h('div', { className: 'gb-overview-foot' }, h(QuotaMeter, { quota: data.quota, t }),
          h('span', null, t('overviewResetTime'))) : null,
      ))
    }

    function Sidebar({
      bot,
      quota,
      offline,
      draftIds,
      onOverview,
      bots,
      activeBotId,
      onSelectBot,
      onNewBot,
      onEditBot,
      onNewGroup,
      onTeam,
      onPin,
      onReorder,
      roster,
      threads,
      activeId,
      onSelect,
      onNew,
      onDelete,
      onMemory,
      onGuide,
      onClose,
      t,
      open,
    }) {
      const botList = Array.isArray(bots) ? bots : []
      const runningBots = new Set(
        (Array.isArray(roster) ? roster : []).filter((member) => member.running).map((member) => member.id),
      )
      const [botsOpen, setBotsOpen] = useState(false)
      const active = botList.find((item) => item.id === activeBotId) || bot
      const [showArchived, setShowArchived] = useState(false)
      const [dragId, setDragId] = useState(null)
      const archivedCount = threads.filter((thread) => thread.archived).length
      const visibleThreads = threads.filter((thread) => showArchived || !thread.archived)
      return h(
        'aside',
        { className: `gb-rail${open ? ' is-open' : ''}`, 'aria-label': t('panel') },
        h(
          'div',
          { className: 'gb-brand' },
          h(Orb, { size: 38 }),
          h('span', { className: 'gb-brand-name' }, 'DSH Bot'),
          h(
            'button',
            { type: 'button', className: 'gb-icon-btn gb-rail-close', onClick: onClose, 'aria-label': t('close') },
            h(Icon, { name: 'close', size: 16 }),
          ),
        ),
        h('div', { className: 'gb-bot-switch' },
          h('button', {
            type: 'button', className: 'gb-bot-current', onClick: () => setBotsOpen(!botsOpen),
            title: t('bots'), 'aria-expanded': botsOpen,
          },
            h('span', { className: 'gb-bot-avatar' }, active?.emoji || '◉'),
            h('span', { className: 'gb-bot-id' },
              h('strong', null, active?.name || t('bots')),
              h('span', { className: 'gb-presence' },
                h(StatusDot, { running: !offline, idle: offline }),
                h('span', null, offline ? t('offline') : t('online')),
              ),
            ),
            h(Icon, { name: 'chevronDown', size: 15 }),
          ),
          h(
            'button',
            { type: 'button', className: 'gb-bot-add', onClick: onNewBot, title: t('newBot'), 'aria-label': t('newBot') },
            h(Icon, { name: 'plus', size: 17 }),
          ),
          h(
            'button',
            { type: 'button', className: 'gb-bot-edit', onClick: () => onEditBot?.(bot), title: t('editBot'), 'aria-label': t('editBot') },
            h(Icon, { name: 'pencil', size: 16 }),
          ),
        ),
        botsOpen && h('div', { className: 'gb-bot-strip', role: 'group', 'aria-label': t('bots') },
          botList.map((item) => h('button', {
            key: item.id, type: 'button', className: 'gb-bot-chip',
            'aria-pressed': item.id === activeBotId, title: item.tagline || item.name,
            onClick: () => {
              setBotsOpen(false)
              if (item.id !== activeBotId) onSelectBot?.(item.id)
            },
          },
            h('span', null, item.emoji || '◉'),
            h('span', { className: 'gb-bot-label' }, item.name),
            runningBots.has(item.id) && h('span', { className: 'gb-signal', title: t('taskRunning') }),
            item.id === activeBotId && h(Icon, { name: 'check', size: 16 }),
          )),
        ),
        h(
          'button',
          { type: 'button', className: 'gb-new-btn', onClick: onNew },
          h(Icon, { name: 'plus', size: 16 }),
          h('span', null, t('newTask')),
          h('span', { className: 'gb-new-kbd' }, 'Ctrl N'),
        ),
        h('button', {
          type: 'button', className: 'gb-overview-entry', onClick: onOverview,
          'aria-label': t('overviewOpen'), 'aria-haspopup': 'dialog',
        },
          h('span', { className: 'gb-overview-heading' },
            h(Icon, { name: 'activity', size: 15 }), t('overview'),
            h(Icon, { name: 'chevronRight', size: 14 }),
          ),
          h(QuotaMeter, { quota, t, compact: true }),
        ),
        h(
          'div',
          { className: 'gb-section-label' },
          h('span', null, t('tasks')),
          h('span', { className: 'gb-section-count' }, visibleThreads.length),
          h(
            'button',
            { type: 'button', className: 'gb-section-action', onClick: onNewGroup, title: t('newGroup') },
            h(Icon, { name: 'plus', size: 11 }),
            h('span', null, t('group')),
          ),
        ),
        h(
          'div',
          { className: 'gb-thread-list', role: 'list' },
          visibleThreads.length === 0
            ? h('div', { className: 'gb-thread-empty' }, t('noTasks'))
            : visibleThreads.map((thread) =>
                h(
                  'div',
                  {
                    key: thread.id,
                    className: `gb-thread${thread.id === activeId ? ' is-active' : ''}${thread.running ? ' is-running' : ''}${dragId === thread.id ? ' is-dragging' : ''}`,
                    role: 'listitem',
                    draggable: thread.pinned === true,
                    onDragStart: (event) => {
                      if (!thread.pinned) return
                      setDragId(thread.id)
                      event.dataTransfer.effectAllowed = 'move'
                      event.dataTransfer.setData('text/plain', thread.id)
                    },
                    onDragOver: (event) => {
                      if (dragId && thread.pinned) event.preventDefault()
                    },
                    onDrop: (event) => {
                      event.preventDefault()
                      if (!dragId || !thread.pinned || dragId === thread.id) {
                        setDragId(null)
                        return
                      }
                      const ids = visibleThreads.filter((item) => item.pinned).map((item) => item.id)
                      const from = ids.indexOf(dragId)
                      const to = ids.indexOf(thread.id)
                      if (from < 0 || to < 0) {
                        setDragId(null)
                        return
                      }
                      ids.splice(to, 0, ids.splice(from, 1)[0])
                      onReorder?.(ids)
                      setDragId(null)
                    },
                    onDragEnd: () => setDragId(null),
                  },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'gb-thread-main',
                      onClick: () => onSelect(thread.id),
                      title: thread.title,
                    },
                    h(
                      'span',
                      { className: 'gb-thread-icon' },
                      thread.running
                        ? h(Spinner, { size: 13 })
                        : thread.kind === 'group' && thread.emoji
                          ? thread.emoji
                          : h(Icon, {
                              name: thread.kind === 'group' ? 'agents' : thread.kind === 'routine' ? 'clock' : 'message',
                              size: 17,
                            }),
                    ),
                    h(
                      'span',
                      { className: 'gb-thread-text' },
                      h(
                        'span',
                        { className: 'gb-thread-title' },
                        thread.kind === 'routine' ? `${t('taskRoutine')} · ` : '',
                        thread.title || (thread.kind === 'group' ? t('newGroup') : t('untitled')),
                      ),
                      h(
                        'span',
                        { className: 'gb-thread-meta' },
                        draftIds.has(thread.id) ? h('b', { className: 'gb-draft-flag' }, t('overviewDraft')) : null,
                        thread.running
                          ? t('taskRunning')
                          : thread.kind === 'group'
                            ? `${t('groupMembersCount', { n: (thread.members || []).length })} · ${formatRelative(thread.updatedAt, t)}`
                            : formatRelative(thread.updatedAt, t),
                        h(
                          'span',
                          { className: `gb-thread-difficulty is-${thread.difficulty || 'standard'}` },
                          t(thread.difficulty === 'simple' ? 'difficultySimple' : thread.difficulty === 'hard' ? 'difficultyHard' : 'difficultyStandard'),
                        ),
                      ),
                    ),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: `gb-thread-pin${thread.pinned ? ' is-pinned' : ''}`,
                      onClick: (event) => {
                        event.stopPropagation()
                        onPin?.(thread)
                      },
                      title: thread.pinned ? t('unpin') : t('pin'),
                      'aria-label': thread.pinned ? t('unpin') : t('pin'),
                    },
                    thread.pinned ? '★' : '☆',
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'gb-thread-delete',
                      onClick: (event) => {
                        event.stopPropagation()
                        onDelete(thread)
                      },
                      title: t('delete'),
                      'aria-label': t('delete'),
                    },
                    h(Icon, { name: 'trash', size: 13 }),
                  ),
                ),
              ),
        ),
        archivedCount > 0
          ? h(
              'button',
              {
                type: 'button',
                className: 'gb-thread-archived-toggle',
                onClick: () => setShowArchived((value) => !value),
              },
              showArchived ? t('hideArchived') : t('showArchived', { n: archivedCount }),
            )
          : null,
        h('div', { className: 'gb-rail-grow' }),
        h(
          'div',
          { className: 'gb-rail-foot' },
          h(
            'button',
            { type: 'button', className: 'gb-rail-foot-btn', onClick: onTeam },
            h(Icon, { name: 'agents', size: 15 }),
            h('span', null, t('teamTemplate')),
          ),
          h(
            'button',
            { type: 'button', className: 'gb-rail-foot-btn', onClick: onMemory },
            h(Icon, { name: 'brain', size: 15 }),
            h('span', null, t('memory')),
          ),
          h(
            'button',
            { type: 'button', className: 'gb-rail-foot-btn', onClick: onGuide },
            h(Icon, { name: 'help', size: 15 }),
            h('span', null, t('guideOpen')),
          ),
          h('div', { className: 'gb-host-line' },
            h(Icon, { name: 'computer', size: 15 }),
            h('span', null, bot?.host || t('localAccess')),
            bot?.platform && h('span', null, bot.platform),
          ),
        ),
      )
    }

    function GuideModal({ step, onStep, onClose, onCreate, onAdd, t }) {
      const modalRef = useFocusTrap()
      const steps = [
        {
          title: t('guideStep1Title'),
          body: t('guideStep1Body'),
          bullets: [t('guideStep1Bullet1'), t('guideStep1Bullet2')],
          action: { label: t('guideStartTask'), onClick: onCreate },
        },
        {
          title: t('guideStep2Title'),
          body: t('guideStep2Body'),
          bullets: [t('guideStep2Bullet1'), t('guideStep2Bullet2')],
          action: { label: t('guideAddSpecialist'), onClick: onAdd },
        },
        {
          title: t('guideStep3Title'),
          body: t('guideStep3Body'),
          bullets: [t('guideStep3Bullet1'), t('guideStep3Bullet2'), t('guideStep3Bullet3')],
        },
        {
          title: t('guideStep4Title'),
          body: t('guideStep4Body'),
          bullets: [t('guideStep4Bullet1'), t('guideStep4Bullet2'), t('guideStep4Bullet3')],
        },
      ]
      const current = steps[Math.min(step, steps.length - 1)]
      return h(
        'div',
        {
          className: 'gb-guide-backdrop', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('guideTitle'),
          onClick: onClose, onKeyDown: (event) => {
            if (event.key === 'Escape') { event.stopPropagation(); onClose() }
          },
        },
        h(
          'div',
          { ref: modalRef, className: 'gb-guide', onClick: (event) => event.stopPropagation() },
          h(
            'div',
            { className: 'gb-guide-head' },
            h(Orb, { size: 42 }),
            h(
              'div',
              { className: 'gb-guide-headings' },
              h('span', { className: 'gb-guide-kicker' }, t('guideKicker')),
              h('h2', null, t('guideTitle')),
            ),
            h(
              'button',
              { type: 'button', className: 'gb-icon-btn', onClick: onClose, 'aria-label': t('close') },
              h(Icon, { name: 'close', size: 14 }),
            ),
          ),
          h(
            'div',
            { className: 'gb-guide-progress' },
            steps.map((item, index) =>
              h(
                'button',
                {
                  key: item.title,
                  type: 'button',
                  className: `gb-guide-dot${index === step ? ' is-active' : ''}${index < step ? ' is-done' : ''}`,
                  onClick: () => onStep(index),
                  'aria-label': item.title,
                  'aria-current': step === index ? 'step' : undefined,
                },
                index < step ? h(Icon, { name: 'check', size: 15 }) : String(index + 1),
              ),
            ),
          ),
          h(
            'div',
            { className: 'gb-guide-body' },
            h('span', { className: 'gb-guide-step' }, `${String(step + 1).padStart(2, '0')} / ${String(steps.length).padStart(2, '0')}`),
            h('h3', null, current.title),
            h('p', null, current.body),
            h(
              'ul',
              { className: 'gb-guide-list' },
              current.bullets.map((item) => h('li', { key: item }, h(Icon, { name: 'check', size: 12 }), h('span', null, item))),
            ),
            current.action
              ? h(
                  'button',
                  {
                    type: 'button',
                    className: 'gb-guide-action',
                    onClick: current.action.onClick,
                  },
                  current.action.label,
                  h(Icon, { name: 'chevronRight', size: 13 }),
                )
              : null,
          ),
          h(
            'div',
            { className: 'gb-guide-foot' },
            h('button', { type: 'button', className: 'gb-small-btn', onClick: onClose }, t('guideSkip')),
            h('div', { className: 'gb-guide-foot-right' },
              step > 0
                ? h('button', { type: 'button', className: 'gb-small-btn', onClick: () => onStep(step - 1) }, t('guidePrev'))
                : null,
              h(
                'button',
                {
                  type: 'button',
                  className: 'gb-small-btn is-primary',
                  onClick: step >= steps.length - 1 ? onClose : () => onStep(step + 1),
                },
                step >= steps.length - 1 ? t('guideDone') : t('guideNext'),
              ),
            ),
          ),
        ),
      )
    }

    function cleanProblemReason(value) {
      const source = String(value || '').replace(/\s*附件[：:][\s\S]*$/, '')
      const lines = source.split('\n')
      const kept = []
      let skipAttachments = false
      for (const line of lines) {
        if (/^\s*附件[：:]\s*$/.test(line)) {
          skipAttachments = true
          continue
        }
        if (skipAttachments && /^\s*[-*]\s*\[[^\]]+\]\(<[^>]+>\)\s*$/.test(line)) continue
        if (skipAttachments && !line.trim()) continue
        skipAttachments = false
        kept.push(line)
      }
      return kept.join('\n').trim()
    }

    function Toast({ message, onClose, t }) {
      useEffect(() => {
        const onKey = (event) => {
          if (event.key === 'Escape') onClose?.()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [onClose])
      return h(
        'div',
        { className: 'gb-toast', role: 'status', 'aria-live': 'polite' },
        h(Icon, { name: 'spark', size: 14 }),
        h('span', { className: 'gb-toast-text' }, message),
        h(
          'button',
          {
            type: 'button',
            className: 'gb-toast-close',
            onClick: onClose,
            'aria-label': t('close'),
            title: t('close'),
          },
          h(Icon, { name: 'close', size: 12 }),
        ),
      )
    }

    function ProblemCard({ reason, items, t, onRetry, onRephrase, onCopy }) {
      const tried = [...(items || [])]
        .reverse()
        .filter((item) => item.kind === 'activity')
        .slice(0, 3)
        .map((item) => toolIntent(item, t))
        .filter(Boolean)
      const visibleReason = cleanProblemReason(reason) || t('problemUnknown')
      return h(
        'div',
        { className: 'gb-problem' },
        h('div', { className: 'gb-problem-icon' }, h(Icon, { name: 'alert', size: 16 })),
        h(
          'div',
          { className: 'gb-problem-body' },
          h('div', { className: 'gb-problem-title' }, t('problemTitle')),
          h('p', { className: 'gb-problem-reason' }, visibleReason),
          tried.length ? h('div', { className: 'gb-problem-tried' }, `${t('problemTried')}：${tried.join(' · ')}`) : null,
          h(
            'div',
            { className: 'gb-problem-actions' },
            h('button', { type: 'button', className: 'gb-small-btn', onClick: onRetry }, t('problemRetry')),
            h('button', { type: 'button', className: 'gb-small-btn', onClick: onRephrase }, t('problemRephrase')),
            h('button', { type: 'button', className: 'gb-small-btn', onClick: onCopy }, t('problemCopy')),
          ),
          reason
            ? h(
                'details',
                { className: 'gb-problem-details' },
                h('summary', null, t('problemDetails')),
                h('pre', null, String(visibleReason)),
              )
            : null,
        ),
      )
    }

    function ReplayModal({ items, t, onClose }) {
      const timeline = (Array.isArray(items) ? items : [])
        .filter((item) => (item.kind === 'user' || item.kind === 'assistant') && String(item.text || '').trim())
        .slice(-120)
      const [index, setIndex] = useState(0)
      const [playing, setPlaying] = useState(true)
      useEffect(() => {
        const onKey = (event) => {
          if (event.key === 'Escape') onClose?.()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [onClose])
      useEffect(() => {
        if (!playing || timeline.length < 2) return undefined
        const timer = setInterval(() => {
          setIndex((value) => {
            if (value >= timeline.length - 1) {
              setPlaying(false)
              return value
            }
            return value + 1
          })
        }, 1800)
        return () => clearInterval(timer)
      }, [playing, timeline.length])
      const current = timeline[index]
      return h(
        'div',
        { className: 'gb-modal-backdrop', onClick: onClose },
        h(
          'div',
          {
            className: 'gb-modal gb-replay',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-label': t('replayTitle'),
            onClick: (event) => event.stopPropagation(),
          },
          h(
            'div',
            { className: 'gb-modal-head' },
            h('div', null, h('div', { className: 'gb-modal-title' }, t('replayTitle')), h('div', { className: 'gb-modal-sub' }, `${index + 1} / ${timeline.length}`)),
            h('button', { type: 'button', className: 'gb-icon-btn', onClick: onClose, 'aria-label': t('close') }, h(Icon, { name: 'close', size: 15 })),
          ),
          h(
            'div',
            { className: 'gb-replay-body' },
            !current
              ? h('div', { className: 'gb-replay-empty' }, t('replayEmpty'))
              : h(
                  'div',
                  { className: 'gb-replay-item' },
                  h('div', { className: `gb-replay-author${current.kind === 'user' ? ' is-user' : ''}` }, current.kind === 'user' ? t('replyYou') : current.speaker?.name || t('replayBot')),
                  h('div', { className: 'gb-replay-text' }, current.text),
                ),
          ),
          h(
            'div',
            { className: 'gb-replay-controls' },
            h(
              'button',
              {
                type: 'button',
                className: 'gb-small-btn',
                onClick: () => {
                  if (index >= timeline.length - 1) setIndex(0)
                  setPlaying((value) => !value)
                },
              },
              playing ? t('replayPause') : t('replayPlay'),
            ),
            h('input', {
              type: 'range',
              min: 0,
              max: Math.max(0, timeline.length - 1),
              value: Math.min(index, Math.max(0, timeline.length - 1)),
              onChange: (event) => setIndex(Number(event.target.value)),
              'aria-label': t('replayStep'),
            }),
            h('button', { type: 'button', className: 'gb-small-btn', onClick: onClose }, t('close')),
          ),
        ),
      )
    }

    function TopBar({ thread, model, running, channel, onManage, onRename, onSearch, onExport, onPins, onReplay, onToggleRail, onReset, archived, onArchive, theme, onTheme, t }) {
      const difficulty = ['simple', 'standard', 'hard'].includes(thread?.difficulty) ? thread.difficulty : 'standard'
      const difficultyKey = `difficulty${difficulty.charAt(0).toUpperCase()}${difficulty.slice(1)}`
      const members = channel?.members || []
      const [editing, setEditing] = useState(false)
      const [draft, setDraft] = useState('')
      const [popup, setPopup] = useState(null)
      const toolbarRef = useRef(null)
      const themeOpen = popup === 'theme'
      const dismiss = () => {
        toolbarRef.current?.querySelector('[aria-expanded="true"]')?.focus()
        setPopup(null)
      }
      const themeOptions = [
        { id: 'dark', label: 'themeDark', hint: 'themeDarkHint' },
        { id: 'warm', label: 'themeWarm', hint: 'themeWarmHint' },
        { id: 'ink', label: 'themeInk', hint: 'themeInkHint' },
        { id: 'aurora', label: 'themeAurora', hint: 'themeMistHint' },
        { id: 'ember', label: 'themeEmber', hint: 'themeClayHint' },
      ]
      const currentTheme = themeOptions.find((item) => item.id === theme) || themeOptions[0]
      useEffect(() => {
        if (!popup) return undefined
        const close = (event) => {
          if (event.type === 'keydown') {
            if (event.key === 'Escape') dismiss()
          } else if (!toolbarRef.current?.contains(event.target) || !event.target?.closest?.(popup === 'theme' ? '.gb-theme-picker' : '.gb-more')) {
            setPopup(null)
          }
        }
        window.addEventListener('keydown', close)
        window.addEventListener('pointerdown', close)
        window.addEventListener('focusin', close)
        return () => {
          window.removeEventListener('keydown', close)
          window.removeEventListener('pointerdown', close)
          window.removeEventListener('focusin', close)
        }
      }, [popup])
      const title = channel ? `${channel.emoji || '◈'} ${channel.name}` : thread?.title || t('untitled')
      const beginRename = () => {
        setDraft(thread?.title || channel?.name || '')
        setEditing(true)
      }
      const commitRename = () => {
        const value = draft.trim()
        setEditing(false)
        if (value && value !== (thread?.title || '')) onRename?.(value)
      }
      return h(
        'header',
        { className: 'gb-topbar' },
        h('button', {
          type: 'button', className: 'gb-icon-btn gb-rail-toggle', onClick: onToggleRail,
          title: t('tasks'), 'aria-label': t('tasks'),
        }, h(Icon, { name: 'rail', size: 19 })),
        h(
          'div',
          { className: 'gb-topbar-left' },
          h(
            'div',
            { className: 'gb-topbar-title' },
            editing
              ? h('input', {
                  className: 'gb-topbar-input',
                  autoFocus: true,
                  value: draft,
                  maxLength: 80,
                  onChange: (event) => setDraft(event.target.value),
                  onKeyDown: (event) => {
                    if (event.key === 'Enter') commitRename()
                    if (event.key === 'Escape') setEditing(false)
                  },
                  onBlur: commitRename,
                })
              : h(
                  'div',
                  { className: 'gb-topbar-name', onDoubleClick: beginRename, title: t('renameHint') },
                  title,
                ),
            h(
              'div',
              { className: 'gb-topbar-status' },
              h(StatusDot, { running }),
              h('span', null, running ? t('taskRunning') : t('taskIdle')),
              h('span', { className: 'gb-sep' }, '·'),
              channel
                ? h('span', null, t('groupMembersCount', { n: members.length }))
                : h('span', { className: 'gb-mono' }, model || t('modelAuto')),
              h('span', { className: `gb-difficulty-pill is-${difficulty}`, title: t('difficulty') }, t(difficultyKey)),
            ),
          ),
          channel
            ? h(
                'div',
                { className: 'gb-topbar-members' },
                members.map((member) =>
                  h(
                    'span',
                    { key: member.id, className: `gb-topbar-member${member.running ? ' is-running' : ''}` },
                    h('i', null, member.emoji || '◉'),
                    member.name,
                  ),
                ),
                onManage
                  ? h(
                      'button',
                      { type: 'button', className: 'gb-topbar-manage', onClick: onManage, title: t('editGroup') },
                      h(Icon, { name: 'pencil', size: 11 }),
                      h('span', null, t('editGroup')),
                    )
                  : null,
              )
            : null,
        ),
        h(
          'div',
          { className: 'gb-topbar-meta', ref: toolbarRef },
          onSearch && h('button', {
            type: 'button', className: 'gb-icon-btn', title: t('searchTitle'), 'aria-label': t('searchTitle'),
            onClick: () => { setPopup(null); onSearch() },
          }, h(Icon, { name: 'search', size: 18 })),
          h(
            'div',
            { className: 'gb-theme-picker' },
            h(
              'button',
              {
                type: 'button',
                className: 'gb-theme-trigger',
                onClick: () => setPopup(themeOpen ? null : 'theme'),
                'aria-haspopup': 'listbox',
                'aria-expanded': themeOpen,
                'aria-label': t('theme') + ' · ' + t(currentTheme.label),
                title: t('theme') + ' · ' + t(currentTheme.label),
              },
              h('span', { className: `gb-theme-swatch is-${theme}` }),
              h('span', { className: 'gb-theme-label' }, t(currentTheme.label)),
              h(Icon, { name: 'chevronDown', size: 13 }),
            ),
            themeOpen
              ? h(
                  'div',
                  {
                    className: 'gb-theme-pop', role: 'listbox', 'aria-label': t('theme'),
                    onKeyDown: (event) => {
                      const options = [...event.currentTarget.querySelectorAll('[role="option"]')]
                      const index = options.indexOf(event.target)
                      const target = { ArrowUp: index - 1, ArrowDown: index + 1, Home: 0, End: options.length - 1 }[event.key]
                      if (!Number.isInteger(target)) return
                      event.preventDefault()
                      options[(target + options.length) % options.length]?.focus()
                    },
                  },
                  h('div', { className: 'gb-theme-pop-head', role: 'presentation' }, t('theme')),
                  themeOptions.map((option) =>
                    h(
                      'button',
                      {
                        key: option.id,
                        type: 'button',
                        role: 'option',
                        'aria-selected': theme === option.id,
                        autoFocus: theme === option.id,
                        'aria-label': t(option.label),
                        title: t(option.hint),
                        className: `gb-theme-option${theme === option.id ? ' is-active' : ''}`,
                        onClick: () => {
                          onTheme?.(option.id)
                          dismiss()
                        },
                      },
                      h('span', { className: `gb-theme-swatch is-${option.id}` }),
                      h(
                        'span',
                        { className: 'gb-theme-option-text' },
                        h('strong', null, t(option.label)),
                        h('small', null, t(option.hint)),
                      ),
                      theme === option.id ? h(Icon, { name: 'check', size: 12 }) : null,
                    ),
                  ),
                )
              : null,
          ),
          h('div', { className: 'gb-more' },
            h('button', {
              type: 'button', className: 'gb-icon-btn gb-more-trigger',
              'aria-label': t('moreActions'), title: t('moreActions'), 'aria-expanded': popup === 'more',
              onClick: () => setPopup(popup === 'more' ? null : 'more'),
            }, h(Icon, { name: 'dots', size: 20, strokeWidth: 3 })),
            popup === 'more' && h('div', { className: 'gb-more-pop' },
              [
                ['pencil', 'rename', beginRename],
                ['pin', 'pinsTitle', onPins],
                ['play', 'replay', onReplay],
                ['arrowDown', 'exportThread', onExport],
                ['archive', archived ? 'unarchive' : 'archive', onArchive && (() => onArchive(!archived))],
                ['refresh', 'reset', onReset],
              ].map(([icon, label, action]) => action && h('button', {
                key: label, type: 'button', onClick: () => { dismiss(); action() },
              }, h(Icon, { name: icon, size: 17 }), t(label))),
            ),
          ),
        ),
      )
    }

    function Composer({
      value,
      onChange,
      onInsert,
      onSend,
      onStop,
      running,
      stopping,
      admin,
      t,
      inputRef,
      sendMode,
      onToggleComputer,
      desktop,
      desktopOpen,
      onToggleVoice,
      voice,
      attachments,
      onUpload,
      onRemoveAttachment,
      uploading,
      sending,
      onDictate,
      dictating,
      dictationAvailable,
      members,
      quote,
      onClearQuote,
      difficulty,
      onDifficulty,
      paths,
    }) {
      const [dragging, setDragging] = useState(false)
      const [templatesOpen, setTemplatesOpen] = useState(false)
      const fileRef = useRef(null)
      const desktopLabel = desktop
        ? t('desktop') + (desktop.mode !== 'auto' ? ' · ' + t('desktop_' + desktop.mode) : '')
        : t('computer')
      const desktopProgress = running && desktop?.report?.actions > 0 && !desktop.previous
        ? t('desktopLive', { checked: desktop.report.rechecked, total: desktop.report.actions })
        : null
      const attached = Array.isArray(attachments) ? attachments : []
      const memberList = Array.isArray(members) ? members : []
      const mentionMatch = memberList.length ? /(^|\s)@([^\s@]*)$/.exec(String(value || '')) : null
      const mentionQuery = mentionMatch ? mentionMatch[2].toLowerCase() : ''
      const mentionOptions = mentionMatch
        ? memberList.filter((member) => String(member.name || '').toLowerCase().includes(mentionQuery)).slice(0, 6)
        : []
      const pickMention = (member) => {
        const match = /(^|\s)@([^\s@]*)$/.exec(String(value || ''))
        if (!match || !member) return
        const prefix = String(value || '').slice(0, match.index) + (match[1] || '')
        onInsert(`${prefix}@${member.name} `)
      }
      const templates = [
        ...(desktop ? [{ title: 'templateDesktop', prompt: 'templateDesktopPrompt', icon: 'computer' }] : []),
        { title: 'templateHomework', prompt: 'templateHomeworkPrompt', icon: 'computer' },
        { title: 'templateRead', prompt: 'templateReadPrompt', icon: 'search' },
        { title: 'templateCleanup', prompt: 'templateCleanupPrompt', icon: 'trash' },
        { title: 'templateReview', prompt: 'templateReviewPrompt', icon: 'activity' },
        { title: 'templateResearch', prompt: 'templateResearchPrompt', icon: 'search' },
        { title: 'templateWorkbench', prompt: 'templateWorkbenchPrompt', icon: 'computer' },
        { title: 'templateOcr', prompt: 'templateOcrPrompt', icon: 'file' },
        { title: 'templateCheckup', prompt: 'templateCheckupPrompt', icon: 'activity' },
        { title: 'templatePpt', prompt: 'templatePptPrompt', icon: 'file' },
        { title: 'templateDoc', prompt: 'templateDocPrompt', icon: 'file' },
        { title: 'templateSheet', prompt: 'templateSheetPrompt', icon: 'activity' },
        { title: 'templateGame', prompt: 'templateGamePrompt', icon: 'play' },
        { title: 'templateMusic', prompt: 'templateMusicPrompt', icon: 'speaker' },
        { title: 'templateVocational', prompt: 'templateVocationalPrompt', icon: 'computer' },
      ]
      const difficultyOptions = [
        { id: 'simple', label: 'difficultySimple' },
        { id: 'standard', label: 'difficultyStandard' },
        { id: 'hard', label: 'difficultyHard' },
      ]
      const applyTemplate = (template) => {
        const base = String(value || '').trim()
        let text = t(template.prompt)
        if (paths?.python) {
          text = text.replace(/\bpython\s+(?=scripts\/)/g, `"${paths.python}" `)
        }
        if (paths?.scripts) {
          text = text.replace(/scripts\/(?=(?:course|studio|edge|computer|ocr|sandbox|memory_search)\.py)/g, '')
          text = text.replace(/\b(course|studio|edge|computer|ocr|sandbox|memory_search)\.py\b/g, (name) => `"${paths.scripts}\\${name}"`)
        }
        onInsert(base ? `${base}\n${text}` : text)
        setTemplatesOpen(false)
      }
      useEffect(() => {
        if (!templatesOpen) return undefined
        const close = (event) => {
          if (event.key === 'Escape') {
            setTemplatesOpen(false)
            return
          }
          if (event.type === 'pointerdown' && !event.target?.closest?.('.gb-template-menu, .gb-template-toggle')) {
            setTemplatesOpen(false)
          }
        }
        window.addEventListener('keydown', close)
        window.addEventListener('pointerdown', close)
        return () => {
          window.removeEventListener('keydown', close)
          window.removeEventListener('pointerdown', close)
        }
      }, [templatesOpen])
      const submit = () => {
        if (uploading || sending) return
        const text = String(value || '').trim()
        if (text || attached.length > 0) onSend(text, attached, difficulty)
      }

      const filesFromClipboard = (event) => {
        const items = Array.from(event.clipboardData?.items || [])
        const files = []
        for (const item of items) {
          if (item.kind !== 'file') continue
          const blob = item.getAsFile()
          if (!blob) continue
          const type = blob.type || item.type || 'application/octet-stream'
          const ext = type.includes('png') ? 'png' : type.includes('jpeg') ? 'jpg' : type.includes('webp') ? 'webp' : type.includes('gif') ? 'gif' : 'bin'
          const base = blob.name && blob.name !== 'image.png' ? blob.name : `clipboard-${Date.now()}-${files.length + 1}.${ext}`
          files.push(new File([blob], base, { type, lastModified: Date.now() }))
        }
        return files
      }

      const handlePaste = (event) => {
        const files = filesFromClipboard(event)
        if (files.length === 0) return
        event.preventDefault()
        onUpload(files)
      }

      const handleDrop = (event) => {
        const files = Array.from(event.dataTransfer?.files || [])
        if (files.length === 0) return
        event.preventDefault()
        event.stopPropagation()
        setDragging(false)
        onUpload(files)
      }

      useEffect(() => {
        const root = inputRef.current?.closest('.gb-root')
        if (!root) return undefined
        // DSH can keep its own editor, sidebar and file viewers beside this panel.
        const accepts = (event) => event.target instanceof Node && root.contains(event.target) && !event.defaultPrevented &&
          !event.target?.closest?.('input, textarea, [contenteditable=true], [role=dialog], .gb-modal-backdrop, .gb-search-overlay')
        const onDragOver = (event) => {
          if (!accepts(event)) return
          if (!Array.from(event.dataTransfer?.types || []).includes('Files')) return
          event.preventDefault()
          event.dataTransfer.dropEffect = 'copy'
          setDragging(true)
        }
        const onDragLeave = (event) => {
          if (!(event.relatedTarget instanceof Node) || !root.contains(event.relatedTarget)) setDragging(false)
        }
        const onDrop = (event) => {
          setDragging(false)
          if (!accepts(event) || !event.dataTransfer?.files?.length) return
          event.preventDefault()
          onUpload(event.dataTransfer.files)
        }
        const onPaste = (event) => {
          if (!accepts(event) || event.target?.closest?.('.gb-composer')) return
          const files = filesFromClipboard(event)
          if (files.length === 0) return
          event.preventDefault()
          onUpload(files)
        }
        document.addEventListener('dragover', onDragOver)
        document.addEventListener('dragleave', onDragLeave)
        document.addEventListener('drop', onDrop)
        document.addEventListener('paste', onPaste)
        return () => {
          document.removeEventListener('dragover', onDragOver)
          document.removeEventListener('dragleave', onDragLeave)
          document.removeEventListener('drop', onDrop)
          document.removeEventListener('paste', onPaste)
        }
      }, [inputRef, onUpload])
      return h(
        'div',
        {
          className: 'gb-composer-wrap',
        },
        h(
          'div',
          {
            className: `gb-composer${running ? ' is-running' : ''}${dragging ? ' is-dragging' : ''}`,
            onDragEnter: (event) => {
              if (Array.from(event.dataTransfer?.types || []).includes('Files')) {
                event.preventDefault()
                setDragging(true)
              }
            },
            onDragOver: (event) => {
              if (!Array.from(event.dataTransfer?.types || []).includes('Files')) return
              event.preventDefault()
              event.dataTransfer.dropEffect = 'copy'
              setDragging(true)
            },
            onDragLeave: (event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setDragging(false)
            },
            onDrop: handleDrop,
            onPaste: handlePaste,
          },
          dragging
            ? h(
                'div',
                { className: 'gb-drop-overlay' },
                h(Icon, { name: 'paperclip', size: 15 }),
                h('span', null, t('dropHint')),
              )
            : null,
          h('input', {
            ref: fileRef,
            type: 'file',
            multiple: true,
            style: { display: 'none' },
            onChange: (event) => {
              if (event.target.files?.length) onUpload(event.target.files)
              event.target.value = ''
            },
          }),
          quote
            ? h(
                'div',
                { className: 'gb-compose-quote' },
                h(
                  'span',
                  { className: 'gb-compose-quote-label' },
                  `${t('quote')} ${quote.name || t('replyYou')}`,
                ),
                h('p', null, quote.text),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'gb-compose-quote-clear',
                    onClick: onClearQuote,
                    title: t('cancel'),
                    'aria-label': t('cancel'),
                  },
                  '×',
                ),
              )
            : null,
          attached.length > 0
            ? h(
                'div',
                { className: 'gb-attach-list' },
                attached.map((file) =>
                  h(
                    'span',
                    { className: 'gb-attach-chip', key: file.path || file.name },
                    file.preview
                      ? h('img', { className: 'gb-attach-thumb', src: file.preview, alt: file.name })
                      : h(Icon, { name: 'file', size: 11 }),
                    h('span', { className: 'gb-attach-name', title: file.path }, file.name),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'gb-attach-remove',
                        onClick: () => onRemoveAttachment(file.path),
                        title: t('removeAttachment'),
                        'aria-label': t('removeAttachment'),
                      },
                      '×',
                    ),
                  ),
                ),
              )
            : null,
          mentionOptions.length > 0
            ? h(
                'div',
                { className: 'gb-mention-pop' },
                mentionOptions.map((member) =>
                  h(
                    'button',
                    {
                      key: member.id,
                      type: 'button',
                      className: 'gb-mention-item',
                      onMouseDown: (event) => {
                        event.preventDefault()
                        pickMention(member)
                      },
                    },
                    h('span', { className: 'gb-mention-avatar' }, member.emoji || '◉'),
                    h('span', { className: 'gb-mention-name' }, member.name),
                    h('span', { className: 'gb-mention-role' }, member.modelLabel || ''),
                  ),
                ),
              )
            : null,
          h(
            'textarea',
            {
              ref: inputRef,
              className: 'gb-input',
              value,
              rows: 1,
              placeholder: running ? t('inputBusy') : t('inputPlaceholder'),
              onChange: (event) => onChange(event.target.value),
              onKeyDown: (event) => {
                if (event.nativeEvent?.isComposing || event.nativeEvent?.keyCode === 229) return
                if (
                  (event.key === 'Enter' && !event.shiftKey) ||
                  event.key === 'Tab'
                ) {
                  if (mentionOptions.length > 0) {
                    event.preventDefault()
                    pickMention(mentionOptions[0])
                    return
                  }
                }
                if (event.key === 'Enter' && !event.shiftKey) {
                  event.preventDefault()
                  submit()
                }
              },
              'aria-label': t('inputPlaceholder'),
            },
          ),
          templatesOpen
            ? h(
                'div',
                { className: 'gb-template-menu' },
                h(
                  'div',
                  { className: 'gb-template-head' },
                  h(Icon, { name: 'spark', size: 13 }),
                  h('span', null, t('templateTitle')),
                ),
                templates.map((template) =>
                  h(
                    'button',
                    {
                      key: template.title,
                      type: 'button',
                      className: 'gb-template-item',
                      onClick: () => applyTemplate(template),
                    },
                    h(Icon, { name: template.icon, size: 14 }),
                    h('span', null, t(template.title)),
                  ),
                ),
              )
            : null,
          h(
            'div',
            { className: 'gb-composer-row' },
            h('div', { className: 'gb-composer-tools' },
              h(
                'button',
                {
                  type: 'button',
                  className: 'gb-attach-btn',
                  onClick: () => fileRef.current?.click(),
                  disabled: uploading,
                  title: uploading ? t('uploading') : `${t('attach')} · ${t('pasteHint')}`,
                  'aria-label': t('attach'),
                },
                uploading ? h('span', { className: 'gb-attach-busy' }) : h(Icon, { name: 'paperclip', size: 19 }),
              ),
              h('button', {
                type: 'button', className: 'gb-foot-btn gb-template-toggle',
                onClick: () => setTemplatesOpen((open) => !open),
                title: t('templateTitle'), 'aria-label': t('templateTitle'), 'aria-expanded': templatesOpen,
              }, h(Icon, { name: 'sparkles', size: 17 }), h('span', null, t('template'))),
              h('button', {
                type: 'button', className: 'gb-foot-btn gb-desktop-toggle', onClick: onToggleComputer,
                title: desktop ? t('desktopMode') : t('computer'),
                'aria-label': [desktopLabel, desktopProgress].filter(Boolean).join(' · '),
                'aria-expanded': desktopOpen,
              },
                h(Icon, { name: 'computer', size: 17 }),
                h('span', null, desktopLabel),
                desktopProgress && h('span', { className: 'gb-desktop-live', title: desktopProgress },
                  h('span', null, desktopProgress),
                  h('span', { 'aria-hidden': true }, desktop.report.rechecked + '/' + desktop.report.actions),
                ),
              ),
            ),
            h(
              'div',
              { className: 'gb-composer-actions' },
              dictationAvailable
                ? h(
                    'button',
                    {
                      type: 'button',
                      className: `gb-attach-btn${dictating ? ' is-listening' : ''}`,
                      onClick: onDictate,
                      title: dictating ? t('voiceStop') : t('dictate'),
                      'aria-label': dictating ? t('voiceStop') : t('dictate'),
                    },
                    h(Icon, { name: 'mic', size: 18 }),
                  )
                : null,
              running
                ? h(
                    'button',
                    { type: 'button', className: 'gb-stop-btn', onClick: onStop, disabled: stopping, title: t('stopHint'), 'aria-label': t('stop') },
                    h(Icon, { name: 'stop', size: 14 }),
                    h('span', null, stopping ? t('stopping') : t('stop')),
                  )
                : null,
              h(
                'button',
                {
                  type: 'button',
                  className: 'gb-send-btn',
                  onClick: submit,
                  disabled: (!String(value || '').trim() && attached.length === 0) || uploading || sending,
                  title: sendMode === 'steer' ? t('steerHint') : t('send'),
                  'aria-label': t('send'),
                },
                h(Icon, { name: 'send', size: 20, strokeWidth: 2 }),
              ),
            ),
          ),
        ),
        h(
          'div',
          { className: 'gb-composer-foot' },
          h('div', { className: 'gb-foot-left' },
            h(
              'div',
              { className: 'gb-difficulty', role: 'group', 'aria-label': t('difficulty') },
              h('span', { className: 'gb-difficulty-label' }, t('difficulty')),
              difficultyOptions.map((option) =>
                h(
                  'button',
                  {
                    key: option.id,
                    type: 'button',
                    className: `gb-difficulty-btn is-${option.id}${difficulty === option.id ? ' is-active' : ''}`,
                    onClick: () => onDifficulty?.(option.id),
                    title: t(`${option.label}Hint`),
                    'aria-pressed': difficulty === option.id,
                  },
                  t(option.label),
                ),
              ),
            ),
            h('button', {
              type: 'button', className: 'gb-foot-icon', onClick: onToggleVoice, title: t('voice'),
              'aria-label': t('voice'), 'aria-pressed': voice,
            }, h(Icon, { name: voice ? 'speaker' : 'speakerOff', size: 16 })),
            admin
              ? h('span', { className: 'gb-admin-pill', title: t('adminModeHint') }, t('adminMode'))
              : h('span', { className: 'gb-access-pill' }, h('span', { className: 'gb-signal' }), t('fullAccess')),
          ),
          h('span', { className: 'gb-composer-note', title: t('sendHint') },
            running ? t('steerHint') : t('hint')),
        ),
      )
    }

    function StatBar({ label, value, detail, t }) {
      const percent = Math.max(0, Math.min(100, Number(value) || 0))
      return h(
        'div',
        { className: 'gb-stat' },
        h('div', { className: 'gb-stat-head' }, h('span', null, label), h('span', { className: 'gb-mono' }, `${Math.round(percent)}%`)),
        h('div', { className: 'gb-bar' }, h('div', { className: 'gb-bar-fill', style: { width: `${percent}%` } })),
        detail ? h('div', { className: 'gb-stat-detail' }, detail) : null,
      )
    }

    function ScreenCard({ computer, t, onRefresh }) {
      const [imgError, setImgError] = useState(false)
      const [nonce, setNonce] = useState(0)
      const [share, setShare] = useState(null)
      const [requesting, setRequesting] = useState(false)
      const [shareError, setShareError] = useState(false)
      const requestRef = useRef(null)
      const streamRef = useRef(null)
      const videoRef = useRef(null)
      const screen = computer?.screen || {}
      const stamp = screen.capturedAt || 0
      const tick = computer?.ts || 0

      useEffect(() => {
        setImgError(false)
      }, [tick, stamp])

      useEffect(() => {
        if (videoRef.current && share) {
          videoRef.current.srcObject = share
          videoRef.current.play?.().catch(() => undefined)
        }
      }, [share])

      const stopShare = useCallback(() => {
        const current = streamRef.current
        streamRef.current = null
        current?.getTracks().forEach((track) => track.stop())
      }, [])
      useEffect(() => () => {
        requestRef.current = null
        stopShare()
      }, [stopShare])

      const startShare = async () => {
        if (requestRef.current || streamRef.current) return
        const request = {}
        requestRef.current = request
        setRequesting(true)
        setShareError(false)
        try {
          const stream = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 2 }, audio: false })
          // The OS picker can outlive the tab, the whole panel or the plugin.
          if (requestRef.current !== request) {
            stream.getTracks().forEach((track) => track.stop())
            return
          }
          streamRef.current = stream
          stream.getVideoTracks()[0]?.addEventListener('ended', () => {
            if (streamRef.current !== stream) return
            stopShare()
            setShare(null)
          }, { once: true })
          setShare(stream)
        } catch (error) {
          if (requestRef.current === request && error?.name !== 'NotAllowedError' && error?.name !== 'AbortError') {
            setShareError(true)
          }
        } finally {
          if (requestRef.current === request) {
            requestRef.current = null
            setRequesting(false)
          }
        }
      }

      const canShowImage = !imgError && screen.available && !share
      return h(
        'div',
        { className: 'gb-screen-card' },
        h(
          'div',
          { className: 'gb-screen' },
          canShowImage
            ? h('img', {
                key: `${tick}-${nonce}`,
                src: `${API_BASE}/screenshot?ts=${tick}-${nonce}`,
                alt: screen.sourceName || t('computer'),
                onError: () => setImgError(true),
              })
            : share
              ? h('video', { ref: videoRef, muted: true, playsInline: true, autoPlay: true })
              : h(
                  'div',
                  { className: 'gb-screen-empty' },
                  h(Icon, { name: 'computer', size: 32 }),
                  h('div', { className: 'gb-screen-empty-title' }, t('screenUnavailable')),
                  h('div', { className: 'gb-screen-empty-sub' }, t(shareError ? 'shareFailed' : 'screenHint')),
                ),
        ),
        h('div', { className: 'gb-screen-bottom' },
          h('span', { className: 'gb-screen-note' },
            share
              ? h('span', { className: 'gb-live-tag' }, h('span', { className: 'gb-signal' }), t('sharingScreen'))
              : canShowImage ? screen.sourceName || t('computer') : t('screenLocalOnly'),
          ),
          share
            ? h('button', {
                type: 'button', className: 'gb-screen-btn', onClick: () => { stopShare(); setShare(null) },
              }, h(Icon, { name: 'close', size: 15 }), t('disconnectScreen'))
            : h('span', { className: 'gb-screen-actions' },
                h('button', {
                  type: 'button', className: 'gb-screen-btn', title: t('refresh'), 'aria-label': t('refresh'),
                  onClick: () => {
                    setNonce((value) => value + 1)
                    setImgError(false)
                    onRefresh?.()
                  },
                }, h(Icon, { name: 'refresh', size: 16 })),
                !canShowImage && h('button', {
                  type: 'button', className: 'gb-screen-btn', onClick: startShare, disabled: requesting,
                }, requesting && h(Spinner, { size: 13 }), t('connectScreen')),
              ),
        ),
        (share || canShowImage) && h('div', { className: 'gb-screen-note' }, t('screenLocalOnly')),
      )
    }

    function desktopStatus(report, t) {
      if (report.pending) return [t('desktopPending', { n: report.pending }), true]
      if (report.failed) return [t('desktopError'), true]
      if (report.closedWindows) return [t('desktopClosed'), true]
      if (report.blockedWrite) return [t('desktopBlockedAction'), true]
      if (report.unconfirmed) return [t('desktopNoChange'), true]
      if (report.expectation === 'missing') return [t('desktopMissing'), true]
      if (report.expectation === 'unread') return [t('desktopNotRead'), true]
      if (report.expectation === 'matched') {
        return report.preexisting ? [t('desktopExisting'), true] : [t('desktopMatched'), false]
      }
      return [report.rechecked ? t('desktopReadback') : '', false]
    }

    function DesktopTab({ snap, t, onRefresh, onAssert }) {
      const [busy, setBusy] = useState(false)
      const [error, setError] = useState('')
      const info = snap.desktop
      const report = info.report || {}
      const ready = ['ptc', 'direct', 'program'].includes(info.route)
      const locked = Boolean(snap.thread.running || snap.run || snap.approval)
      const update = async (mode) => {
        if (busy || locked || info.mode === mode) return
        setBusy(true)
        setError('')
        try {
          await apiPost('/desktop/mode', { threadId: snap.thread.id, mode })
          await onRefresh()
        } catch (e) {
          setError(e.message)
        } finally {
          setBusy(false)
        }
      }
      const [summary, warn] = desktopStatus(report, t)
      return h('div', { className: 'gb-deck-scroll gb-desktop', 'aria-label': t('desktop') },
        h('section', { className: 'gb-desktop-connection' },
          h('div', { className: 'gb-desktop-title' },
            h('strong', null, 'Computer Use'),
            h('span', { className: ready ? 'is-ready' : 'is-warn' }, t('desktop_' + info.route)),
          ),
          h('div', { className: 'gb-desktop-model gb-mono' }, info.model || t('modelAuto')),
          h('div', { className: 'gb-desktop-chips' },
            h('span', null, t(info.skill ? 'desktopSkill' : 'desktopSkillMissing')),
            h('span', null, t(info.systemInput === 'blocked' ? 'desktopBlocked' : 'desktopAsk')),
          ),
          ready ? !info.recommended && h('p', { className: 'is-warn' }, t('desktopModelHint'))
            : h('p', { className: 'is-warn' }, t(info.route === 'disabled' ? 'desktopEnable' : 'desktopCheck')),
        ),
        h('section', null,
          h('strong', null, t('desktopMode')),
          h('div', { className: 'gb-desktop-modes', role: 'group', 'aria-label': t('desktopMode') },
            ['auto', 'inspect', 'off'].map((mode) =>
              h('button', { key: mode, type: 'button', 'aria-pressed': info.mode === mode,
                disabled: busy || locked, onClick: () => update(mode) }, t('desktop_' + mode)))),
          h('p', null, ready || info.mode !== 'auto' ? t('desktopHint_' + info.mode) : null),
          locked ? h('p', null, t('desktopBusy')) : null,
          error ? h('p', { role: 'alert', className: 'gb-desktop-error' }, error) : null,
        ),
        h('section', null,
          h('strong', null, t(info.previous ? 'desktopPrevious' : 'desktopHistory')),
          h('dl', { className: 'gb-desktop-counts' },
            [['desktopCount', 'observations'], ['desktopActions', 'actions'], ['desktopRechecked', 'rechecked']].map(([title, key]) =>
              h('div', { key }, h('dt', null, t(title)), h('dd', { className: 'gb-mono' }, report[key] || 0)))),
          h('p', null, [t('desktopImages', { n: report.screenshots || 0 }), t('desktopFailures', { n: report.failed || 0 }),
            t('desktopDenials', { n: report.blocked || 0 })].join(' · ')),
          report.systemInputs > 0 ? h('p', { className: 'is-warn' }, t('desktopSystem', { n: report.systemInputs })) : null,
          summary ? h('div', { role: 'status', className: warn ? 'is-warn' : 'is-ready' }, summary) : null,
          report.recent?.length
            ? h('ol', { className: 'gb-desktop-events' }, [...report.recent].reverse().map((event, index) =>
                h('li', { key: index },
                  h('time', null, formatClock(event.at)),
                  h('code', null, event.method),
                  h('span', { className: ['failed', 'blocked', 'unchanged'].includes(event.status) ? 'is-warn' : '' },
                    t('desktopStatus_' + event.status)))))
            : h('p', null, t('desktopEmpty')),
        ),
        h('section', null,
          h('button', { className: 'gb-desktop-assert', type: 'button', onClick: onAssert, disabled: locked || !ready || info.mode === 'off' },
            h(Icon, { name: 'plus', size: 13 }), t('desktopAssert')),
          h('p', null, t('desktopAssertHint')),
          h('p', null, t('desktopPrivacy')),
        ),
      )
    }

    function ComputerTab({ computer, t, onRefresh }) {
      const [showAllApps, setShowAllApps] = useState(false)
      const apps = computer?.apps || []
      const visibleApps = showAllApps ? apps : apps.slice(0, 5)
      return h(
        'div',
        { className: 'gb-deck-scroll' },
        h(ScreenCard, { computer, t, onRefresh }),
        h(
          'div',
          { className: 'gb-deck-section' },
          h(
            'div',
            { className: 'gb-deck-section-head' },
            h('span', null, t('stats')),
            h('span', { className: 'gb-mono gb-muted' }, computer ? formatClock(computer.ts) : '—'),
          ),
          h(StatBar, {
            label: t('cpu'),
            value: computer?.cpu?.percent,
            detail: computer?.cpu?.model ? truncateText(computer.cpu.model, 42) : '',
            t,
          }),
          h(StatBar, {
            label: t('memoryLabel'),
            value: computer?.memory?.percent,
            detail: computer?.memory ? `${formatBytes(computer.memory.used)} / ${formatBytes(computer.memory.total)}` : '',
            t,
          }),
          (computer?.disks || []).slice(0, 2).map((disk) =>
            h(StatBar, {
              key: disk.name,
              label: `${t('disk')} ${disk.name}:`,
              value: disk.percent,
              detail: `${formatBytes(disk.free)} ${t('diskFree')}`,
              t,
            }),
          ),
        ),
        h(
          'div',
          { className: 'gb-deck-section' },
          h(
            'div',
            { className: 'gb-deck-section-head' },
            h('span', null, t('apps')),
            h('span', { className: 'gb-mono gb-muted' }, t('appCount', { n: apps.length })),
          ),
          apps.length === 0
            ? h('div', { className: 'gb-deck-empty' }, t('noApps'))
            : h(
                'div',
                { className: 'gb-app-list' },
                visibleApps.map((app, index) =>
                  h(
                    'div',
                    { className: 'gb-app-row', key: `${app.pid}-${index}` },
                    h('span', { className: 'gb-app-dot' }),
                    h(
                      'span',
                      { className: 'gb-app-text' },
                      h('span', { className: 'gb-app-title' }, truncateText(app.title, 38)),
                      h('span', { className: 'gb-app-name' }, app.name),
                    ),
                    h('span', { className: 'gb-app-cpu' }, app.cpu ? `${app.cpu}s` : ''),
                  ),
                ),
                apps.length > 5
                  ? h(
                      'button',
                      { type: 'button', className: 'gb-more-btn', onClick: () => setShowAllApps((value) => !value) },
                      showAllApps ? t('collapse') : `${t('expand')} +${apps.length - 5}`,
                    )
                  : null,
              ),
        ),
        h(
          'div',
          { className: 'gb-deck-section' },
          h('div', { className: 'gb-deck-section-head' }, h('span', null, t('workspace'))),
          h(
            'button',
            {
              type: 'button',
              className: 'gb-path',
              onClick: async () => {
                if (await copyText(computer?.workspace || '')) onRefresh?.(t('copiedPath'))
              },
              title: computer?.workspace || '',
            },
            h(Icon, { name: 'folder', size: 13 }),
            h('span', null, computer?.workspace || '—'),
          ),
          h(
            'div',
            { className: 'gb-meta-line' },
            h('span', null, `${t('host')} ${computer?.host || '—'}`),
            h('span', null, `${t('modelLabel')} ${computer?.model || t('modelAuto')}`),
          ),
        ),
      )
    }

    function ActivityTab({ snap, t, onRetry, onUndo }) {
      const items = (snap?.items || []).filter((item) => item.kind === 'activity')
      const running = [...items].reverse().find((item) => item.status === 'running')
      const stats = snap?.stats
      const quality = snap?.quality
      const safety = snap?.safety
      return h(
        'div',
        { className: 'gb-deck-scroll' },
        h(
          'div',
          { className: 'gb-deck-section' },
          h('div', { className: 'gb-deck-section-head' }, h('span', null, t('stats'))),
          h(
            'div',
            { className: 'gb-stat-grid' },
            h('div', null, h('b', null, stats?.turns || 0), h('span', null, t('turns'))),
            h('div', null, h('b', null, stats?.toolCalls || 0), h('span', null, t('tools'))),
            h('div', null, h('b', null, formatTokens((stats?.inputTokens || 0) + (stats?.outputTokens || 0) + (stats?.reasoningTokens || 0))), h('span', null, t('tokens'))),
            h('div', null, h('b', null, formatDuration(stats?.elapsedMs || 0)), h('span', null, t('elapsed'))),
          ),
        ),
        h(
          'div',
          { className: 'gb-deck-section' },
          h(
            'div',
            { className: 'gb-deck-section-head' },
            h('span', null, t('qualityTitle')),
            h('span', { className: 'gb-mono gb-muted' }, quality?.rate == null ? '—' : `${quality.rate}%`),
          ),
          h(
            'div',
            { className: 'gb-stat-grid' },
            h('div', null, h('b', null, quality?.total || 0), h('span', null, t('runs'))),
            h('div', null, h('b', null, quality?.verified || 0), h('span', null, t('verified'))),
            h('div', null, h('b', null, quality?.needsReview || 0), h('span', null, t('needsReview'))),
            h('div', null, h('b', null, quality?.failed || 0), h('span', null, t('failed'))),
            h('div', null, h('b', null, quality?.verifiedRate == null ? '—' : `${quality.verifiedRate}%`), h('span', null, t('verifiedRate'))),
          ),
          quality?.recent?.length
            ? h(
                'div',
                { className: 'gb-quality-list' },
                quality.recent.slice(0, 5).map((run) =>
                  h(
                    'div',
                    { className: 'gb-quality-row', key: run.id },
                    h('span', { className: `gb-quality-dot is-${run.status}` }),
                    h('span', { className: 'gb-quality-text' }, truncateText(run.prompt, 70)),
                    h(
                      'span',
                      { className: `gb-quality-verdict is-${run.verification?.status || 'none'}`, title: run.verification?.note || '' },
                      run.verification?.status === 'passed'
                        ? t('verdictPassed')
                        : run.verification?.status === 'failed'
                          ? t('verdictFailed')
                          : t('verdictReview'),
                    ),
                    h('span', { className: 'gb-quality-meta' }, `${run.steps || 0} ${t('steps')} · ${formatClock(run.endedAt || run.startedAt)}`),
                  ),
                ),
              )
            : h(
                'div',
                { className: 'gb-deck-empty' },
                h('span', null, t('noRuns')),
                h('small', { className: 'gb-deck-empty-hint' }, t('noRunsHint')),
              ),
        ),
        h(
          'div',
          { className: 'gb-deck-section' },
          h(
            'div',
            { className: 'gb-deck-section-head' },
            h('span', null, t('safetyTitle')),
            h('span', { className: 'gb-mono gb-muted' }, safety?.snapshotCount || 0),
          ),
          safety?.snapshots?.length
            ? safety.snapshots.slice(0, 3).map((snapshot) =>
                h(
                  'div',
                  { className: 'gb-safety-row', key: snapshot.id },
                  h(
                    'div',
                    { className: 'gb-safety-main' },
                    h('b', null, truncateText(snapshot.reason || snapshot.kind, 80)),
                    h(
                      'small',
                      null,
                      `${snapshot.entriesCount ?? snapshot.entries?.length ?? 0} ${t('snapshotFiles')} · ${snapshot.status}${
                        snapshot.restoredAt ? ` · ${t('restored')}` : ''
                      } · ${formatRelative(snapshot.at, t)}`,
                    ),
                  ),
                  snapshot.restoredAt
                    ? null
                    : h(
                        'button',
                        { type: 'button', className: 'gb-ghost-btn', onClick: () => onUndo?.(snapshot.id) },
                        h(Icon, { name: 'refresh', size: 11 }),
                        t('undoSnapshot'),
                      ),
                ),
              )
            : h('div', { className: 'gb-deck-empty' }, t('safetyEmpty')),
        ),
        running
          ? h(
              'div',
              { className: 'gb-current-tool' },
              h(Spinner, { size: 14 }),
              h('div', null, h('span', null, t('currentTool')), h('b', null, toolIntent(running, t))),
            )
          : null,
        h(
          'div',
          { className: 'gb-deck-section' },
          h('div', { className: 'gb-deck-section-head' }, h('span', null, t('runLog')), h('span', { className: 'gb-mono gb-muted' }, items.length)),
          items.length === 0
            ? h(
                'div',
                { className: 'gb-deck-empty' },
                h('span', null, t('noActivity')),
                h('small', { className: 'gb-deck-empty-hint' }, t('noActivityHint')),
              )
            : h(
                'div',
                { className: 'gb-log-list' },
                [...items].reverse().map((item) =>
                  h(
                    'div',
                    { className: 'gb-log-row', key: item.callId || item.seq },
                    h(
                      'span',
                      { className: `gb-log-status is-${item.status}` },
                      item.status === 'running' ? h(Spinner, { size: 10 }) : null,
                    ),
                    h(
                      'span',
                      { className: 'gb-log-text' },
                      h('b', null, toolIntent(item, t)),
                    ),
                    h('span', { className: 'gb-log-time' }, formatClock(item.time)),
                  ),
                ),
              ),
        ),
        snap?.thread?.error
          ? h(
              'div',
              { className: 'gb-deck-error' },
              h(Icon, { name: 'alert', size: 14 }),
              h('span', null, snap.thread.error),
              onRetry ? h('button', { type: 'button', className: 'gb-ghost-btn', onClick: onRetry }, t('retry')) : null,
            )
          : null,
      )
    }

    function MemoryTab({ t, onToast, botId }) {
      const [text, setText] = useState('')
      const [loaded, setLoaded] = useState(false)
      const [dirty, setDirty] = useState(false)
      const [saving, setSaving] = useState(false)
      const [path, setPath] = useState('')
      const [history, setHistory] = useState(null)
      const [selected, setSelected] = useState(null)
      const [diff, setDiff] = useState('')
      const [diffBusy, setDiffBusy] = useState(false)
      const [restoring, setRestoring] = useState(false)
      const [loadError, setLoadError] = useState('')
      const [reloadKey, setReloadKey] = useState(0)

      useEffect(() => {
        let alive = true
        setLoaded(false)
        setLoadError('')
        setSelected(null)
        setDiff('')
        apiGet(`/memory${botId ? `?botId=${encodeURIComponent(botId)}` : ''}`)
          .then((data) => {
            if (!alive) return
            setText(data.text || '')
            setPath(data.path || '')
            setHistory(data.history || null)
            setLoaded(true)
          })
          .catch((error) => {
            if (alive) {
              setLoadError(String(error?.message || error || t('memoryLoadFailed')))
              setLoaded(false)
            }
          })
        return () => {
          alive = false
        }
      }, [botId, reloadKey, t])

      const save = async () => {
        setSaving(true)
        try {
          const data = await apiPost('/memory', { text, botId })
          setText(data.text || '')
          setHistory(data.history || null)
          setDirty(false)
          onToast?.(t('memorySaved'))
        } catch (error) {
          onToast?.(`${t('memorySaveFailed')}: ${error.message}`)
        } finally {
          setSaving(false)
        }
      }

      const openDiff = async (commit) => {
        if (!commit?.sha) return
        setSelected(commit.sha)
        setDiffBusy(true)
        setDiff('')
        try {
          const suffix = botId ? `&botId=${encodeURIComponent(botId)}` : ''
          const data = await apiGet(`/memory/diff?sha=${encodeURIComponent(commit.sha)}${suffix}`)
          setDiff(data.diff || '')
        } catch (error) {
          setDiff(String(error.message || error))
        } finally {
          setDiffBusy(false)
        }
      }

      const restore = async (sha) => {
        if (!sha || restoring) return
        if (!window.confirm(`${t('memoryRestore')} ${sha}?`)) return
        setRestoring(true)
        try {
          const data = await apiPost('/memory/restore', { sha, botId })
          setText(data.text || '')
          setHistory(data.history || null)
          setDirty(false)
          onToast?.(t('memoryRestored'))
        } catch (error) {
          onToast?.(String(error.message || error))
        } finally {
          setRestoring(false)
        }
      }

      const commits = history?.commits || []
      if (loadError) {
        return h(
          'div',
          { className: 'gb-deck-scroll' },
          h(
            'div',
            { className: 'gb-deck-error' },
            h(Icon, { name: 'alert', size: 13 }),
            h('span', null, `${t('memoryLoadFailed')}: ${loadError}`),
            h(
              'button',
              { type: 'button', className: 'gb-small-btn', onClick: () => setReloadKey((value) => value + 1) },
              t('memoryRetry'),
            ),
          ),
        )
      }
      return h(
        'div',
        { className: 'gb-deck-scroll' },
        h(
          'div',
          { className: 'gb-deck-section' },
          h('div', { className: 'gb-deck-section-head' }, h('span', null, t('memoryTitle'))),
          h('p', { className: 'gb-deck-copy' }, t('memoryHint')),
          h(
            'textarea',
            {
              className: 'gb-memory-input',
              value: text,
              placeholder: t('memoryPlaceholder'),
              onChange: (event) => {
                setText(event.target.value)
                setDirty(true)
              },
              disabled: !loaded,
            },
          ),
          h(
            'div',
            { className: 'gb-memory-actions' },
            h('span', { className: 'gb-mono gb-muted' }, path || t('memoryEmpty')),
            h(
              'button',
              { type: 'button', className: 'gb-small-btn', onClick: save, disabled: saving || !dirty },
              saving ? h(Spinner, { size: 12 }) : h(Icon, { name: 'check', size: 13 }),
              t('saveMemory'),
            ),
          ),
        ),
        h(
          'div',
          { className: 'gb-deck-section' },
          h(
            'div',
            { className: 'gb-deck-section-head' },
            h('span', null, t('memoryHistory')),
            history?.available ? h('span', { className: 'gb-mono gb-muted' }, `${commits.length}`) : null,
          ),
          h('p', { className: 'gb-deck-copy' }, history?.available ? t('memoryHistoryHint') : t('memoryNoGit')),
          history?.dirty ? h('div', { className: 'gb-memory-dirty' }, t('memoryDirty')) : null,
          commits.length === 0
            ? h(
                'div',
                { className: 'gb-team-empty' },
                h(Icon, { name: 'clock', size: 20 }),
                h('span', null, t('memoryHistoryEmpty')),
              )
            : h(
                'div',
                { className: 'gb-memory-history' },
                commits.map((commit) =>
                  h(
                    'button',
                    {
                      key: commit.sha,
                      type: 'button',
                      className: `gb-memory-commit${selected === commit.sha ? ' is-active' : ''}`,
                      onClick: () => openDiff(commit),
                    },
                    h('span', { className: 'gb-memory-commit-sha' }, commit.sha),
                    h('span', { className: 'gb-memory-commit-subject' }, commit.subject),
                    h('span', { className: 'gb-memory-commit-time' }, formatRelative(commit.at, t)),
                  ),
                ),
              ),
          selected
            ? h(
                'div',
                { className: 'gb-memory-diff-wrap' },
                h(
                  'div',
                  { className: 'gb-memory-diff-head' },
                  h('span', null, `${t('memoryDiff')} · ${selected}`),
                  h(
                    'button',
                    { type: 'button', className: 'gb-small-btn', disabled: restoring, onClick: () => restore(selected) },
                    restoring ? h(Spinner, { size: 11 }) : h(Icon, { name: 'arrowDown', size: 12 }),
                    t('memoryRestore'),
                  ),
                ),
                diffBusy
                  ? h('div', { className: 'gb-mono gb-muted' }, '…')
                  : h('pre', { className: 'gb-memory-diff' }, diff || t('memoryHistoryEmpty')),
              )
            : null,
        ),
      )
    }

    function TeamTab({ team, roster, assignments, onToast, onCreateTeam, t }) {
      const agents = Array.isArray(team) ? team : []
      const members = Array.isArray(roster) ? roster : []
      const [filter, setFilter] = useState('all')
      const [delegations, setDelegations] = useState(Array.isArray(assignments) ? assignments : [])
      const [total, setTotal] = useState(Array.isArray(assignments) ? assignments.length : 0)
      const [loading, setLoading] = useState(false)
      const pagedRef = useRef(false)
      const load = useCallback(async (nextFilter, nextOffset, append) => {
        setLoading(true)
        try {
          const query = new URLSearchParams({ limit: '8', offset: String(nextOffset) })
          if (nextFilter && nextFilter !== 'all') query.set('status', nextFilter)
          const data = await apiGet(`/team?${query.toString()}`)
          const page = Array.isArray(data.assignments) ? data.assignments : []
          setDelegations((current) => (append ? [...current, ...page] : page))
          setTotal(Number(data.total) || 0)
          pagedRef.current = append
        } catch {
          /* keep the last successful page */
        } finally {
          setLoading(false)
        }
      }, [])
      useEffect(() => {
        void load(filter, 0, false)
      }, [filter, load])
      useEffect(() => {
        const timer = setInterval(() => {
          if (!document.hidden && !pagedRef.current) void load(filter, 0, false)
        }, 5000)
        return () => clearInterval(timer)
      }, [filter, load])
      const retryAssignment = async (assignmentId) => {
        try {
          await apiPost('/assignment/retry', { assignmentId })
          onToast?.(t('assignmentRetried'))
          await load(filter, 0, false)
        } catch (error) {
          onToast?.(error.message)
        }
      }
      const statusLabel = (status) =>
        status === 'success'
          ? t('assignmentDone')
          : status === 'running'
            ? t('assignmentRunning')
            : status === 'aborted'
              ? t('assignmentAborted')
              : t('assignmentFailed')
      return h(
        'div',
        { className: 'gb-deck-scroll' },
        h(
          'div',
          { className: 'gb-deck-section' },
          h(
            'div',
            { className: 'gb-deck-section-head' },
            h('span', null, t('teamRosterTitle')),
            h('span', { className: 'gb-mono gb-muted' }, String(members.length)),
          ),
          h('p', { className: 'gb-deck-copy' }, t('teamRosterHint')),
          members.length === 0
            ? h(
                'div',
                { className: 'gb-team-empty' },
                h(Icon, { name: 'agents', size: 22 }),
                h('span', null, t('teamNoRoster')),
              )
            : h(
                'div',
                { className: 'gb-roster-list' },
                members.map((member) =>
                  h(
                    'div',
                    { className: 'gb-roster-row', key: member.id },
                    h('span', { className: 'gb-roster-emoji' }, member.emoji || '◉'),
                    h(
                      'span',
                      { className: 'gb-roster-text' },
                      h(
                        'span',
                        { className: 'gb-roster-name' },
                        member.name,
                        h(
                          'span',
                          { className: `gb-role-chip${member.role === 'lead' ? ' is-lead' : ''}` },
                          member.role === 'lead' ? t('teamLead') : t('teamMember'),
                        ),
                      ),
                      h(
                        'span',
                        { className: 'gb-roster-meta' },
                        `${member.tagline || ''}${member.modelLabel ? ` · ${member.modelLabel}` : ''}`,
                      ),
                    ),
                    h('span', { className: `gb-team-dot${member.running ? ' is-running' : ''}` }),
                  ),
                ),
              ),
          members.length <= 1 && onCreateTeam
            ? h(
                'button',
                { type: 'button', className: 'gb-small-btn gb-team-add', onClick: onCreateTeam },
                h(Icon, { name: 'agents', size: 12 }),
                t('welcomeTeamCta'),
              )
            : null,
        ),
        h(
          'div',
          { className: 'gb-deck-section' },
          h(
            'div',
            { className: 'gb-deck-section-head' },
            h('span', null, t('teamAssignmentsTitle')),
            h('span', { className: 'gb-mono gb-muted' }, `${delegations.length}/${total}`),
          ),
          h(
            'div',
            { className: 'gb-team-filters' },
            [
              ['all', t('teamFilterAll')],
              ['running', t('teamFilterRunning')],
              ['success', t('teamFilterSuccess')],
              ['failed', t('teamFilterFailed')],
            ].map(([key, label]) =>
              h(
                'button',
                {
                  key,
                  type: 'button',
                  className: `gb-team-filter${filter === key ? ' is-active' : ''}`,
                  onClick: () => setFilter(key),
                },
                label,
              ),
            ),
          ),
          delegations.length === 0
            ? h(
                'div',
                { className: 'gb-team-empty' },
                h(Icon, { name: 'clock', size: 20 }),
                h('span', null, t('teamNoAssignments')),
              )
            : h(
                'div',
                { className: 'gb-delegation-list' },
                delegations.map((assignment) =>
                  h(
                    'div',
                    { className: `gb-delegation-row is-${assignment.status}`, key: assignment.id },
                    h(
                      'div',
                      { className: 'gb-delegation-head' },
                      h('span', { className: 'gb-delegation-route' }, `${assignment.fromName} → ${assignment.toName}`),
                      h('span', { className: `gb-delegation-status is-${assignment.status}` }, statusLabel(assignment.status)),
                    ),
                    assignment.summary
                      ? h('span', { className: 'gb-delegation-summary' }, truncateText(assignment.summary, 120))
                      : null,
                    assignment.steps || assignment.durationMs
                      ? h(
                          'span',
                          { className: 'gb-delegation-stats' },
                          t('assignmentStats', {
                            steps: assignment.steps || 0,
                            duration: formatDuration(assignment.durationMs || 0),
                            tokens: formatTokens(assignment.tokens || 0),
                          }),
                        )
                      : null,
                    assignment.status === 'failed' || assignment.status === 'aborted'
                      ? h(
                          'div',
                          { className: 'gb-delegation-actions' },
                          assignment.retryCount
                            ? h(
                                'span',
                                { className: 'gb-delegation-retry-count' },
                                t('assignmentRetryCount', { n: assignment.retryCount }),
                              )
                            : null,
                          assignment.canRetry !== false && (Number(assignment.retryCount) || 0) < 3
                            ? h(
                                'button',
                                {
                                  type: 'button',
                                  className: 'gb-delegation-retry',
                                  onClick: () => retryAssignment(assignment.id),
                                },
                                h(Icon, { name: 'refresh', size: 10 }),
                                t('retry'),
                              )
                            : null,
                        )
                      : null,
                  ),
                ),
              ),
          delegations.length < total
            ? h(
                'button',
                { type: 'button', className: 'gb-small-btn', disabled: loading, onClick: () => load(filter, delegations.length, true) },
                loading ? h(Spinner, { size: 11 }) : h(Icon, { name: 'arrowDown', size: 12 }),
                t('teamLoadMore'),
              )
            : null,
        ),
        h(
          'div',
          { className: 'gb-deck-section' },
          h('div', { className: 'gb-deck-section-head' }, h('span', null, t('teamTitle'))),
          h('p', { className: 'gb-deck-copy' }, t('teamHint')),
          agents.length === 0
            ? h(
                'div',
                { className: 'gb-team-empty' },
                h(Icon, { name: 'agents', size: 22 }),
                h('span', null, t('teamEmpty')),
              )
            : h(
                'div',
                { className: 'gb-team-list' },
                agents.map((agent) =>
                  h(
                    'div',
                    { className: 'gb-team-row', key: agent.id },
                    h('span', { className: `gb-team-dot${agent.status === 'running' ? ' is-running' : ''}` }),
                    h('span', { className: 'gb-team-id gb-mono' }, String(agent.id).replace(/^session-/, '').slice(0, 18)),
                    h('span', { className: 'gb-team-status' }, agent.status),
                  ),
                ),
              ),
        ),
      )
    }

    function clockText(value) {
      return String(value || '').slice(0, 5)
    }

    function scheduleText(routine, t) {
      const schedule = routine?.schedule || {}
      if (schedule.kind === 'daily') return t('dailyAt', { time: clockText(schedule.time) })
      if (schedule.kind === 'weekly') {
        const days = (schedule.weekdays || []).map((day) => t(`weekday${day}`)).join(' / ')
        return t('weeklyAt', { days, time: clockText(schedule.time) })
      }
      if (schedule.kind === 'every') {
        const seconds = Number(schedule.seconds || 0)
        if (seconds > 0 && seconds % 3600 === 0) return t('everyHours', { n: seconds / 3600 })
        return t('everyMinutes', { n: Math.max(1, Math.round(seconds / 60)) })
      }
      if (schedule.kind === 'cron') return t('cronAt', { expression: schedule.expression })
      return t('routineNoSchedule')
    }

    function RoutinesTab({ snap, t, onToast, onRefresh, onOpenThread, botId }) {
      const routines = Array.isArray(snap?.routines) ? snap.routines : []
      const [editing, setEditing] = useState(null)
      const [title, setTitle] = useState('')
      const [prompt, setPrompt] = useState('')
      const [kind, setKind] = useState('daily')
      const [time, setTime] = useState('09:00')
      const [weekdays, setWeekdays] = useState([1, 2, 3, 4, 5])
      const [interval, setIntervalValue] = useState(60)
      const [unit, setUnit] = useState('minutes')
      const [expression, setExpression] = useState('0 9 * * *')
      const [busy, setBusy] = useState(false)
      const [error, setError] = useState('')
      const [routineDirty, setRoutineDirty] = useState(false)

      const beginNew = () => {
        setEditing({ id: null })
        setTitle('')
        setPrompt('')
        setKind('daily')
        setTime('09:00')
        setWeekdays([1, 2, 3, 4, 5])
        setIntervalValue(60)
        setUnit('minutes')
        setExpression('0 9 * * *')
        setError('')
        setRoutineDirty(false)
      }

      const requestCloseEditor = () => {
        if (busy) return
        if (routineDirty && !window.confirm(t('discardChanges'))) return
        setEditing(null)
      }

      const startNew = () => {
        if (editing && routineDirty && !window.confirm(t('discardChanges'))) return
        beginNew()
      }

      const routinePresets = [
        {
          key: 'daily',
          icon: 'clock',
          title: t('routinePresetDailyTitle'),
          prompt: t('routinePresetDailyPrompt'),
          kind: 'daily',
          time: '18:30',
        },
        {
          key: 'weekly',
          icon: 'spark',
          title: t('routinePresetWeeklyTitle'),
          prompt: t('routinePresetWeeklyPrompt'),
          kind: 'weekly',
          time: '17:00',
          weekdays: [5],
        },
        {
          key: 'hourly',
          icon: 'refresh',
          title: t('routinePresetHourlyTitle'),
          prompt: t('routinePresetHourlyPrompt'),
          kind: 'every',
          intervalValue: 1,
          unit: 'hours',
        },
      ]

      const applyRoutinePreset = (preset) => {
        if (editing && routineDirty && !window.confirm(t('discardChanges'))) return
        beginNew()
        setTitle(preset.title)
        setPrompt(preset.prompt)
        setKind(preset.kind)
        if (preset.time) setTime(preset.time)
        if (Array.isArray(preset.weekdays)) setWeekdays(preset.weekdays)
        if (preset.intervalValue) setIntervalValue(preset.intervalValue)
        if (preset.unit) setUnit(preset.unit)
      }

      const beginEdit = (routine) => {
        if (editing && routineDirty && !window.confirm(t('discardChanges'))) return
        const schedule = routine.schedule || {}
        setEditing(routine)
        setTitle(routine.title || '')
        setPrompt(routine.prompt || '')
        setKind(schedule.kind || 'daily')
        setTime(clockText(schedule.time) || '09:00')
        setWeekdays(Array.isArray(schedule.weekdays) && schedule.weekdays.length ? schedule.weekdays : [1, 2, 3, 4, 5])
        const seconds = Number(schedule.seconds || 3600)
        if (seconds % 3600 === 0) {
          setIntervalValue(seconds / 3600)
          setUnit('hours')
        } else {
          setIntervalValue(Math.max(1, Math.round(seconds / 60)))
          setUnit('minutes')
        }
        setExpression(schedule.expression || '0 9 * * *')
        setError('')
        setRoutineDirty(false)
      }

      const buildSchedule = () => {
        const clock = String(time || '').length === 5 ? `${time}:00` : String(time || '')
        if (kind === 'daily') return { kind, time: clock, time_zone: 'Asia/Shanghai' }
        if (kind === 'weekly') {
          return { kind, time: clock, weekdays, time_zone: 'Asia/Shanghai' }
        }
        if (kind === 'every') {
          const factor = unit === 'hours' ? 3600 : 60
          return { kind, seconds: Math.max(60, Math.round(Number(interval) || 0) * factor) }
        }
        return { kind, expression, time_zone: 'Asia/Shanghai' }
      }

      const save = async (runAfter = false) => {
        if (busy) return
        if (!String(title || '').trim()) {
          setError(t('routineNameRequired'))
          return
        }
        if (!String(prompt || '').trim()) {
          setError(t('routinePromptRequired'))
          return
        }
        setBusy(true)
        setError('')
        try {
          const payload = {
            id: editing?.id || undefined,
            botId,
            title: String(title).trim(),
            prompt: String(prompt).trim(),
            schedule: buildSchedule(),
            enabled: true,
          }
          const result = editing?.id
            ? await apiPost('/routine/update', payload)
            : await apiPost('/routine/create', payload)
          setEditing(null)
          await onRefresh?.()
          onToast?.(t('routineSaved'))
          if (runAfter && result?.routine?.id) {
            const run = await apiPost('/routine/run', { id: result.routine.id })
            onToast?.(t('routineRunning'))
            if (run?.threadId) await onOpenThread?.(run.threadId)
          }
        } catch (caught) {
          setError(caught?.message || String(caught))
        } finally {
          setBusy(false)
        }
      }

      const toggle = async (routine) => {
        if (busy) return
        setBusy(true)
        try {
          await apiPost('/routine/update', { id: routine.id, enabled: !routine.enabled })
          await onRefresh?.()
        } catch (caught) {
          onToast?.(`${t('routineError')}: ${caught.message}`)
        } finally {
          setBusy(false)
        }
      }

      const runNow = async (routine) => {
        if (busy) return
        setBusy(true)
        try {
          const result = await apiPost('/routine/run', { id: routine.id })
          onToast?.(t('routineRunning'))
          if (result?.threadId) await onOpenThread?.(result.threadId)
        } catch (caught) {
          onToast?.(`${t('routineError')}: ${caught.message}`)
        } finally {
          setBusy(false)
        }
      }

      const remove = async (routine) => {
        if (!window.confirm(t('routineDeleteConfirm'))) return
        setBusy(true)
        try {
          await apiPost('/routine/delete', { id: routine.id, keepThread: true })
          await onRefresh?.()
          onToast?.(t('routineDeleted'))
        } catch (caught) {
          onToast?.(`${t('routineError')}: ${caught.message}`)
        } finally {
          setBusy(false)
        }
      }

      return h(
        'div',
        { className: 'gb-deck-scroll' },
        h(
          'div',
          { className: 'gb-deck-section' },
          h(
            'div',
            { className: 'gb-deck-section-head' },
            h('span', null, t('routineTitle')),
            h(
              'button',
              { type: 'button', className: 'gb-small-btn', onClick: startNew, disabled: busy },
              h(Icon, { name: 'plus', size: 12 }),
              t('routineNew'),
            ),
          ),
          h('p', { className: 'gb-deck-copy' }, t('routineHint')),
          editing
            ? h(
                'div',
                { className: 'gb-routine-form', onChange: () => setRoutineDirty(true) },
                h(
                  'label',
                  { className: 'gb-field' },
                  h('span', null, t('routineName')),
                  h('input', { value: title, maxLength: 80, onChange: (event) => setTitle(event.target.value) }),
                ),
                h(
                  'label',
                  { className: 'gb-field' },
                  h('span', null, t('routinePrompt')),
                  h('textarea', {
                    value: prompt,
                    rows: 3,
                    maxLength: 16000,
                    onChange: (event) => setPrompt(event.target.value),
                    placeholder: t('routinePromptPlaceholder'),
                  }),
                ),
                h(
                  'label',
                  { className: 'gb-field' },
                  h('span', null, t('routineSchedule')),
                  h(
                    'select',
                    { value: kind, onChange: (event) => setKind(event.target.value) },
                    h('option', { value: 'daily' }, t('routineDaily')),
                    h('option', { value: 'weekly' }, t('routineWeekly')),
                    h('option', { value: 'every' }, t('routineEvery')),
                    h('option', { value: 'cron', disabled: true }, `${t('routineCron')} · ${t('routineCronUnsupported')}`),
                  ),
                ),
                kind === 'daily' || kind === 'weekly'
                  ? h(
                      'label',
                      { className: 'gb-field' },
                      h('span', null, t('routineTime')),
                      h('input', { type: 'time', value: time, onChange: (event) => setTime(event.target.value) }),
                    )
                  : null,
                kind === 'weekly'
                  ? h(
                      'div',
                      { className: 'gb-field' },
                      h('span', null, t('routineWeekdays')),
                      h(
                        'div',
                        { className: 'gb-weekdays' },
                        [1, 2, 3, 4, 5, 6, 7].map((day) =>
                          h(
                            'button',
                            {
                              key: day,
                              type: 'button',
                              className: `gb-weekday${weekdays.includes(day) ? ' is-active' : ''}`,
                              onClick: () => {
                                setRoutineDirty(true)
                                setWeekdays((current) =>
                                  current.includes(day) ? current.filter((item) => item !== day) : [...current, day].sort((a, b) => a - b),
                                )
                              },
                            },
                            t(`weekday${day}`),
                          ),
                        ),
                      ),
                    )
                  : null,
                kind === 'every'
                  ? h(
                      'div',
                      { className: 'gb-field-row' },
                      h(
                        'label',
                        { className: 'gb-field' },
                        h('span', null, t('routineInterval')),
                        h('input', {
                          type: 'number',
                          min: 1,
                          value: interval,
                          onChange: (event) => setIntervalValue(event.target.value),
                        }),
                      ),
                      h(
                        'label',
                        { className: 'gb-field' },
                        h('span', null, '\u00a0'),
                        h(
                          'select',
                          { value: unit, onChange: (event) => setUnit(event.target.value) },
                          h('option', { value: 'minutes' }, t('routineMinutes')),
                          h('option', { value: 'hours' }, t('routineHours')),
                        ),
                      ),
                    )
                  : null,
                kind === 'cron'
                  ? h(
                      'label',
                      { className: 'gb-field' },
                      h('span', null, t('routineExpression')),
                      h('input', { value: expression, onChange: (event) => setExpression(event.target.value) }),
                    )
                  : null,
                error ? h('div', { className: 'gb-modal-error' }, h(Icon, { name: 'alert', size: 13 }), h('span', null, error)) : null,
                h(
                  'div',
                  { className: 'gb-routine-form-actions' },
                  h('button', { type: 'button', className: 'gb-ghost-btn', onClick: requestCloseEditor, disabled: busy }, t('cancel')),
                  h(
                    'button',
                    { type: 'button', className: 'gb-ghost-btn', onClick: () => save(true), disabled: busy },
                    h(Icon, { name: 'play', size: 12 }),
                    t('routineSaveRun'),
                  ),
                  h(
                    'button',
                    { type: 'button', className: 'gb-primary-btn', onClick: () => save(false), disabled: busy },
                    busy ? h(Spinner, { size: 12 }) : h(Icon, { name: 'check', size: 12 }),
                    t('routineSave'),
                  ),
                ),
              )
            : null,
          routines.length === 0
            ? h(
                EmptyState,
                {
                  icon: 'clock',
                  title: t('routineEmpty'),
                  hint: t('routineEmptyHint'),
                  className: 'gb-routine-empty',
                },
                h(
                  'div',
                  { className: 'gb-routine-presets' },
                  routinePresets.map((preset) =>
                    h(
                      'button',
                      {
                        key: preset.key,
                        type: 'button',
                        className: 'gb-routine-preset',
                        onClick: () => applyRoutinePreset(preset),
                        disabled: busy,
                      },
                      h(Icon, { name: preset.icon, size: 14 }),
                      h('span', null, preset.title),
                      h(Icon, { name: 'chevronRight', size: 12 }),
                    ),
                  ),
                ),
              )
            : h(
                'div',
                { className: 'gb-routine-list' },
                routines.map((routine) =>
                  h(
                    'div',
                    { key: routine.id, className: `gb-routine-card${routine.enabled ? '' : ' is-paused'}` },
                    h(
                      'div',
                      { className: 'gb-routine-main' },
                      h(
                        'div',
                        { className: 'gb-routine-head' },
                        h('span', { className: `gb-routine-dot${routine.enabled ? ' is-on' : ''}` }),
                        h('b', null, routine.title),
                        h('span', { className: 'gb-routine-schedule' }, scheduleText(routine, t)),
                      ),
                      h('div', { className: 'gb-routine-meta' }, routine.prompt),
                      h(
                        'div',
                        { className: 'gb-routine-foot' },
                        h('span', null, routine.enabled ? t('routineEnabled') : t('routinePaused')),
                        h('span', null, '·'),
                        h(
                          'span',
                          null,
                          routine.lastRunAt ? t('lastRun', { when: formatRelative(routine.lastRunAt, t) }) : t('neverRun'),
                        ),
                      ),
                    ),
                    h(
                      'div',
                      { className: 'gb-routine-actions' },
                      h(
                        'button',
                        { type: 'button', className: 'gb-ghost-btn', onClick: () => runNow(routine), disabled: busy },
                        h(Icon, { name: 'spark', size: 12 }),
                        t('routineRun'),
                      ),
                      h(
                        'button',
                        { type: 'button', className: 'gb-ghost-btn', onClick: () => beginEdit(routine), disabled: busy },
                        h(Icon, { name: 'pencil', size: 12 }),
                        t('routineEdit'),
                      ),
                      h(
                        'button',
                        { type: 'button', className: 'gb-ghost-btn', onClick: () => toggle(routine), disabled: busy },
                        routine.enabled ? t('routinePaused') : t('routineEnabled'),
                      ),
                      h(
                        'button',
                        { type: 'button', className: 'gb-danger-btn gb-routine-delete', onClick: () => remove(routine), disabled: busy },
                        h(Icon, { name: 'trash', size: 12 }),
                      ),
                    ),
                  ),
                ),
              ),
        ),
      )
    }

    function SkillsTab({ skills, t, onRun, onDelete, onCapture, busy, captureBusy }) {
      const list = Array.isArray(skills) ? skills : []
      return h(
        'div',
        { className: 'gb-deck-scroll' },
        h(
          'div',
          { className: 'gb-deck-section' },
          h(
            'div',
            { className: 'gb-deck-section-head' },
            h('span', null, t('skillTitle')),
            h('span', { className: 'gb-mono gb-muted' }, list.length),
          ),
          h('p', { className: 'gb-deck-copy' }, t('skillHint')),
          h(
            'button',
            { type: 'button', className: 'gb-small-btn', onClick: onCapture, disabled: captureBusy },
            captureBusy ? h(Spinner, { size: 12 }) : h(Icon, { name: 'spark', size: 13 }),
            t('skillSaveCurrent'),
          ),
          list.length === 0
            ? h(EmptyState, { icon: 'spark', title: t('skillEmpty') })
            : h(
                'div',
                { className: 'gb-skill-list' },
                list.map((skill) =>
                  h(
                    'div',
                    { className: 'gb-skill-row', key: skill.id },
                    h('div', { className: 'gb-skill-main' }, h('b', null, skill.title), h('small', null, truncateText(skill.prompt, 110))),
                    h(
                      'div',
                      { className: 'gb-skill-meta' },
                      skill.auto ? h('span', { className: 'gb-skill-badge' }, t('skillAuto')) : null,
                      h('span', null, `${t('skillUses')} ${skill.uses || 0}`),
                      h(
                        'span',
                        null,
                        `${t('skillSuccessRate')} ${
                          (skill.successes || 0) + (skill.failures || 0) === 0
                            ? '—'
                            : `${Math.round(((skill.successes || 0) / ((skill.successes || 0) + (skill.failures || 0))) * 100)}%`
                        }`,
                      ),
                      (skill.workflow?.length || skill.steps?.length)
                        ? h('span', null, `${skill.workflow?.length || skill.steps.length} ${t('steps')}`)
                        : null,
                      skill.params?.length ? h('span', null, `${skill.params.length} ${t('params')}`) : null,
                    ),
                    h(
                      'div',
                      { className: 'gb-skill-actions' },
                      h(
                        'button',
                        { type: 'button', className: 'gb-small-btn', onClick: () => onRun(skill), disabled: busy === skill.id },
                        busy === skill.id ? h(Spinner, { size: 11 }) : h(Icon, { name: 'spark', size: 11 }),
                        t('skillRun'),
                      ),
                      h(
                        'button',
                        { type: 'button', className: 'gb-ghost-btn', onClick: () => onDelete(skill) },
                        h(Icon, { name: 'trash', size: 11 }),
                        t('skillDelete'),
                      ),
                    ),
                  ),
                ),
              ),
        ),
      )
    }

    function NotificationsTab({ t, onToast, onOpenThread, stats, run, quota }) {
      const [config, setConfig] = useState(null)
      const [budget, setBudget] = useState(null)
      const [meeting, setMeeting] = useState(null)
      const [historyQuery, setHistoryQuery] = useState('')
      const [busy, setBusy] = useState(false)
      const [dirty, setDirty] = useState(false)
      const [loadError, setLoadError] = useState('')
      const [reloadKey, setReloadKey] = useState(0)
      useEffect(() => {
        let alive = true
        setLoadError('')
        Promise.all([apiGet('/notify'), apiGet('/budget'), apiGet('/meeting')])
          .then(([notifyData, budgetData, meetingData]) => {
            if (!alive) return
            setConfig(notifyData.config || null)
            setBudget(budgetData.budget || null)
            setMeeting({
              enabled: meetingData.enabled !== false,
              weekdaysOnly: meetingData.weekdaysOnly === true,
              onlyWhenWork: meetingData.onlyWhenWork === true,
              running: meetingData.running === true,
              lastDate: meetingData.lastDate || '',
              lastSummary: meetingData.lastSummary || '',
              groupId: meetingData.groupId || '',
              history: Array.isArray(meetingData.history) ? meetingData.history : [],
            })
          })
          .catch((error) => {
            if (alive) setLoadError(String(error?.message || error))
          })
        return () => {
          alive = false
        }
      }, [onToast, reloadKey])

      if (!config || !budget) {
        if (loadError) {
          return h(
            'div',
            { className: 'gb-deck-scroll' },
            h(
              'div',
              { className: 'gb-deck-error' },
              h(Icon, { name: 'alert', size: 13 }),
              h('span', null, `${t('settingsLoadFailed')}: ${loadError}`),
              h(
                'button',
                { type: 'button', className: 'gb-small-btn', onClick: () => setReloadKey((value) => value + 1) },
                t('settingsRetry'),
              ),
            ),
          )
        }
        return h('div', { className: 'gb-deck-scroll' }, h('div', { className: 'gb-deck-empty' }, h(Spinner, { size: 16 })))
      }
      const update = (patch) => {
        setDirty(true)
        setConfig((current) => ({ ...current, ...patch }))
      }
      const updateBudget = (patch) => {
        setDirty(true)
        setBudget((current) => ({ ...current, ...patch }))
      }
      const budgetProfiles = [
        { id: 'economy', label: t('budgetEconomy'), maxMs: 20 * 60 * 1000, maxTools: 80, maxTokens: 80_000 },
        { id: 'standard', label: t('budgetStandard'), maxMs: 40 * 60 * 1000, maxTools: 160, maxTokens: 200_000 },
        { id: 'deep', label: t('budgetDeep'), maxMs: 60 * 60 * 1000, maxTools: 300, maxTokens: 400_000 },
      ]
      const budgetPreset = budgetProfiles.find((profile) =>
        profile.maxMs === budget.maxMs && profile.maxTools === budget.maxTools && profile.maxTokens === budget.maxTokens,
      )?.id || 'custom'
      const usedTokens = (Number(stats?.inputTokens) || 0) + (Number(stats?.outputTokens) || 0) + (Number(stats?.reasoningTokens) || 0)
      const runUsedTokens = (Number(run?.inputTokens) || 0) + (Number(run?.outputTokens) || 0) + (Number(run?.reasoningTokens) || 0)
      const runMaxTokens = Number(run?.budget?.maxTokens) || Number(budget.maxTokens) || 0
      const save = async () => {
        if (!dirty || busy) return
        setBusy(true)
        let notifySaved = false
        try {
          const data = await apiPost('/notify', config)
          notifySaved = true
          setConfig(data.config)
          const budgetData = await apiPost('/budget', budget)
          setBudget(budgetData.budget)
          setDirty(false)
          onToast?.(t('settingsSaved'))
        } catch (error) {
          onToast?.(`${notifySaved ? t('budgetSaveFailed') : t('settingsSaveFailed')}: ${error.message}`)
        } finally {
          setBusy(false)
        }
      }
      const test = async () => {
        setBusy(true)
        try {
          const data = await apiPost('/notify/test', config)
          if (data.ok) onToast?.(t('notifyTested'))
          else onToast?.(`${t('notifyFailed')}: ${data.error || ''}`)
        } catch (error) {
          onToast?.(`${t('notifyFailed')}: ${error.message}`)
        } finally {
          setBusy(false)
        }
      }
      const updateMeeting = async (patch) => {
        try {
          const data = await apiPost('/meeting/config', patch)
          setMeeting((current) => ({ ...(current || {}), ...data }))
          onToast?.(t('meetingSaved'))
        } catch (error) {
          onToast?.(`${t('meetingFailed')}: ${error.message}`)
        }
      }
      const runMeeting = async () => {
        try {
          const data = await apiPost('/meeting/run', { force: true })
          onToast?.(data.ok ? t('meetingRunStarted') : data.error || t('meetingFailed'))
        } catch (error) {
          onToast?.(`${t('meetingFailed')}: ${error.message}`)
        }
      }
      const exportMinutes = async () => {
        try {
          const data = await apiGet('/meeting/export')
          const blob = new Blob([data.markdown || ''], { type: 'text/markdown;charset=utf-8' })
          const url = URL.createObjectURL(blob)
          const anchor = document.createElement('a')
          anchor.href = url
          anchor.download = data.filename || 'meeting-minutes.md'
          anchor.click()
          setTimeout(() => URL.revokeObjectURL(url), 2_000)
          onToast?.(t('meetingExported'))
        } catch (error) {
          onToast?.(`${t('meetingFailed')}: ${error.message}`)
        }
      }
      const historyRows = (meeting?.history || []).slice(1).filter((entry) => {
        const query = historyQuery.trim().toLowerCase()
        if (!query) return true
        return String(entry.date || '').includes(query) || String(entry.summary || '').toLowerCase().includes(query)
      })
      return h(
        'div',
        { className: 'gb-deck-scroll' },
        h(
          'div',
          { className: 'gb-deck-section' },
          h('div', { className: 'gb-deck-section-head' }, h('span', null, t('notifyTitle')), h('span', { className: 'gb-mono gb-muted' }, config.method)),
          h('p', { className: 'gb-deck-copy' }, t('notifyHint')),
          h(
            'label',
            { className: 'gb-field' },
            h('span', null, t('notifyEnabled')),
            h('select', { value: config.enabled ? '1' : '0', onChange: (event) => update({ enabled: event.target.value === '1' }) },
              h('option', { value: '1' }, t('notifyOn')),
              h('option', { value: '0' }, t('notifyOff')),
            ),
          ),
          h(
            'label',
            { className: 'gb-field' },
            h('span', null, t('notifyRemoteControl')),
            h(
              'select',
              { value: config.remoteControl ? '1' : '0', onChange: (event) => update({ remoteControl: event.target.value === '1' }) },
              h('option', { value: '1' }, t('notifyOn')),
              h('option', { value: '0' }, t('notifyOff')),
            ),
            h('small', null, t('notifyRemoteHint')),
          ),
          h(
            'label',
            { className: 'gb-field' },
            h('span', null, t('notifySuccessMode')),
            h(
              'select',
              { value: config.successMode || 'all', onChange: (event) => update({ successMode: event.target.value }) },
              h('option', { value: 'all' }, t('notifySuccessAll')),
              h('option', { value: 'failures' }, t('notifySuccessFailures')),
            ),
          ),
          h(
            'div',
            { className: 'gb-field-row' },
            h('label', { className: 'gb-field' }, h('span', null, t('notifyQuietStart')), h('input', { value: config.quietStart || '', onChange: (event) => update({ quietStart: event.target.value }), placeholder: '23:00' })),
            h('label', { className: 'gb-field' }, h('span', null, t('notifyQuietEnd')), h('input', { value: config.quietEnd || '', onChange: (event) => update({ quietEnd: event.target.value }), placeholder: '08:00' })),
          ),
          h(
            'label',
            { className: 'gb-field' },
            h('span', null, t('notifyInterval')),
            h('input', { type: 'number', min: 5, max: 300, value: config.minIntervalSec || 10, onChange: (event) => update({ minIntervalSec: Number(event.target.value) || 10 }) }),
          ),
          h(
            'label',
            { className: 'gb-field' },
            h('span', null, t('notifyMethod')),
            h('select', { value: config.method, onChange: (event) => update({ method: event.target.value }) },
              h('option', { value: 'smtp' }, t('notifySmtp')),
              h('option', { value: 'desktop' }, t('notifyDesktop')),
            ),
          ),
          config.method === 'smtp'
            ? h(
                'div',
                null,
                h('label', { className: 'gb-field' }, h('span', null, t('notifyEmail')), h('input', { value: config.email || '', onChange: (event) => update({ email: event.target.value }), placeholder: '123456@qq.com' })),
                h('label', { className: 'gb-field' }, h('span', null, t('notifyAuth')), h('input', { type: 'password', value: config.authCode || '', onChange: (event) => update({ authCode: event.target.value }), placeholder: 'QQ 邮箱 SMTP 授权码' })),
                h('label', { className: 'gb-field' }, h('span', null, t('notifyTo')), h('input', { value: config.to || '', onChange: (event) => update({ to: event.target.value }), placeholder: '123456@qq.com' })),
              )
            : h('label', { className: 'gb-field' }, h('span', null, t('notifyContact')), h('input', { value: config.contact || '', onChange: (event) => update({ contact: event.target.value }), placeholder: '文件传输助手' })),
          config.lastError ? h('div', { className: 'gb-deck-error' }, h(Icon, { name: 'alert', size: 13 }), h('span', null, config.lastError)) : null,
          h(
            'div',
            { className: 'gb-modal-foot-right' },
            h('button', { type: 'button', className: 'gb-ghost-btn', onClick: test, disabled: busy }, t('notifyTest')),
            h('button', { type: 'button', className: 'gb-primary-btn', onClick: save, disabled: busy || !dirty }, busy ? h(Spinner, { size: 12 }) : h(Icon, { name: 'check', size: 12 }), t('notifySave')),
          ),
        ),
        h(
          'div',
          { className: 'gb-deck-section' },
          h('div', { className: 'gb-deck-section-head' }, h('span', null, t('notifyStatus'))),
          h('div', { className: 'gb-deck-copy' }, config.lastSentAt ? `${t('lastSent')} ${formatRelative(config.lastSentAt, t)}` : t('notifyNoSend')),
        ),
        h(
          'div',
          { className: 'gb-deck-section' },
          h(
            'div',
            { className: 'gb-deck-section-head' },
            h('span', null, t('meetingTitle')),
            h('span', { className: 'gb-mono gb-muted' }, meeting?.lastDate || '—'),
          ),
          h('p', { className: 'gb-deck-copy' }, t('meetingHint')),
          h(
            'label',
            { className: 'gb-field' },
            h('span', null, t('meetingEnabled')),
            h(
              'select',
              {
                value: meeting?.enabled === false ? '0' : '1',
                onChange: (event) => updateMeeting({ enabled: event.target.value === '1' }),
              },
              h('option', { value: '1' }, t('notifyOn')),
              h('option', { value: '0' }, t('notifyOff')),
            ),
          ),
          h(
            'label',
            { className: 'gb-field' },
            h('span', null, t('meetingWeekdaysOnly')),
            h(
              'select',
              {
                value: meeting?.weekdaysOnly ? '1' : '0',
                onChange: (event) => updateMeeting({ weekdaysOnly: event.target.value === '1' }),
              },
              h('option', { value: '0' }, t('meetingEveryDay')),
              h('option', { value: '1' }, t('meetingWorkdays')),
            ),
          ),
          h(
            'label',
            { className: 'gb-field' },
            h('span', null, t('meetingOnlyWhenWork')),
            h(
              'select',
              {
                value: meeting?.onlyWhenWork ? '1' : '0',
                onChange: (event) => updateMeeting({ onlyWhenWork: event.target.value === '1' }),
              },
              h('option', { value: '0' }, t('meetingAlways')),
              h('option', { value: '1' }, t('meetingWhenWork')),
            ),
          ),
          h(
            'button',
            { type: 'button', className: 'gb-small-btn', disabled: meeting?.running, onClick: runMeeting },
            meeting?.running ? h(Spinner, { size: 12 }) : h(Icon, { name: 'spark', size: 12 }),
            t('meetingRunNow'),
          ),
          meeting?.lastSummary
            ? h(
                'div',
                { className: 'gb-meeting-minutes' },
                h(
                  'div',
                  { className: 'gb-meeting-minutes-head' },
                  h('span', null, t('meetingLastMinutes')),
                  h('span', { className: 'gb-mono' }, meeting.lastDate || ''),
                ),
                h('p', null, truncateText(meeting.lastSummary, 600)),
                h(
                  'div',
                  { className: 'gb-meeting-actions' },
                  meeting.groupId && onOpenThread
                    ? h(
                        'button',
                        {
                          type: 'button',
                          className: 'gb-small-btn',
                          onClick: () => onOpenThread(meeting.groupId),
                        },
                        t('openMeetingGroup'),
                      )
                    : null,
                  h(
                    'button',
                    { type: 'button', className: 'gb-small-btn', onClick: exportMinutes },
                    h(Icon, { name: 'arrowDown', size: 11 }),
                    t('meetingExport'),
                  ),
                ),
              )
            : h('p', { className: 'gb-deck-copy' }, t('meetingNoMinutes')),
          (meeting?.history || []).length > 1
            ? h(
                'div',
                { className: 'gb-meeting-history' },
                h('div', { className: 'gb-meeting-history-head' }, h('span', null, t('meetingHistory'))),
                h('input', {
                  className: 'gb-meeting-search',
                  value: historyQuery,
                  placeholder: t('meetingSearch'),
                  onChange: (event) => setHistoryQuery(event.target.value),
                }),
                historyRows.length === 0
                  ? h('p', { className: 'gb-deck-copy' }, t('meetingNoMatch'))
                  : historyRows.map((entry) =>
                      h(
                        'details',
                        { key: entry.date, className: 'gb-meeting-history-item' },
                        h(
                          'summary',
                          null,
                          h('span', null, entry.date),
                          h('span', { className: 'gb-mono' }, t('meetingChars', { n: entry.summary.length })),
                        ),
                        h('p', null, entry.summary),
                      ),
                    ),
              )
            : null,
        ),
        h(
          'div',
          { className: 'gb-deck-section' },
          h('div', { className: 'gb-deck-section-head' }, h('span', null, t('budgetTitle'))),
          h('p', { className: 'gb-deck-copy' }, t('budgetHint')),
          h(
            'label',
            { className: 'gb-field' },
            h('span', null, t('budgetPreset')),
            h(
              'select',
              {
                value: budgetPreset,
                onChange: (event) => {
                  const profile = budgetProfiles.find((item) => item.id === event.target.value)
                  if (profile) updateBudget({ maxMs: profile.maxMs, maxTools: profile.maxTools, maxTokens: profile.maxTokens })
                },
              },
              budgetPreset === 'custom' ? h('option', { value: 'custom', disabled: true }, t('budgetCustom')) : null,
              budgetProfiles.map((profile) => h('option', { key: profile.id, value: profile.id }, profile.label)),
            ),
          ),
          h('p', { className: 'gb-deck-copy' }, t('budgetUsage', { used: formatTokens(usedTokens), max: formatTokens(budget.maxTokens) })),
          h(
            'p',
            { className: 'gb-deck-copy' },
            run && run.status === 'running'
              ? t('budgetRunUsage', { used: formatTokens(runUsedTokens), max: formatTokens(runMaxTokens) })
              : t('budgetRunIdle'),
          ),
          quota
            ? h('p', { className: 'gb-deck-copy' }, t('budgetDailyUsage', { used: formatTokens(quota.tokens || 0), max: formatTokens(quota.limit || 0) }))
            : null,
          h(
            'div',
            { className: 'gb-field-row' },
            h('label', { className: 'gb-field' }, h('span', null, t('budgetMinutes')), h('input', { type: 'number', min: 1, max: 1440, value: Math.round((budget.maxMs || 0) / 60000), onChange: (event) => updateBudget({ maxMs: (Number(event.target.value) || 1) * 60000 }) })),
            h('label', { className: 'gb-field' }, h('span', null, t('budgetTools')), h('input', { type: 'number', min: 1, max: 10000, value: budget.maxTools || 1, onChange: (event) => updateBudget({ maxTools: Number(event.target.value) || 1 }) })),
          ),
          h('label', { className: 'gb-field' }, h('span', null, t('budgetTokens')), h('input', { type: 'number', min: 1000, max: 50000000, step: 1000, value: budget.maxTokens || 1000, onChange: (event) => updateBudget({ maxTokens: Number(event.target.value) || 1000 }) })),
          h('label', { className: 'gb-field' }, h('span', null, t('budgetDailyTokens')), h('input', { type: 'number', min: 1000, max: 50000000, step: 1000, value: budget.dailyTokens || 2000000, onChange: (event) => updateBudget({ dailyTokens: Number(event.target.value) || 2000000 }) }), h('small', null, t('budgetDailyHint'))),
        ),
      )
    }

    function ComputerPanel({ snap, t, offline, tab, setTab, onAssert, onClose, onToast, onReset, botId, onOpenThread, onRefresh, onRunSkill, onDeleteSkill, onCaptureSkill, skillBusy, captureBusy, onUndo, onCreateTeam }) {
      const [computer, setComputer] = useState(null)
      const [refreshTick, setRefreshTick] = useState(0)

      useEffect(() => {
        if (tab !== 'computer') return undefined
        let alive = true
        const load = async () => {
          try {
            const data = await apiGet(`/computer${botId ? `?botId=${encodeURIComponent(botId)}` : ''}`)
            if (alive) setComputer(data)
          } catch {
            /* telemetry is best-effort */
          }
        }
        load()
        const timer = setInterval(() => {
          if (!document.hidden) load()
        }, 6_000)
        return () => {
          alive = false
          clearInterval(timer)
        }
      }, [tab, refreshTick, botId])

      const refresh = (message) => {
        setRefreshTick((value) => value + 1)
        if (typeof message === 'string' && message) onToast?.(message)
      }

      return h(
        'aside',
        { className: 'gb-deck', 'aria-label': t('localComputer') },
        h(
          'div',
          { className: 'gb-deck-head' },
          h(
            'div',
            { className: 'gb-deck-title' },
            h(Icon, { name: 'rail', size: 18 }),
            h('span', { className: 'gb-deck-name' }, t('localComputer')),
          ),
          h(
            'div',
            { className: 'gb-deck-head-right' },
            h('span', { className: 'gb-live-pill' },
              h(StatusDot, { running: !offline, idle: offline }), t(offline ? 'offline' : 'live')),
            h(
              'button',
              { type: 'button', className: 'gb-icon-btn gb-deck-close', onClick: onClose, 'aria-label': t('close') },
              h(Icon, { name: 'close', size: 15 }),
            ),
          ),
        ),
        h(
          'div',
          { className: 'gb-tabs' },
          [
            ...(snap.desktop ? [['desktop', 'pointer']] : []),
            ['computer', 'computer'],
            ['activity', 'activity'],
            ['team', 'agents'],
            ['routines', 'clock'],
            ['skills', 'spark'],
            ['notify', 'send'],
            ['memory', 'brain'],
          ].map(([key, icon]) =>
            h(
              'button',
              {
                key,
                type: 'button',
                className: `gb-tab${tab === key ? ' is-active' : ''}`,
                'aria-pressed': tab === key,
                onClick: () => setTab(key),
              },
              h(Icon, { name: icon, size: 14 }),
              h('span', null, t(key)),
            ),
          ),
        ),
        tab === 'desktop' && snap.desktop
          ? h(DesktopTab, { key: snap.thread.id, snap, t, onRefresh, onAssert })
          : tab === 'computer'
          ? h(ComputerTab, { computer, t, onRefresh: refresh })
          : tab === 'activity'
            ? h(ActivityTab, { snap, t, onRetry: onReset, onUndo })
            : tab === 'team'
              ? h(TeamTab, { team: snap.team, roster: snap.roster, assignments: snap.assignments, onToast, onCreateTeam, t })
              : tab === 'routines'
                ? h(RoutinesTab, {
                    snap,
                    t,
                    onToast,
                    onRefresh,
                    onOpenThread,
                    botId,
                  })
                : tab === 'skills'
                  ? h(SkillsTab, {
                      skills: snap.skills,
                      t,
                      onRun: onRunSkill,
                      onDelete: onDeleteSkill,
                      onCapture: onCaptureSkill,
                      busy: skillBusy,
                      captureBusy,
                    })
                  : tab === 'notify'
                    ? h(NotificationsTab, { t, onToast, onOpenThread, stats: snap?.stats, run: snap?.run, quota: snap?.quota })
                    : h(MemoryTab, { t, onToast, botId }),
      )
    }

    function CheckpointCard({ checkpoint, t, onResume, busy }) {
      if (!checkpoint) return null
      const cleanPrompt = cleanProblemReason(checkpoint.prompt)
      const cleanError = cleanProblemReason(checkpoint.error)
      return h(
        'div',
        { className: 'gb-checkpoint' },
        h(
          'div',
          { className: 'gb-checkpoint-head' },
          h(Icon, { name: 'alert', size: 13 }),
          h('b', null, t('checkpointTitle')),
          h('span', { className: 'gb-mono gb-muted' }, formatRelative(checkpoint.at, t)),
        ),
        h('p', { className: 'gb-checkpoint-prompt' }, truncateText(cleanPrompt, 220)),
        cleanError ? h('p', { className: 'gb-checkpoint-error' }, truncateText(cleanError, 220)) : null,
        h(
          'div',
          { className: 'gb-checkpoint-actions' },
          h('span', { className: 'gb-checkpoint-hint' }, t('checkpointHint')),
          h(
            'button',
            { type: 'button', className: 'gb-small-btn', onClick: onResume, disabled: busy },
            busy ? h(Spinner, { size: 12 }) : h(Icon, { name: 'refresh', size: 12 }),
            t('resume'),
          ),
        ),
      )
    }

    function PendingPrompt({ question, approval, t, onAnswer, onApproval, onStop, onNative, submitting }) {
      const [answers, setAnswers] = useState({})

      useEffect(() => {
        setAnswers({})
      }, [question?.id])

      if (!question && !approval) return null

      const valueFor = (id) => answers[id] || { selected: [], custom: '' }
      const update = (id, patch) => {
        setAnswers((current) => ({
          ...current,
          [id]: { ...(current[id] || { selected: [], custom: '' }), ...patch },
        }))
      }
      const toggleOption = (item, label) => {
        const value = valueFor(item.id)
        if (item.multiSelect) {
          const selected = value.selected.includes(label)
            ? value.selected.filter((entry) => entry !== label)
            : [...value.selected, label]
          update(item.id, { selected })
          return
        }
        update(item.id, { selected: [label], custom: '' })
      }
      const setCustom = (item, custom) => {
        const value = valueFor(item.id)
        update(item.id, {
          custom,
          selected: item.multiSelect || !custom ? value.selected : [],
        })
      }
      const submit = () => {
        if (!question || submitting) return
        onAnswer(
          question.questions.map((item) => {
            const value = valueFor(item.id)
            return {
              id: item.id,
              selected: value.selected,
              ...(value.custom.trim() ? { custom: value.custom.trim() } : {}),
            }
          }),
        )
      }
      const skip = () => {
        if (!question || submitting) return
        onAnswer(question.questions.map((item) => ({ id: item.id, selected: [] })))
      }

      return h(
        'div',
        { className: 'gb-pending-wrap' },
        approval
          ? h(
              'div',
              { className: 'gb-pending is-approval' },
              h(
                'div',
                { className: 'gb-pending-head' },
                h('span', { className: 'gb-pending-kicker' }, t(approval.native ? 'approvalNativeKicker' : 'approvalKicker')),
                h('span', { className: 'gb-pending-title' }, t(approval.native ? 'approvalNativeTitle' : 'approvalTitle')),
              ),
              h(
                'div',
                { className: 'gb-pending-body' },
                h('div', { className: 'gb-pending-reason' }, h('span', null, `${approval.botName || t('tool_default')} · `), h('b', null, toolLabel(approval.toolName, t))),
                approval.reason ? h('p', null, approval.reason) : null,
                h('div', { className: 'gb-pending-hint' }, t(approval.toolName === 'cua-app-access' ? 'desktopAskHint'
                  : approval.toolName === 'cua-system-input' ? 'desktopInputHint' : approval.native ? 'approvalNativeHint' : 'approvalHint')),
              ),
              h(
                'div',
                { className: 'gb-pending-actions' },
                approval.native
                  ? [
                      h(
                        'button',
                        { key: 'stop', type: 'button', className: 'gb-pending-btn', onClick: onStop, disabled: submitting },
                        t('stop'),
                      ),
                      h(
                        'button',
                        { key: 'native', type: 'button', className: 'gb-pending-btn is-primary', onClick: onNative },
                        h(Icon, { name: 'computer', size: 12 }),
                        t('approvalNativeOpen'),
                      ),
                    ]
                  : [
                      h(
                        'button',
                        { key: 'deny', type: 'button', className: 'gb-pending-btn', disabled: submitting, onClick: () => onApproval('rejected') },
                        t('approvalDeny'),
                      ),
                      h(
                        'button',
                        { key: 'allow', type: 'button', className: 'gb-pending-btn is-primary', disabled: submitting, onClick: () => onApproval('allowed-once') },
                        submitting ? h(Spinner, { size: 12 }) : null,
                        t('approvalAllow'),
                      ),
                    ],
              ),
            )
          : null,
        question
          ? h(
              'div',
              { className: 'gb-pending' },
              h(
                'div',
                { className: 'gb-pending-head' },
                h('span', { className: 'gb-pending-kicker' }, t('questionKicker')),
                h('span', { className: 'gb-pending-title' }, t('questionTitle')),
                h('span', { className: 'gb-pending-count' }, `${question.questions.length}`),
              ),
              h(
                'div',
                { className: 'gb-pending-body' },
                question.questions.map((item, index) =>
                  h(
                    'div',
                    { className: 'gb-question', key: item.id || index },
                    item.header ? h('div', { className: 'gb-question-header' }, item.header) : null,
                    h('div', { className: 'gb-question-text' }, item.question),
                    item.detail ? h('pre', { className: 'gb-question-detail' }, item.detail) : null,
                    item.multiSelect ? h('div', { className: 'gb-question-multi' }, t('questionMulti')) : null,
                    (item.options || []).length > 0
                      ? h(
                          'div',
                          { className: 'gb-question-options' },
                          item.options.map((option) =>
                            h(
                              'button',
                              {
                                type: 'button',
                                key: option.label,
                                className: `gb-question-option${valueFor(item.id).selected.includes(option.label) ? ' is-active' : ''}`,
                                onClick: () => toggleOption(item, option.label),
                                title: option.description || option.label,
                              },
                              h('span', { className: 'gb-option-mark' }, valueFor(item.id).selected.includes(option.label) ? '✓' : ''),
                              h('span', null, option.label),
                            ),
                          ),
                        )
                      : null,
                    h(
                      'label',
                      { className: 'gb-question-custom' },
                      h('span', null, t('questionOther')),
                      h('input', {
                        value: valueFor(item.id).custom,
                        placeholder: '…',
                        onChange: (event) => setCustom(item, event.target.value),
                      }),
                    ),
                  ),
                ),
                h('div', { className: 'gb-pending-hint' }, t('questionHint')),
              ),
              h(
                'div',
                { className: 'gb-pending-actions' },
                h(
                  'button',
                  { type: 'button', className: 'gb-pending-btn', disabled: submitting, onClick: skip },
                  t('questionSkip'),
                ),
                h(
                  'button',
                  { type: 'button', className: 'gb-pending-btn is-primary', disabled: submitting, onClick: submit },
                  submitting ? h(Spinner, { size: 12 }) : null,
                  submitting ? t('questionSubmitting') : t('questionSubmit'),
                ),
              ),
            )
          : null,
      )
    }

    function LoadingScreen({ t, theme, error, onRetry }) {
      return h(
        'div',
        { className: 'gb-root gb-loading', 'data-theme': theme },
        h('style', null, CSS),
        h(
          'div',
          { className: 'gb-loading-card' },
          h(Orb, { size: 74, working: true }),
          h('div', { className: 'gb-kicker' }, error ? t('backendDown') : t('loading')),
          h('h1', null, error ? t('backendDown') : t('welcomeTitle')),
          h('p', null, error ? t('backendHint') : t('welcomeSub')),
          error ? h('code', { className: 'gb-error-code' }, error) : null,
          h(
            'button',
            { type: 'button', className: 'gb-primary-btn', onClick: onRetry },
            h(Icon, { name: 'refresh', size: 16 }),
            t('reload'),
          ),
        ),
      )
    }

    // The selected id always comes from the displayed snapshot. A later selection
    // supersedes an earlier one, even if the earlier request finishes last.
    function useThreadView() {
      const [{ snap, epoch }, setView] = useState({ snap: null, epoch: 0 })
      const [navigating, setNavigating] = useState(false)
      const requested = useRef(null)
      const committed = useRef(0)
      const isCurrent = useCallback(() => committed.current === epoch, [epoch])
      const navigate = useCallback(async (request, expectedId) => {
        const ticket = Symbol('navigation')
        requested.current = ticket
        setNavigating(true)
        try {
          const data = await request()
          if (ticket !== requested.current) return false
          if (!data?.thread?.id || (expectedId && data.thread.id !== expectedId)) {
            throw new Error('Invalid thread response')
          }
          committed.current = ticket
          setView({ snap: data, epoch: ticket })
          return true
        } catch (error) {
          if (ticket !== requested.current) return false
          throw error
        } finally {
          if (ticket === requested.current) {
            requested.current = null
            setNavigating(false)
          }
        }
      }, [])
      const setSnap = useCallback((update) => {
        setView((view) => {
          if (view.epoch !== epoch) return view
          const next = typeof update === 'function' ? update(view.snap) : update
          if (next?.thread?.id !== view.snap?.thread?.id || next?.ts < view.snap?.ts) return view
          return { ...view, snap: next }
        })
      }, [epoch])
      return { snap, setSnap, threadId: snap?.thread?.id, navigate, isCurrent, navigating, requested }
    }

    // Drafts and previews stay in this mounted panel. Async work keeps its
    // original thread and generation, so a reset cannot resurrect an upload.
    const emptyDraft = { text: '', files: [], quote: null, uploads: 0, sending: false, pending: null }
    const hasDraft = (entry) => Boolean(entry.text || entry.files.length || entry.quote || entry.uploads || entry.failed)
    function useThreadDraft(threadId, botId) {
      const [drafts, setDrafts] = useState(() => new Map())
      const cache = useRef(drafts)
      const editDraft = useCallback((change, generation) => {
        if (!threadId) return null
        const entry = cache.current.get(threadId) || emptyDraft
        if (generation && generation !== entry.generation) return null
        const patch = typeof change === 'function' ? change(entry) : change
        if (!patch) return null
        const next = { ...entry, ...patch, botId, generation: entry.generation || {} }
        const copy = new Map(cache.current)
        if (hasDraft(next) || next.sending || next.pending) copy.set(threadId, next)
        else copy.delete(threadId)
        cache.current = copy
        setDrafts(copy)
        return next
      }, [threadId, botId])
      const forgetDrafts = useCallback((matches) => {
        const next = new Map(cache.current)
        for (const [id, entry] of next) {
          if (matches(id, entry)) next.delete(id)
        }
        cache.current = next
        setDrafts(next)
      }, [])
      const setDraft = useCallback((value) => {
        return editDraft(({ text }) => ({ text: typeof value === 'function' ? value(text) : value }))
      }, [editDraft])
      const setQuoteTarget = useCallback((quote) => editDraft({ quote }), [editDraft])
      const setPending = useCallback((pending) => editDraft({ pending }), [editDraft])
      const draftIds = useMemo(() => new Set([...drafts].filter(([, item]) => hasDraft(item)).map(([id]) => id)), [drafts])
      return { entry: drafts.get(threadId) || emptyDraft, editDraft, forgetDrafts, setDraft, setQuoteTarget, setPending, draftIds }
    }

    function App({ ctx }) {
      const tick = useLocaleTick(ctx)
      const t = useCallback((key, params) => translate(ctx, key, params), [ctx, tick])
      const [booted, setBooted] = useState(false)
      const [bootError, setBootError] = useState(null)
      const { snap, setSnap, threadId, navigate, isCurrent, navigating, requested } = useThreadView()
      const { entry, editDraft, forgetDrafts, setDraft, setQuoteTarget, setPending, draftIds } =
        useThreadDraft(threadId, snap?.thread?.botId)
      const { text: draft, files: attachments, quote: quoteTarget, pending: outgoing, failed } = entry
      const sending = navigating || entry.sending
      const pending = outgoing && !(snap?.items || []).some(
        (item) => item.kind === 'user' && item.text === outgoing.text &&
          !outgoing.before.has(item.id ?? item.seq ?? item.time),
      ) ? outgoing : null
      const uploading = entry.uploads > 0
      const [searchOpen, setSearchOpen] = useState(false)
      const [overviewOpen, setOverviewOpen] = useState(false)
      const [messageJump, setMessageJump] = useState(null)
      const [contextView, setContextView] = useState(null)
      const [unavailableThreads, setUnavailableThreads] = useState(0)
      const [searchQuery, setSearchQuery] = useState('')
      const [searchScope, setSearchScope] = useState('thread')
      const [searchResults, setSearchResults] = useState([])
      const [searchOffset, setSearchOffset] = useState(0)
      const [searchTotal, setSearchTotal] = useState(0)
      const [searchRetry, setSearchRetry] = useState(0)
      const [searchBusy, setSearchBusy] = useState(false)
      const [searchError, setSearchError] = useState('')
      const [pinnedOpen, setPinnedOpen] = useState(false)
      const [pinsOpen, setPinsOpen] = useState(false)
      const [replayOpen, setReplayOpen] = useState(false)
      const [theme, setTheme] = useState(() => {
        try {
          const saved = localStorage.getItem('dsh-bot-theme')
          return ['dark', 'warm', 'ink', 'aurora', 'ember'].includes(saved) ? saved : 'dark'
        } catch {
          return 'dark'
        }
      })
      const [difficulty, setDifficulty] = useState(() => {
        try {
          return localStorage.getItem('dsh-bot-difficulty') || 'standard'
        } catch {
          return 'standard'
        }
      })
      const [pinsList, setPinsList] = useState([])
      const [dismissedUpdate, setDismissedUpdate] = useState(() => {
        try {
          return localStorage.getItem('dsh-bot-dismissed-update') || ''
        } catch {
          return ''
        }
      })
      const [stalled, setStalled] = useState(false)
      const progressRef = useRef({ at: Date.now(), key: '' })
      const [guideOpen, setGuideOpen] = useState(false)
      const [guideStep, setGuideStep] = useState(0)
      const closeGuide = useCallback(() => {
        try {
          localStorage.setItem('dsh-bot-guide-v1', '1')
        } catch {
          /* dismissal is optional */
        }
        setGuideOpen(false)
        setGuideStep(0)
      }, [])
      useEffect(() => {
        if (!booted) return
        try {
          if (!localStorage.getItem('dsh-bot-guide-v1')) {
            setGuideStep(0)
            setGuideOpen(true)
          }
        } catch {
          /* localStorage is optional */
        }
      }, [booted])
      const [pinsBusy, setPinsBusy] = useState(false)
      const [stopping, setStopping] = useState(false)
      const [answerBusy, setAnswerBusy] = useState(false)
      const [resuming, setResuming] = useState(false)
      const [undoing, setUndoing] = useState(false)
      const [skillBusy, setSkillBusy] = useState(null)
      const [captureBusy, setCaptureBusy] = useState(false)
      const [catalog, setCatalog] = useState(null)
      const [botEditor, setBotEditor] = useState(null)
      const [groupEditor, setGroupEditor] = useState(null)
      const [offline, setOffline] = useState(false)
      const [toast, setToast] = useState(null)
      const [tab, setTab] = useState('desktop')
      const panelRef = useRef(null)
      const [rightOpen, setRightOpen] = useState(false)
      const [railOpen, setRailOpen] = useState(false)
      const [railPinned, setRailPinned] = useState(() => {
        try {
          return localStorage.getItem(STORAGE_RAIL) !== '0'
        } catch {
          return true
        }
      })
      // DSH owns the window. Only the center panel's width is available to this plugin.
      React.useLayoutEffect(() => {
        if (booted && panelRef.current) setRightOpen(panelRef.current.clientWidth > 1500)
      }, [booted])
      const toggleRail = () => {
        const width = panelRef.current?.clientWidth || 0
        if (width <= 1100) {
          setRightOpen(false)
          setRailOpen((open) => !open)
        } else if (width <= 1500 && rightOpen) {
          setRightOpen(false)
          setRailPinned(true)
        } else {
          setRailPinned((pinned) => !pinned)
        }
      }
      useEffect(() => {
        const root = panelRef.current
        if (!root || !(rightOpen || railOpen)) return undefined
        const backdrop = root.querySelector(rightOpen ? '.gb-deck-backdrop' : '.gb-rail-backdrop')
        if (!backdrop?.getClientRects().length) return undefined
        const trigger = root.querySelector(rightOpen ? '.gb-desktop-toggle' : '.gb-rail-toggle')
        const drawer = root.querySelector(rightOpen ? '.gb-deck' : '.gb-rail')
        if (!drawer) return undefined
        drawer.querySelector(rightOpen ? '.gb-deck-close' : '.gb-rail-close')?.focus({ preventScroll: true })
        const onKey = (event) => {
          if (event.defaultPrevented || !backdrop.getClientRects().length) return
          if (event.key === 'Escape' && !event.target?.closest?.('input, textarea, select, .gb-routine-form')) {
            event.stopPropagation()
            if (rightOpen) setRightOpen(false)
            else setRailOpen(false)
            trigger?.focus({ preventScroll: true })
          }
          cycleFocus(drawer, event)
        }
        drawer.addEventListener('keydown', onKey)
        return () => drawer.removeEventListener('keydown', onKey)
      }, [railOpen, rightOpen])
      const [voice, setVoice] = useState(() => {
        try {
          return localStorage.getItem(STORAGE_VOICE) === '1'
        } catch {
          return false
        }
      })
      const [bootNonce, setBootNonce] = useState(0)
      const inputRef = useRef(null)
      const insertedDraft = useRef(null)
      const insertDraft = useCallback((value) => {
        insertedDraft.current = setDraft(value)
      }, [setDraft])
      React.useLayoutEffect(() => {
        // Target only the committed insertion. A keystroke or a task switch
        // must never inherit a pending selection from a different draft.
        const target = insertedDraft.current
        insertedDraft.current = null
        const field = inputRef.current
        if (!target || target !== entry || !field) return
        field.focus({ preventScroll: true })
        field.setSelectionRange(field.value.length, field.value.length)
        field.scrollTop = field.scrollHeight
      }, [entry, threadId])
      const scrollRef = useRef(null)
      const stickRef = useRef(true)
      const jumpLockRef = useRef(false)
      const [stick, setStick] = useState(true)
      const prevRunningRef = useRef(false)
      const lastQuestionNotifiedRef = useRef(null)
      const lastSpokenSeqRef = useRef(0)
      const spokenReadyRef = useRef(false)
      const toastTimerRef = useRef(null)
      const noticePermissionRef = useRef(false)
      const [olderItems, setOlderItems] = useState([])
      const [historyHasMore, setHistoryHasMore] = useState(false)
      const [historyBusy, setHistoryBusy] = useState(false)
      const historyAnchorRef = useRef(null)

      const showToast = useCallback((message) => {
        setToast(message)
        if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
        toastTimerRef.current = setTimeout(() => setToast(null), 3200)
      }, [])

      useEffect(() => {
        return () => {
          if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
        }
      }, [])

      React.useLayoutEffect(() => {
        setOlderItems([])
        setHistoryHasMore(Boolean(snap?.channelHistory?.hasMore))
        setHistoryBusy(false)
        setPinnedOpen(false)
        historyAnchorRef.current = null
        spokenReadyRef.current = false
        prevRunningRef.current = false
        progressRef.current = { at: Date.now(), key: '' }
        setStalled(false)
      }, [isCurrent])

      useEffect(() => {
        if (olderItems.length === 0) setHistoryHasMore(Boolean(snap?.channelHistory?.hasMore))
      }, [snap?.channelHistory?.hasMore, threadId])

      useEffect(() => {
        const anchor = historyAnchorRef.current
        const element = scrollRef.current
        if (!anchor || !element) return
        element.scrollTop = element.scrollHeight - anchor.height + anchor.top
        historyAnchorRef.current = null
      }, [olderItems.length])

      useEffect(() => {
        const key = `${snap?.items?.length || 0}:${snap?.stream?.text?.length || 0}:${snap?.approval?.id || ''}:${snap?.question?.id || ''}`
        if (progressRef.current.key !== key) {
          progressRef.current = { at: Date.now(), key }
          setStalled(false)
        }
      }, [snap?.items?.length, snap?.stream?.text, snap?.approval?.id, snap?.question?.id])

      useEffect(() => {
        const isRunning = Boolean(snap?.thread?.running)
        if (!isRunning) {
          setStalled(false)
          return undefined
        }
        const timer = setInterval(() => {
          if (Date.now() - progressRef.current.at > 90_000) setStalled(true)
        }, 5_000)
        return () => clearInterval(timer)
      }, [snap?.thread?.running])

      const loadEarlier = useCallback(async () => {
        const channelId = snap?.channel?.id
        if (!channelId || historyBusy || !historyHasMore) return
        const cursor = olderItems.length
          ? Number(olderItems[0].time) || 0
          : Number(snap?.channelHistory?.oldestTime) || 0
        if (!cursor) return
        const beforeId = olderItems[0]?.id || snap?.channelHistory?.oldestId || ''
        const params = new URLSearchParams({ threadId: channelId, before: cursor, beforeId, limit: 40 })
        const element = scrollRef.current
        historyAnchorRef.current = element ? { height: element.scrollHeight, top: element.scrollTop } : null
        setHistoryBusy(true)
        try {
          const data = await apiGet('/channel/messages?' + params)
          if (!isCurrent()) return
          const page = Array.isArray(data.messages) ? data.messages : []
          setOlderItems((current) => {
            const seen = new Set(current.map((item) => item.id))
            return [...page.filter((item) => !seen.has(item.id)), ...current]
          })
          setHistoryHasMore(Boolean(data.hasMore))
        } catch (error) {
          if (!isCurrent()) return
          historyAnchorRef.current = null
          showToast(error.message)
        } finally {
          if (isCurrent()) setHistoryBusy(false)
        }
      }, [snap, olderItems, historyBusy, historyHasMore, showToast, isCurrent])

      useEffect(() => {
        let alive = true
        setBooted(false)
        setBootError(null)
        navigate(() => apiGet('/bootstrap'))
          .then((selected) => {
            if (!alive || !selected) return
            setBooted(true)
          })
          .catch((error) => {
            if (alive) setBootError(error.message)
          })
        return () => {
          alive = false
        }
      }, [bootNonce, navigate])

      useEffect(() => {
        if (!threadId || !booted) return undefined
        let alive = true
        let timer = null
        let busy = false
        let delay = 900
        const schedule = (ms) => {
          if (!alive) return
          if (timer) clearTimeout(timer)
          timer = setTimeout(tick, ms)
        }
        const tick = async () => {
          if (!alive || document.hidden || busy) return
          busy = true
          try {
            const data = await apiGet(`/state?thread=${encodeURIComponent(threadId)}`)
            if (!alive || !isCurrent()) return
            setSnap(data)
            setOffline(false)
            const active = Boolean(
              data.thread?.running ||
                data.stream ||
                data.approval ||
                data.question ||
                data.checkpoint?.running,
            )
            delay = active ? 900 : 3000
          } catch (error) {
            if (!alive || !isCurrent()) return
            setOffline(true)
            delay = 3000
            if (!requested.current && String(error?.message || '').includes('任务不存在')) {
              forgetDrafts((id) => id === threadId)
              await navigate(() => apiGet('/bootstrap')).catch(() => false)
            }
          } finally {
            busy = false
            if (alive && !document.hidden) schedule(delay)
          }
        }
        tick()
        const onVisible = () => {
          if (!document.hidden && !busy) schedule(0)
        }
        document.addEventListener('visibilitychange', onVisible)
        return () => {
          alive = false
          if (timer) clearTimeout(timer)
          document.removeEventListener('visibilitychange', onVisible)
        }
      }, [threadId, booted, isCurrent, navigate, requested, forgetDrafts, setSnap])

      useEffect(() => {
        if (outgoing && !pending) setPending(null)
      }, [outgoing, pending, setPending])

      useEffect(() => {
        if (!pending) return undefined
        const timer = setTimeout(() => setPending(null), Math.max(0, pending.at + 20_000 - Date.now()))
        return () => clearTimeout(timer)
      }, [pending, setPending])

      useEffect(() => {
        const element = scrollRef.current
        if (!element) return
        if (stickRef.current) element.scrollTop = element.scrollHeight
      }, [threadId, snap?.thread?.id, snap?.items?.length, snap?.stream?.text, snap?.approval?.id, snap?.question?.id, pending])

      useEffect(() => {
        if (!booted) return
        jumpLockRef.current = false
        stickRef.current = true
        setStick(true)
        const element = scrollRef.current
        if (!element) return
        const previousBehavior = element.style.scrollBehavior
        element.style.scrollBehavior = 'auto'
        element.scrollTop = element.scrollHeight
        requestAnimationFrame(() => {
          if (!scrollRef.current) return
          scrollRef.current.scrollTop = scrollRef.current.scrollHeight
          scrollRef.current.style.scrollBehavior = previousBehavior
        })
      }, [threadId, booted])

      useEffect(() => {
        const element = scrollRef.current
        if (!element) return undefined
        const onScroll = () => {
          if (jumpLockRef.current) return
          const next = element.scrollHeight - element.scrollTop - element.clientHeight < 90
          if (stickRef.current !== next) {
            stickRef.current = next
            setStick(next)
          }
        }
        element.addEventListener('scroll', onScroll, { passive: true })
        return () => element.removeEventListener('scroll', onScroll)
      }, [booted])

      useEffect(() => {
        try {
          localStorage.setItem('dsh-bot-theme', theme)
        } catch {
          /* theme is optional */
        }
      }, [theme])

      useEffect(() => {
        try {
          localStorage.setItem('dsh-bot-difficulty', difficulty)
        } catch {
          /* difficulty is optional */
        }
      }, [difficulty])

      useEffect(() => {
        const saved = snap?.thread?.difficulty
        if (saved === 'simple' || saved === 'standard' || saved === 'hard') {
          setDifficulty(saved)
        }
      }, [threadId, snap?.thread?.difficulty])

      useEffect(() => {
        const running = Boolean(snap?.thread?.running)
        const was = prevRunningRef.current
        prevRunningRef.current = running
        if (
          was &&
          !running &&
          document.hidden &&
          typeof Notification !== 'undefined' &&
          Notification.permission === 'granted'
        ) {
          try {
            new Notification(t('notifTitle'), { body: t('notifBody') })
          } catch {
            /* notifications are optional */
          }
        }
      }, [snap?.thread?.running, t])

      useEffect(() => {
        const question = snap?.question
        if (!question?.id) {
          lastQuestionNotifiedRef.current = null
          return
        }
        if (question.id === lastQuestionNotifiedRef.current) return
        lastQuestionNotifiedRef.current = question.id
        if (
          document.hidden &&
          typeof Notification !== 'undefined' &&
          Notification.permission === 'granted'
        ) {
          try {
            new Notification(t('questionTitle'), { body: question.question || t('questionTitle') })
          } catch {
            /* notifications are optional */
          }
        }
      }, [snap?.question?.id, t])

      useEffect(() => {
        const items = snap?.items || []
        const maxSeq = items.reduce((value, item) => Math.max(value, Number(item.seq) || 0), 0)
        if (!spokenReadyRef.current) {
          spokenReadyRef.current = true
          lastSpokenSeqRef.current = maxSeq
          return
        }
        if (voice) {
          const fresh = items.filter((item) => item.kind === 'assistant' && Number(item.seq) > lastSpokenSeqRef.current && item.text)
          if (fresh.length > 0) speakText(fresh[fresh.length - 1].text, t)
        }
        lastSpokenSeqRef.current = Math.max(lastSpokenSeqRef.current, maxSeq)
      }, [snap?.items, voice, t])

      useEffect(() => {
        try {
          localStorage.setItem(STORAGE_VOICE, voice ? '1' : '0')
        } catch {
          /* ignore */
        }
      }, [voice])

      useEffect(() => {
        try {
          localStorage.setItem(STORAGE_RAIL, railPinned ? '1' : '0')
        } catch {
          /* ignore */
        }
      }, [railPinned])

      const focusComposer = useCallback(() => {
        requestAnimationFrame(() => inputRef.current?.focus())
      }, [])

      const refreshSnapshot = useCallback(async () => {
        if (!threadId) return null
        try {
          const data = await apiGet(`/state?thread=${encodeURIComponent(threadId)}`)
          if (!isCurrent()) return null
          setSnap(data)
          setOffline(false)
          return data
        } catch (error) {
          showToast(error.message)
          return null
        }
      }, [showToast, threadId, isCurrent, setSnap])

      const undoSnapshot = useCallback(async (id) => {
        if (!id || undoing) return
        setUndoing(true)
        try {
          await apiPost('/snapshot/restore', { id })
          showToast(t('undoDone'))
          await refreshSnapshot()
        } catch (error) {
          showToast(`${t('undoFailed')}: ${error.message}`)
        } finally {
          setUndoing(false)
        }
      }, [refreshSnapshot, showToast, t, undoing])

      const openThread = useCallback(
        async (id) => {
          if (!id) return false
          try {
            if (!(await navigate(() => apiPost('/open', { threadId: id }), id))) return false
            setRailOpen(false)
            setOffline(false)
            focusComposer()
            return true
          } catch (error) {
            showToast(error.message)
            return false
          }
        },
        [focusComposer, navigate, showToast],
      )

      const renameThread = useCallback(
        async (title) => {
          if (!threadId || !title) return
          try {
            const data = await apiPost('/thread/rename', { threadId, title })
            const updated = data.thread
            setSnap((current) => {
              if (!current || !updated || current.thread?.id !== updated.id) return current
              return {
                ...current,
                thread: { ...(current.thread || {}), ...updated },
                threads: (current.threads || []).map((item) =>
                  item.id === updated.id ? { ...item, ...updated } : item,
                ),
                channel: current.channel ? { ...current.channel, name: title } : current.channel,
              }
            })
            showToast(t('renamed'))
          } catch (error) {
            showToast(error.message)
          }
        },
        [threadId, showToast, t, setSnap],
      )

      const pinThread = useCallback(
        async (thread) => {
          if (!thread?.id) return
          try {
            const data = await apiPost('/thread/pin', { threadId: thread.id, pinned: !thread.pinned })
            setSnap((current) =>
              current
                ? {
                    ...current,
                    threads: (current.threads || []).map((item) =>
                      item.id === data.thread.id ? { ...item, ...data.thread } : item,
                    ),
                  }
                : current,
            )
          } catch (error) {
            showToast(error.message)
          }
        },
        [showToast, setSnap],
      )

      const reorderThreads = useCallback(
        async (threadIds) => {
          if (!Array.isArray(threadIds) || threadIds.length === 0) return
          try {
            const data = await apiPost('/thread/reorder', { threadIds })
            setSnap((current) => (current ? { ...current, threads: data.threads || current.threads } : current))
          } catch (error) {
            showToast(error.message)
          }
        },
        [showToast, setSnap],
      )

      const archiveThread = useCallback(
        async (archived) => {
          if (!threadId) return
          try {
            const selected = await navigate(async () => {
              await apiPost('/thread/archive', { threadId, archived })
              return archived ? apiGet('/bootstrap') : apiPost('/open', { threadId })
            })
            if (!selected) return
            showToast(archived ? t('archived') : t('unarchived'))
          } catch (error) {
            showToast(error.message)
          }
        },
        [threadId, showToast, t, navigate],
      )

      const resumeCheckpoint = useCallback(async () => {
        if (!threadId || resuming) return
        setResuming(true)
        try {
          await apiPost('/resume', { threadId })
          setSnap((current) => (current ? { ...current, checkpoint: null } : current))
          showToast(t('resumed'))
        } catch (error) {
          showToast(error.message)
        } finally {
          setResuming(false)
        }
      }, [resuming, showToast, t, threadId, setSnap])

      const captureSkill = useCallback(async () => {
        if (!threadId || captureBusy) return
        setCaptureBusy(true)
        try {
          const data = await apiPost('/skill/capture', { threadId })
          setSnap((current) => (current ? { ...current, skills: data.skills, quality: current.quality } : current))
          showToast(t('skillSaved'))
        } catch (error) {
          showToast(`${t('skillSaveFailed')}: ${error.message}`)
        } finally {
          setCaptureBusy(false)
        }
      }, [captureBusy, showToast, t, threadId, setSnap])

      const runSkill = useCallback(
        async (skill) => {
          if (!skill || skillBusy) return
          setSkillBusy(skill.id)
          try {
            const selected = await navigate(async () => {
              const data = await apiPost('/skill/run', { id: skill.id })
              return apiPost('/open', { threadId: data.threadId })
            })
            if (!selected) return
            setRailOpen(false)
            focusComposer()
            setRightOpen(false)
            showToast(t('skillRunning'))
          } catch (error) {
            showToast(`${t('skillRunFailed')}: ${error.message}`)
          } finally {
            setSkillBusy(null)
          }
        },
        [navigate, focusComposer, showToast, skillBusy, t],
      )

      const deleteSkill = useCallback(async (skill) => {
        if (!skill) return
        try {
          const data = await apiPost('/skill/delete', { id: skill.id })
          setSnap((current) => (current ? { ...current, skills: data.skills } : current))
          showToast(t('skillDeleted'))
        } catch (error) {
          showToast(error.message)
        }
      }, [showToast, t, setSnap])

      const createTask = useCallback(async () => {
        try {
          if (!(await navigate(() => apiPost('/new', { botId: snap?.activeBotId })))) return
          setRailOpen(false)
          focusComposer()
        } catch (error) {
          showToast(`${t('newTaskFailed')}: ${error.message}`)
        }
      }, [focusComposer, navigate, showToast, t, snap?.activeBotId])

      const selectBot = useCallback(
        async (botId) => {
          if (!botId) return false
          try {
            if (!(await navigate(() => apiPost('/bot/select', { botId })))) return false
            focusComposer()
            return true
          } catch (error) {
            showToast(error.message)
            return false
          }
        },
        [focusComposer, navigate, showToast],
      )

      const openBotEditor = useCallback(
        async (bot) => {
          setBotEditor(bot || { id: null, name: '', emoji: '◉' })
          if (catalog) return
          try {
            const data = await apiGet('/catalog')
            setCatalog(data)
          } catch (error) {
            setCatalog({ presets: [], providers: [] })
            showToast(`${t('catalogFailed')}: ${error.message}`)
          }
        },
        [catalog, showToast, t],
      )

      const saveGroup = useCallback(
        async (data) => {
          const payload = {
            name: data.name,
            emoji: data.emoji,
            memberIds: data.memberIds,
          }
          if (data.threadId) {
            await navigate(() => apiPost('/channel/update', { threadId: data.threadId, ...payload }), data.threadId)
            setGroupEditor(null)
            showToast(t('groupUpdated'))
          } else {
            await navigate(() => apiPost('/channel/create', payload))
            setGroupEditor(null)
            showToast(t('groupCreated'))
          }
        },
        [showToast, t, navigate],
      )

      const deleteGroup = useCallback(
        async (group) => {
          if (!group?.id) return
          await navigate(async () => {
            const next = await apiPost('/channel/delete', { threadId: group.id })
            forgetDrafts((id) => id === group.id)
            return next
          })
          setGroupEditor(null)
          showToast(t('groupDeleted'))
        },
        [showToast, t, navigate, forgetDrafts],
      )

      const openGroupEditor = useCallback(
        (group) => {
          setGroupEditor(group || { id: null, name: '', emoji: '◈', memberIds: [] })
        },
        [],
      )

      const addSpecialist = useCallback(() => {
        openBotEditor({ id: null, name: '', emoji: '🤖', tagline: '', persona: '', role: 'member' })
      }, [openBotEditor])

      const retryModel = useCallback(async () => {
        try {
          await apiPost('/model/refresh', {})
          const boot = await refreshSnapshot()
          if (!boot) return
          showToast(boot.modelReady ? t('modelConnected') : t('modelMissingHint'))
        } catch (error) {
          showToast(error.message)
        }
      }, [refreshSnapshot, showToast, t])

      const insertMention = useCallback((name) => {
        insertDraft((previous) => {
          const base = previous && !previous.endsWith(' ') ? `${previous} ` : previous
          return `${base}@${name} `
        })
      }, [insertDraft])

      const saveBot = useCallback(
        async (data) => {
          try {
            if (data.id) {
              const saved = await apiPost('/bot/update', { ...data, botId: data.id })
              await refreshSnapshot()
              setBotEditor(null)
              if (saved?.privilege && saved.privilege.ok === false) {
                showToast(`${t('botUpdated')} · ${t('privilegeLiveFailed')}: ${saved.privilege.error || ''}`)
              } else {
                showToast(t('botUpdated'))
              }
            } else {
              await navigate(() => apiPost('/bot/create', data))
              setBotEditor(null)
              showToast(t('botCreated'))
            }
          } catch (error) {
            throw error
          }
        },
        [refreshSnapshot, showToast, t, navigate],
      )

      const deleteBot = useCallback(
        async (bot) => {
          if (!bot?.id) return
          try {
            await navigate(async () => {
              const next = await apiPost('/bot/delete', { botId: bot.id })
              forgetDrafts((id, item) => item.botId === bot.id)
              return next
            })
            setBotEditor(null)
            showToast(t('botDeleted'))
          } catch (error) {
            throw error
          }
        },
        [showToast, t, navigate, forgetDrafts],
      )

      const panelOwnsShortcut = (event) => {
        if (event.defaultPrevented || event.isComposing || !panelRef.current) return false
        if (event.target !== document.body && (!(event.target instanceof Node) || !panelRef.current.contains(event.target))) return false
        return !event.target?.closest?.('[role=dialog], .gb-modal-backdrop')
      }
      useEffect(() => {
        const onKey = (event) => {
          if (!panelOwnsShortcut(event)) return
          if ((event.ctrlKey || event.metaKey) && !event.shiftKey && String(event.key).toLowerCase() === 'n') {
            event.preventDefault()
            createTask()
          }
          if ((event.ctrlKey || event.metaKey) && event.shiftKey && String(event.key).toLowerCase() === 'c') {
            event.preventDefault()
            setRailOpen(false)
            setRightOpen((value) => !value)
          }
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [createTask])

      const deleteTask = useCallback(
        async (thread) => {
          if (!thread) return
          if (!window.confirm(t('deleteConfirm'))) return
          try {
            await navigate(async () => {
              await apiPost('/delete', { threadId: thread.id })
              forgetDrafts((id) => id === thread.id)
              return apiGet('/bootstrap')
            })
          } catch (error) {
            showToast(error.message)
          }
        },
        [showToast, t, navigate, forgetDrafts],
      )

      const resetTask = useCallback(async () => {
        if (!threadId) return
        if (!window.confirm(t('resetConfirm'))) return
        try {
          await navigate(async () => {
            const data = await apiPost('/reset', { threadId })
            forgetDrafts((id) => id === threadId)
            return data
          }, threadId)
          showToast(t('sessionReset'))
        } catch (error) {
          showToast(`${t('resetFailed')}: ${error.message}`)
        }
      }, [showToast, t, threadId, navigate, forgetDrafts])

      const requestNotifications = useCallback(() => {
        if (noticePermissionRef.current) return
        noticePermissionRef.current = true
        try {
          if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
            Notification.requestPermission().catch(() => undefined)
          }
        } catch {
          /* ignore */
        }
      }, [])

      const uploadFiles = useCallback(
        async (fileList) => {
          const files = Array.from(fileList || [])
          if (files.length === 0) return
          const batch = editDraft(({ uploads, files: attached }) => {
            const slots = Math.max(0, 8 - attached.length - uploads)
            if (files.length > slots) {
              files.length = slots
              showToast(t('uploadLimit'))
            }
            return files.length ? { uploads: uploads + files.length } : null
          })
          if (!batch) return
          for (const file of files) {
            let attachment = null
            try {
              if (file.size > 20 * 1024 * 1024) {
                showToast(t('uploadTooLarge'))
                continue
              }
              const data = await new Promise((resolve, reject) => {
                const reader = new FileReader()
                reader.onload = () => resolve(String(reader.result || ''))
                reader.onerror = () => reject(reader.error || new Error('read failed'))
                reader.onabort = () => reject(new Error('read cancelled'))
                reader.readAsDataURL(file)
              })
              const result = await apiPost('/upload', { name: file.name, data })
              const preview = String(file.type || '').startsWith('image/') && data.length <= 6_000_000 ? data : null
              attachment = { name: result.name, path: result.path, bytes: result.bytes, preview }
            } catch (error) {
              showToast(`${t('uploadFailed')}: ${error.message}`)
            } finally {
              editDraft((current) => ({
                uploads: current.uploads - 1,
                files: attachment ? [...current.files, attachment] : current.files,
              }), batch.generation)
            }
          }
        },
        [showToast, t, editDraft],
      )

      const removeAttachment = useCallback((target) => {
        editDraft(({ files }) => ({ files: files.filter((file) => file.path !== target) }))
      }, [editDraft])

      const dictationAvailable = Boolean(snap?.voiceAvailable)
      const [dictating, setDictating] = useState(false)

      const toggleDictation = useCallback(async () => {
        const next = !dictating
        if (next) inputRef.current?.focus()
        try {
          await apiPost('/voice', { action: next ? 'start' : 'stop' })
          setDictating(next)
          inputRef.current?.focus()
          showToast(next ? t('voiceStarted') : t('voiceStopped'))
        } catch (error) {
          showToast(`${t('voiceFailed')}: ${error.message}`)
        }
      }, [dictating, inputRef, showToast, t])

      const quoteMessage = useCallback((item) => {
        if (!item?.id) return
        setQuoteTarget({
          id: item.id,
          name: item.speaker?.name || '',
          text: truncateText(item.text || '', 160),
        })
        inputRef.current?.focus()
      }, [setQuoteTarget])

      const pinChatMessage = useCallback(
        async (item) => {
          if (!threadId) return
          const existing = item
            ? (snap?.thread?.pinnedMessages || []).some((entry) => entry.id === item.id)
            : false
          const action = item ? (existing ? 'remove' : 'add') : 'clear'
          try {
            const data = await apiPost('/message/pin', {
              threadId,
              messageId: item?.id || null,
              action,
              text: item?.text || '',
              name: item?.speaker?.name || '',
              role: item?.kind || '',
              time: item?.time || 0,
            })
            setSnap((current) =>
              current
                ? {
                    ...current,
                    thread: {
                      ...(current.thread || {}),
                      pinnedMessage: data.pinnedMessage || null,
                      pinnedMessages: Array.isArray(data.pinnedMessages) ? data.pinnedMessages : [],
                    },
                  }
                : current,
            )
            showToast(action === 'add' ? t('pinSaved') : t('unpinSaved'))
          } catch (error) {
            showToast(error.message)
          }
        },
        [snap, threadId, showToast, t, setSnap],
      )

      useEffect(() => {
        setSearchOffset(0)
        setSearchTotal(0)
      }, [searchOpen, searchQuery, searchScope, threadId])

      useEffect(() => {
        if (!searchOpen) return undefined
        const query = searchQuery.trim()
        setUnavailableThreads(0)
        setSearchError('')
        setSearchBusy(Boolean(query))
        setSearchResults([])
        if (!query) return undefined
        const controller = new AbortController()
        const timer = setTimeout(async () => {
          try {
            const params = new URLSearchParams({ q: query, limit: SEARCH_PAGE_SIZE, offset: searchOffset, compact: 1 })
            if (searchScope === 'all') params.set('scope', 'all')
            else if (threadId) params.set('threadId', threadId)
            const data = await apiRequest('/search?' + params, { signal: controller.signal })
            if (controller.signal.aborted) return
            const results = Array.isArray(data.results) ? data.results : []
            const total = Number(data.total) || results.length
            if (searchOffset && searchOffset >= total) {
              setSearchOffset(0)
              return
            }
            setSearchTotal(total)
            setSearchResults(results)
            setUnavailableThreads(Number(data.unavailableThreads) || 0)
          } catch (error) {
            if (!controller.signal.aborted) setSearchError(String(error?.message || error))
          } finally {
            if (!controller.signal.aborted) setSearchBusy(false)
          }
        }, 250)
        return () => {
          controller.abort()
          clearTimeout(timer)
        }
      }, [searchOpen, searchQuery, searchScope, threadId, searchOffset, searchRetry])

      useEffect(() => {
        const onKeyDown = (event) => {
          if (!panelOwnsShortcut(event)) return
          if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
            event.preventDefault()
            setSearchScope('all')
            setSearchOpen(true)
          }
          if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'f') {
            event.preventDefault()
            setSearchScope('thread')
            setSearchOpen(true)
          }
          if (event.key === 'Escape') setSearchOpen(false)
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
      }, [])

      const jumpToMessage = useCallback((id, destination = threadId) => {
        if (id != null) setMessageJump({ id: String(id), threadId: destination })
      }, [threadId])

      useEffect(() => {
        setContextView(null)
        if (!messageJump) return
        if (messageJump.threadId !== threadId) {
          setMessageJump(null)
          return
        }
        const controller = new AbortController()
        const frame = requestAnimationFrame(async () => {
          const target = document.getElementById(`gb-msg-${messageJump.id}`)
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'center' })
            target.classList.add('is-flash')
            setTimeout(() => target.classList.remove('is-flash'), 1400)
          } else {
            try {
              const params = new URLSearchParams({ threadId, messageId: messageJump.id })
              const data = await apiRequest('/message/context?' + params, { signal: controller.signal })
              if (!controller.signal.aborted && data.threadId === threadId) {
                setContextView({ ...messageJump, messages: data.messages })
              }
            } catch (error) {
              if (!controller.signal.aborted) showToast(error.message)
            }
          }
        })
        return () => { cancelAnimationFrame(frame); controller.abort() }
      }, [messageJump, threadId, showToast])

      const openSearchResult = useCallback(
        async (item) => {
          setSearchOpen(false)
          if (item.kind === 'memory') {
            if (!await selectBot(item.botId)) return
            setTab('memory')
            setRailOpen(false)
            setRightOpen(true)
            return
          }
          if (item.kind === 'thread') {
            await openThread(item.threadId)
            return
          }
          if (item.threadId && item.threadId !== threadId && !await openThread(item.threadId)) return
          jumpToMessage(item.id, item.threadId)
        },
        [jumpToMessage, openThread, selectBot, showToast, t, threadId],
      )

      const exportThread = useCallback(async () => {
        if (!threadId) return
        try {
          const data = await apiGet(`/export?threadId=${encodeURIComponent(threadId)}`)
          const blob = new Blob([data.markdown || ''], { type: 'text/markdown;charset=utf-8' })
          const url = URL.createObjectURL(blob)
          const anchor = document.createElement('a')
          anchor.href = url
          anchor.download = data.filename || 'dsh-thread.md'
          anchor.click()
          setTimeout(() => URL.revokeObjectURL(url), 2_000)
          showToast(t(data.truncated ? 'exportTruncated' : 'exported'))
        } catch (error) {
          showToast(`${t('exportFailed')}: ${error.message}`)
        }
      }, [threadId, showToast, t])

      const openPins = useCallback(async () => {
        setPinsOpen(true)
        setPinsBusy(true)
        try {
          const data = await apiGet('/pins')
          setPinsList(Array.isArray(data.pins) ? data.pins : [])
        } catch (error) {
          showToast(error.message)
        } finally {
          setPinsBusy(false)
        }
      }, [showToast])

      const openPin = useCallback(
        async (pin) => {
          setPinsOpen(false)
          if (pin.threadId !== threadId && !await openThread(pin.threadId)) return
          jumpToMessage(pin.id, pin.threadId)
        },
        [jumpToMessage, openThread, showToast, t, threadId],
      )

      const removePin = useCallback(
        async (pin) => {
          try {
            await apiPost('/message/pin', {
              threadId: pin.threadId,
              messageId: pin.id,
              action: 'remove',
            })
            setPinsList((current) =>
              current.filter((item) => !(item.id === pin.id && item.threadId === pin.threadId)),
            )
            if (pin.threadId === threadId) {
              const data = await apiGet(`/state?thread=${encodeURIComponent(threadId)}`)
              setSnap(data)
            }
          } catch (error) {
            showToast(error.message)
          }
        },
        [threadId, showToast, setSnap],
      )

      const send = useCallback(
        async (raw, extraFiles, level = difficulty) => {
          const text = String(raw || '').trim()
          // Welcome and retry shortcuts must never submit a draft's private files.
          const fromComposer = Array.isArray(extraFiles)
          const files = fromComposer ? extraFiles : []
          const quote = fromComposer ? quoteTarget : null
          if ((!text && files.length === 0) || !threadId || !isCurrent() || sending || uploading) return
          const attachmentLines = files
            .map((file) => {
              const label = String(file.name || '附件').replace(/[\[\]]/g, '').trim() || '附件'
              const size = Number(file.bytes) > 0 ? ` · ${formatBytes(Number(file.bytes))}` : ''
              const target = String(file.path || '').replace(/[<>]/g, '').trim()
              return target ? `- [${label}${size}](<${target}>)` : ''
            })
            .filter(Boolean)
          const messageText =
            files.length > 0
              ? `${text || '请查看附件。'}\n\n附件：\n${attachmentLines.join('\n')}`
              : text
          const request = editDraft((current) => {
            if (current.sending || current.uploads) return null
            return fromComposer ? { sending: true, text: '', files: [], quote: null } : { sending: true }
          })
          if (!request) return
          requestNotifications()
          const before = new Set((snap.items || []).filter((item) => item.kind === 'user').map((item) => item.id ?? item.seq ?? item.time))
          setPending({ text: messageText, quote, at: Date.now(), before })
          stickRef.current = true
          setStick(true)
          try {
            await apiPost('/send', { threadId, text: messageText, replyTo: quote?.id || null, difficulty: level })
            editDraft({ sending: false }, request.generation)
            setTimeout(() => {
              if (!isCurrent()) return
              apiGet(`/state?thread=${encodeURIComponent(threadId)}`)
                .then((data) => setSnap(data))
                .catch(() => undefined)
            }, 450)
          } catch (error) {
            const restored = editDraft((current) => ({
              sending: false,
              pending: null,
              ...(current.text || current.files.length || current.quote || current.uploads
                ? { failed: messageText }
                : { text: fromComposer ? draft : text, files, quote }),
            }), request.generation)
            if (restored) showToast(`${t('sendFailed')}: ${error.message}`)
          }
        },
        [draft, difficulty, editDraft, isCurrent, quoteTarget, requestNotifications, sending, setPending, setSnap, showToast, snap, t, threadId, uploading],
      )

      const stop = useCallback(async () => {
        if (!threadId || stopping) return
        setStopping(true)
        setSnap((previous) =>
          previous
            ? {
                ...previous,
                thread: previous.thread ? { ...previous.thread, running: false } : previous.thread,
                stream: null,
                question: null,
              }
            : previous,
        )
        setPending(null)
        try {
          const data = await apiPost('/stop', { threadId })
          if (data?.thread) setSnap(data)
          showToast(t('stopDone'))
        } catch (error) {
          showToast(error.message)
        } finally {
          setStopping(false)
        }
      }, [showToast, stopping, t, threadId, setSnap, setPending])

      const submitAnswer = useCallback(
        async (answers) => {
          if (!threadId || !snap?.question || answerBusy) return
          setAnswerBusy(true)
          try {
            await apiPost('/answer', {
              threadId,
              questionId: snap.question.id,
              botId: snap.question.botId || null,
              answers,
            })
            setSnap((current) => (current ? { ...current, question: null } : current))
          } catch (error) {
            showToast(error.message)
          } finally {
            setAnswerBusy(false)
          }
        },
        [answerBusy, showToast, snap?.question, threadId, setSnap],
      )

      const submitApproval = useCallback(
        async (decision) => {
          if (!threadId || !snap?.approval || answerBusy) return
          setAnswerBusy(true)
          try {
            await apiPost('/approval', {
              threadId,
              approvalId: snap.approval.id,
              decision,
            })
            setSnap((current) => (current ? { ...current, approval: null } : current))
          } catch (error) {
            showToast(error.message)
          } finally {
            setAnswerBusy(false)
          }
        },
        [answerBusy, showToast, snap?.approval, threadId, setSnap],
      )

      const retryAssignment = useCallback(
        async (assignmentId) => {
          if (!assignmentId) return null
          try {
            const data = await apiPost('/assignment/retry', { assignmentId })
            showToast(t('assignmentRetried'))
            if (threadId) {
              const next = await apiGet(`/state?thread=${encodeURIComponent(threadId)}`)
              setSnap(next)
            }
            return data
          } catch (error) {
            showToast(error.message)
            return null
          }
        },
        [threadId, showToast, t, setSnap],
      )

      const retry = useCallback(() => {
        send(t('retryHint'))
      }, [send, t])

      const toggleVoice = useCallback(() => {
        setVoice((value) => {
          if (value) {
            try {
              window.speechSynthesis?.cancel()
            } catch {
              /* ignore */
            }
          }
          return !value
        })
      }, [])

      const openMemory = useCallback(() => {
        setTab('memory')
        setRailOpen(false)
        setRightOpen(true)
      }, [])

      const jumpToLatest = useCallback(() => {
        const element = scrollRef.current
        if (!element) return
        jumpLockRef.current = true
        stickRef.current = true
        setStick(true)
        const previousBehavior = element.style.scrollBehavior
        element.style.scrollBehavior = 'auto'
        element.scrollTop = element.scrollHeight
        requestAnimationFrame(() => {
          if (!scrollRef.current) return
          scrollRef.current.scrollTop = scrollRef.current.scrollHeight
          scrollRef.current.style.scrollBehavior = previousBehavior
          window.setTimeout(() => {
            jumpLockRef.current = false
          }, 350)
        })
      }, [])

      if (!booted) return h(LoadingScreen, { t, theme, error: bootError, onRetry: () => setBootNonce((value) => value + 1) })
      if (!snap) return h(LoadingScreen, { t, theme, onRetry: () => setBootNonce((value) => value + 1) })

      const baseItems = snap.items || []
      let items = baseItems
      if (olderItems.length > 0) {
        const seen = new Set()
        items = [...olderItems, ...baseItems]
          .filter((item) => {
            const key = item.id || `${item.kind}:${item.seq}`
            if (seen.has(key)) return false
            seen.add(key)
            return true
          })
          .sort((left, right) => (left.time || 0) - (right.time || 0))
      }
      const stream = snap.stream
      const running = Boolean(snap.thread?.running)
      const thread = snap.thread
      const channel = snap.channel || null
      const groupMode = Boolean(channel)
      const pinnedList = Array.isArray(thread?.pinnedMessages)
        ? thread.pinnedMessages
        : thread?.pinnedMessage
          ? [thread.pinnedMessage]
          : []
      const liveQuestion = snap.question
      const liveApproval = snap.approval
      const ghost =
        stream && (stream.text || stream.reasoning)
          ? {
              kind: 'assistant',
              seq: 'stream',
              time: Date.now(),
              text: stream.text || '',
              reasoning: stream.reasoning || '',
              model: thread?.model,
              speaker: stream.speaker || null,
              botId: stream.botId || null,
              streaming: true,
            }
          : null
      const pendingItem = pending
        ? { kind: 'user', seq: 'pending', time: pending.at, text: pending.text, quote: pending.quote, pending: true }
        : null

      const reasoningGroups = new Map()
      let groupKey = 'turn-initial'
      if (!groupMode) {
        for (const item of items) {
          if (item.kind === 'user') groupKey = `turn-${item.seq}`
          if (item.kind === 'assistant' && item.reasoning) {
            const previous = reasoningGroups.get(groupKey) || ''
            reasoningGroups.set(groupKey, previous ? `${previous}\n\n${item.reasoning}` : item.reasoning)
          }
        }
      }
      const activeGroupKey = groupKey
      if (!groupMode && ghost?.reasoning) {
        const previous = reasoningGroups.get(activeGroupKey) || ''
        reasoningGroups.set(activeGroupKey, previous ? `${previous}\n\n${ghost.reasoning}` : ghost.reasoning)
      }

      const content = []
      let run = []
      const renderedReasoning = new Set()
      const itemKey = (item) => `${item.botId || ''}-${item.kind}-${item.seq}`
      const flushRun = () => {
        if (run.length > 0) {
          content.push(h(ActivityRun, { key: `run-${run[0].botId || ''}-${run[0].seq}`, items: run, t }))
          run = []
        }
      }
      const pushReasoning = (key) => {
        if (groupMode) return
        const text = reasoningGroups.get(key)
        if (!text || renderedReasoning.has(key)) return
        renderedReasoning.add(key)
        content.push(
          h(ReasoningBox, {
            key: `reasoning-${key}`,
            reasoning: text,
            t,
            streaming: running && key === activeGroupKey,
          }),
        )
      }
      let activeGroup = 'turn-initial'
      for (const item of items) {
        if (item.kind === 'assignment') {
          flushRun()
          content.push(h(AssignmentCard, { key: itemKey(item), item, t, onRetry: retryAssignment }))
          continue
        }
        if (item.kind === 'activity') {
          run.push(item)
          continue
        }
        flushRun()
        if (item.kind === 'user') {
          activeGroup = `turn-${item.seq}`
          content.push(h(MessageItem, { key: itemKey(item), item, t, voice, onSpeak: (text) => speakText(text, t), onRetry: retry }))
          continue
        }
        if (item.kind === 'assistant') {
          pushReasoning(activeGroup)
          if (!String(item.text || '').trim()) continue
        }
        content.push(
          h(MessageItem, {
            key: itemKey(item),
            item,
            t,
            voice,
            hideReasoning: item.kind === 'assistant',
            onSpeak: (text) => speakText(text, t),
            onRetry: retry,
            onQuote: groupMode ? quoteMessage : undefined,
            onPin: pinChatMessage,
            pinned: pinnedList.some((entry) => entry.id === item.id),
          }),
        )
      }
      flushRun()
      if (ghost) {
        pushReasoning(activeGroup)
        if (String(ghost.text || '').trim()) {
          content.push(
            h(MessageItem, {
              key: 'stream',
              item: ghost,
              t,
              voice,
              hideReasoning: true,
              onSpeak: (text) => speakText(text, t),
              onRetry: retry,
              onQuote: groupMode ? quoteMessage : undefined,
              onPin: pinChatMessage,
            }),
          )
        }
      }
      if (pendingItem) content.push(h(UserMessage, { key: 'pending', item: pendingItem, pending: true, t }))
      if (running && !ghost && !pendingItem) {
        content.push(h(WorkingStrip, { key: 'working', items, t, waiting: Boolean(snap.approval || snap.question) }))
      }

      const empty = items.length === 0 && !ghost && !pending && !running
      const sendMode = running ? 'steer' : 'followup'
      const problemReason =
        !running && thread
          ? thread.error ||
            (thread.checkpoint?.error && !/用户停止|user stop/i.test(thread.checkpoint.error)
              ? thread.checkpoint.error
              : null)
          : null
      const rephrase = () => {
        insertDraft(t('problemPrompt'))
      }
      const copyProblem = async () => {
        const tried = [...items]
          .reverse()
          .filter((item) => item.kind === 'activity')
          .slice(0, 5)
          .map((item) => toolIntent(item, t))
          .filter(Boolean)
        const text = [`${t('problemTitle')}：${problemReason || ''}`, `${t('problemTried')}：${tried.join(' · ')}`, `thread: ${thread?.id || ''}`, `time: ${new Date().toISOString()}`].join('\n')
        const copied = await copyText(text)
        showToast(copied ? t('problemCopyDone') : t('copyFailed'))
      }
      if (!running && problemReason) {
        content.push(
          h(ProblemCard, {
            key: 'problem',
            reason: problemReason,
            items,
            t,
            onRetry: retry,
            onRephrase: rephrase,
            onCopy: copyProblem,
          }),
        )
      }
      const quickActions = [
        {
          id: 'overview',
          icon: 'activity',
          label: t('overview'),
          run: () => { setSearchOpen(false); setOverviewOpen(true) },
        },
        {
          id: 'new',
          icon: 'plus',
          label: t('newTask'),
          hint: 'Ctrl N',
          run: () => {
            setSearchOpen(false)
            createTask()
          },
        },
        {
          id: 'specialist',
          icon: 'agents',
          label: t('teamTemplate'),
          hint: '',
          run: () => {
            setSearchOpen(false)
            addSpecialist()
          },
        },
        {
          id: 'memory',
          icon: 'brain',
          label: t('memoryTitle'),
          hint: '',
          run: () => {
            setSearchOpen(false)
            openMemory()
          },
        },
        {
          id: 'guide',
          icon: 'help',
          label: t('guideOpen'),
          hint: '',
          run: () => {
            setSearchOpen(false)
            setGuideStep(0)
            setGuideOpen(true)
          },
        },
        {
          id: 'theme',
          icon: 'sparkles',
          label: t('theme'),
          hint: '',
          run: () => {
            const order = ['dark', 'warm', 'ink', 'aurora', 'ember']
            setTheme(order[(order.indexOf(theme) + 1) % order.length])
            setSearchOpen(false)
          },
        },
      ]
      const updateInfo = snap?.update
      const updateVisible = Boolean(updateInfo?.available && updateInfo.latest && updateInfo.latest !== dismissedUpdate)
      const openUpdate = () => {
        const target = updateInfo?.downloadUrl || updateInfo?.url
        if (target) window.open(target, '_blank', 'noopener,noreferrer')
      }
      const dismissUpdate = () => {
        if (!updateInfo?.latest) return
        try {
          localStorage.setItem('dsh-bot-dismissed-update', updateInfo.latest)
        } catch {
          /* dismissal is optional */
        }
        setDismissedUpdate(updateInfo.latest)
      }

      return h(
        'div',
        {
          ref: panelRef, 'data-theme': theme,
          className: `gb-root${railPinned ? '' : ' is-collapsed'}${rightOpen ? ' is-deck-open' : ''}`,
        },
        h('style', null, CSS),
        railOpen
          ? h('button', {
              type: 'button',
              className: 'gb-rail-backdrop',
              'aria-label': t('close'),
              onClick: () => setRailOpen(false),
            })
          : null,
        contextView?.threadId === threadId ? h(HistoryContext, {
          messages: contextView.messages, targetId: contextView.id, botName: snap.bot?.name,
          onClose: () => setMessageJump(null), t,
        }) : null,
        overviewOpen ? h(TaskOverview, {
          activeId: thread.id, draftIds, onOpen: openThread, onClose: () => setOverviewOpen(false), t,
        }) : null,
        h(Sidebar, {
          bot: snap.bot,
          quota: snap.quota,
          offline,
          draftIds,
          onOverview: () => setOverviewOpen(true),
          bots: snap.bots || [],
          activeBotId: snap.activeBotId || snap.bot?.id,
          onSelectBot: selectBot,
          onNewBot: () => openBotEditor({ id: null, name: '', emoji: '◉' }),
          onEditBot: (bot) =>
            openBotEditor((snap.bots || []).find((item) => item.id === bot?.id) || bot),
          onNewGroup: () => openGroupEditor(null),
          onTeam: addSpecialist,
          onPin: pinThread,
          onReorder: reorderThreads,
          roster: snap.roster || [],
          threads: snap.threads || [],
          activeId: thread.id,
          onSelect: openThread,
          onNew: createTask,
          onDelete: deleteTask,
          onMemory: openMemory,
          onGuide: () => {
            setGuideStep(0)
            setGuideOpen(true)
          },
          onClose: () => setRailOpen(false),
          t,
          open: railOpen,
        }),
        h(
          'main',
          { className: 'gb-main' },
          h(TopBar, {
            thread,
            onToggleRail: toggleRail,
            onReset: resetTask,
            model: thread?.model || snap.bot?.modelLabel,
            running,
            channel,
            onManage: channel && !channel.meeting ? () => openGroupEditor(channel) : null,
            onRename: renameThread,
            onSearch: () => setSearchOpen(true),
            onExport: exportThread,
            onPins: openPins,
            onReplay: (snap.items || []).some((item) => (item.kind === 'user' || item.kind === 'assistant') && String(item.text || '').trim())
              ? () => setReplayOpen(true)
              : null,
            theme,
            onTheme: setTheme,
            archived: thread?.archived === true,
            onArchive: channel?.meeting ? null : archiveThread,
            t,
          }),
          updateVisible
            ? h(
                'div',
                { className: 'gb-update-banner' },
                h(Icon, { name: 'arrowDown', size: 14 }),
                h(
                  'div',
                  { className: 'gb-update-text' },
                  h('strong', null, t('updateAvailable', { version: updateInfo.latest })),
                  h('span', null, t('updateHint')),
                ),
                h('button', { type: 'button', className: 'gb-small-btn', onClick: openUpdate }, t('updateDownload')),
                h('button', { type: 'button', className: 'gb-icon-btn', onClick: dismissUpdate, 'aria-label': t('updateLater') }, h(Icon, { name: 'close', size: 13 })),
              )
            : null,
          stalled && running
            ? h(
                'div',
                { className: 'gb-stall-banner' },
                h(Icon, { name: 'alert', size: 14 }),
                h('span', null, t('stalledHint')),
                h('button', { type: 'button', className: 'gb-small-btn', onClick: () => { progressRef.current = { at: Date.now(), key: progressRef.current.key }; setStalled(false) } }, t('stalledWait')),
                h('button', { type: 'button', className: 'gb-small-btn', onClick: stop }, t('stop')),
              )
            : null,
          offline
            ? h(
                'div',
                { className: 'gb-offline' },
                h(Icon, { name: 'alert', size: 14 }),
                h('span', null, t('offlineBanner')),
                h('span', { className: 'gb-offline-sub' }, t('offlineHint')),
              )
            : null,
          snap.modelReady === false
            ? h(
                'div',
                { className: 'gb-model-warning' },
                h(Icon, { name: 'alert', size: 14 }),
                h(
                  'div',
                  { className: 'gb-model-warning-text' },
                  h('strong', null, t('modelMissing')),
                  h('span', null, t('modelMissingHint')),
                ),
                h(
                  'button',
                  { type: 'button', className: 'gb-small-btn', onClick: retryModel },
                  t('modelRetry'),
                ),
              )
            : null,
          pinnedList.length > 0
            ? h(
                'div',
                { className: 'gb-pinned-wrap' },
                h(
                  'div',
                  { className: 'gb-pinned' },
                  h(Icon, { name: 'pin', size: 12 }),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'gb-pinned-body',
                      onClick: () => jumpToMessage(pinnedList[0].id),
                      title: t('pinnedMessage'),
                    },
                    h(
                      'span',
                      { className: 'gb-pinned-label' },
                      pinnedList[0].name ? `@${pinnedList[0].name}` : t('pinnedMessage'),
                    ),
                    h('span', { className: 'gb-pinned-text' }, truncateText(pinnedList[0].text, 180)),
                  ),
                  pinnedList.length > 1
                    ? h(
                        'button',
                        {
                          type: 'button',
                          className: 'gb-pinned-count',
                          onClick: () => setPinnedOpen((value) => !value),
                          title: t('pinnedList'),
                        },
                        `+${pinnedList.length - 1}`,
                      )
                    : null,
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'gb-pinned-clear',
                      onClick: () => pinChatMessage(null),
                      title: t('pinnedClearAll'),
                      'aria-label': t('pinnedClearAll'),
                    },
                    '×',
                  ),
                ),
                pinnedOpen && pinnedList.length > 1
                  ? h(
                      'div',
                      { className: 'gb-pinned-list' },
                      pinnedList.map((entry) =>
                        h(
                          'div',
                          { key: entry.id, className: 'gb-pinned-item' },
                          h(
                            'button',
                            {
                              type: 'button',
                              className: 'gb-pinned-item-main',
                              onClick: () => {
                                setPinnedOpen(false)
                                jumpToMessage(entry.id)
                              },
                            },
                            h(
                              'span',
                              { className: 'gb-pinned-item-name' },
                              entry.name ? `@${entry.name}` : t('pinnedMessage'),
                            ),
                            h('span', { className: 'gb-pinned-item-text' }, truncateText(entry.text, 120)),
                          ),
                          h(
                            'button',
                            {
                              type: 'button',
                              className: 'gb-pinned-clear',
                              onClick: () => pinChatMessage({ id: entry.id }),
                              title: t('unpinMessage'),
                              'aria-label': t('unpinMessage'),
                            },
                            '×',
                          ),
                        ),
                      ),
                    )
                  : null,
              )
            : null,
          h(
            'div',
            { className: 'gb-chat-view' },
            toast ? h(Toast, { message: toast, onClose: () => setToast(null), t }) : null,
            h(
              'div',
              { className: 'gb-chat-scroll', ref: scrollRef },
              h(
                'div',
                { className: `gb-chat-inner${empty ? ' is-empty' : ''}` },
                channel && (historyHasMore || olderItems.length > 0)
                  ? h(
                      'div',
                      { className: 'gb-history-load' },
                      historyHasMore
                        ? h(
                            'button',
                            {
                              type: 'button',
                              className: 'gb-small-btn',
                              disabled: historyBusy,
                              onClick: loadEarlier,
                            },
                            historyBusy ? h(Spinner, { size: 11 }) : h(Icon, { name: 'arrowUp', size: 12 }),
                            t('loadEarlier'),
                          )
                        : h('span', { className: 'gb-history-end' }, t('noMoreHistory')),
                    )
                  : null,
                empty ? h(Welcome, {
                  t, theme, desktop: Boolean(snap.desktop), onCreateTeam: addSpecialist,
                  showTeamCta: (snap.bots || []).length <= 1,
                  onChoose: (prompt) => insertDraft((text) => text.trim() ? text.trimEnd() + '\n' + prompt : prompt),
                }) : content,
                !empty && running ? h('div', { className: 'gb-chat-spacer' }) : null,
              ),
            ),
            !stick
              ? h(
                  'button',
                  { type: 'button', className: 'gb-jump', onClick: jumpToLatest },
                  h(Icon, { name: 'arrowDown', size: 14 }),
                  t('scrollBottom'),
                )
              : null,
          ),
          !running && snap.checkpoint
            ? h(CheckpointCard, { checkpoint: snap.checkpoint, t, onResume: resumeCheckpoint, busy: resuming })
            : null,
          h(PendingPrompt, {
            question: liveQuestion,
            approval: liveApproval,
            t,
            onAnswer: submitAnswer,
            onApproval: submitApproval,
            onStop: stop,
            onNative: async () => {
              try {
                const workspace = ctx.get?.('uiWorkspace')
                if (liveApproval?.sessionId && workspace?.openSession) {
                  await workspace.openSession(liveApproval.sessionId)
                  return
                }
                ctx.layout.selectPanel(null)
              } catch {
                showToast(t('approvalNativeManual'))
              }
            },
            submitting: answerBusy,
          }),
          channel
            ? h(
                'div',
                { className: 'gb-mention-row' },
                h('span', { className: 'gb-mention-label' }, t('atMember')),
                (channel.members || []).map((member) =>
                  h(
                    'button',
                    {
                      key: member.id,
                      type: 'button',
                      className: `gb-mention${member.running ? ' is-running' : ''}`,
                      onClick: () => insertMention(member.name),
                    },
                    h('i', null, member.emoji || '◉'),
                    member.name,
                  ),
                ),
                h(
                  'button',
                  { type: 'button', className: 'gb-mention is-all', onClick: () => insertMention(t('groupMentionAll')) },
                  `@${t('groupMentionAll')}`,
                ),
                h('span', { className: 'gb-mention-hint' }, t('groupHint')),
              )
            : null,
          failed
            ? h(
                'div',
                { className: 'gb-stall-banner', role: 'alert' },
                h(Icon, { name: 'alert', size: 14 }),
                h('span', { style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } },
                  `${t('sendFailed')} · ${failed}`),
                h('button', {
                  type: 'button',
                  className: 'gb-small-btn',
                  onClick: async () => showToast(await copyText(failed) ? t('copied') : t('copyFailed')),
                }, t('copy')),
                h('button', {
                  type: 'button',
                  className: 'gb-icon-btn',
                  'aria-label': t('close'),
                  onClick: () => editDraft({ failed: null }),
                }, h(Icon, { name: 'close', size: 13 })),
              )
            : null,
          h(Composer, {
            key: threadId,
            value: draft,
            onChange: setDraft,
            onInsert: insertDraft,
            onSend: send,
            onStop: stop,
            running,
            stopping,
            admin: snap.bot?.privilege === 'admin',
            t,
            inputRef,
            difficulty,
            onDifficulty: setDifficulty,
            paths: snap?.paths,
            sendMode,
            attachments,
            onUpload: uploadFiles,
            onRemoveAttachment: removeAttachment,
            uploading,
            sending,
            onDictate: toggleDictation,
            dictating,
            dictationAvailable,
            members: channel?.members || [],
            quote: quoteTarget,
            onClearQuote: () => setQuoteTarget(null),
            desktop: snap.desktop,
            desktopOpen: rightOpen && tab === (snap.desktop ? 'desktop' : 'computer'),
            onToggleComputer: () => {
              const target = snap.desktop ? 'desktop' : 'computer'
              setTab(target)
              setRailOpen(false)
              setRightOpen((value) => !value || tab !== target)
            },
            onToggleVoice: toggleVoice,
            voice,
          }),
        ),
        rightOpen
          ? h('button', {
              type: 'button',
              className: 'gb-deck-backdrop',
              'aria-label': t('close'),
              onClick: () => setRightOpen(false),
            })
          : null,
        rightOpen
          ? h(ComputerPanel, {
              snap,
              t,
              offline,
              tab: tab === 'desktop' && !snap.desktop ? 'activity' : tab,
              setTab,
              onAssert: () => {
                insertDraft((text) => /^[ \t]*(?:界面验收|UI check)[：:]/im.test(text) ? text : (text ? text.trimEnd() + '\n' : '') + t('desktopPrefix'))
                setRightOpen(false)
              },
              botId: snap.bot?.id,
              onOpenThread: openThread,
              onRefresh: refreshSnapshot,
              onClose: () => setRightOpen(false),
              onToast: showToast,
              onReset: resetTask,
              onRunSkill: runSkill,
              onDeleteSkill: deleteSkill,
              onCaptureSkill: captureSkill,
              skillBusy,
              captureBusy,
              onUndo: undoSnapshot,
              onCreateTeam: addSpecialist,
            })
          : null,
        botEditor
          ? h(BotEditor, {
              bot: botEditor,
              catalog,
              onClose: () => setBotEditor(null),
              onSave: saveBot,
              onDelete: deleteBot,
              t,
            })
          : null,
        groupEditor
          ? h(GroupEditor, {
              group: groupEditor,
              bots: snap.bots || [],
              onClose: () => setGroupEditor(null),
              onSave: saveGroup,
              onDelete: deleteGroup,
              t,
            })
          : null,
        replayOpen
          ? h(ReplayModal, { items: snap.items, t, onClose: () => setReplayOpen(false) })
          : null,
        guideOpen
          ? h(GuideModal, {
              step: guideStep,
              onStep: setGuideStep,
              onClose: closeGuide,
              onCreate: () => {
                closeGuide()
                createTask()
              },
              onAdd: () => {
                closeGuide()
                addSpecialist()
              },
              t,
            })
          : null,
        searchOpen
          ? h(
              'div',
              { className: 'gb-search-overlay', onClick: () => setSearchOpen(false) },
              h(
                'div',
                { className: 'gb-search-panel', onClick: (event) => event.stopPropagation() },
                h(
                  'div',
                  { className: 'gb-search-head' },
                  h(Icon, { name: 'search', size: 14 }),
                  h('input', {
                    autoFocus: true,
                    value: searchQuery,
                    placeholder: t('searchPlaceholder'),
                    onChange: (event) => setSearchQuery(event.target.value),
                    onKeyDown: (event) => {
                      if (event.key === 'Escape') setSearchOpen(false)
                    },
                  }),
                  h(
                    'div',
                    { className: 'gb-search-scope' },
                    h(
                      'button',
                      {
                        type: 'button',
                        className: `gb-search-scope-btn${searchScope === 'thread' ? ' is-active' : ''}`,
                        onClick: () => setSearchScope('thread'),
                      },
                      t('searchScopeThread'),
                    ),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: `gb-search-scope-btn${searchScope === 'all' ? ' is-active' : ''}`,
                        onClick: () => setSearchScope('all'),
                      },
                      t('searchScopeAll'),
                    ),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'gb-search-close',
                      onClick: () => setSearchOpen(false),
                      'aria-label': t('close'),
                    },
                    '×',
                  ),
                ),
                h(
                  'div',
                  { className: 'gb-search-results' },
                  unavailableThreads > 0 ? h('div', { className: 'gb-search-hint', role: 'status' },
                    t('searchIncomplete', { n: unavailableThreads })) : null,
                  searchBusy
                    ? h('div', { className: 'gb-search-empty' }, h(Spinner, { size: 14 }))
                    : searchError
                      ? h(
                          'div',
                          { className: 'gb-search-empty', role: 'alert' },
                          h(Icon, { name: 'alert', size: 14 }),
                          `${t('searchFailed')}: ${searchError}`,
                          h('button', {
                            className: 'gb-small-btn', type: 'button',
                            onClick: () => setSearchRetry((value) => value + 1),
                          }, t('retry')),
                        )
                      : !searchQuery.trim()
                      ? h(
                          'div',
                          { className: 'gb-command-list' },
                          h(
                            'div',
                            { className: 'gb-command-head' },
                            h(Icon, { name: 'sparkles', size: 12 }),
                            h('span', null, t('commandTitle')),
                            h('kbd', null, 'Ctrl K'),
                          ),
                          quickActions.map((action) =>
                            h(
                              'button',
                              {
                                key: action.id,
                                type: 'button',
                                className: 'gb-command-item',
                                onClick: action.run,
                              },
                              h(Icon, { name: action.icon, size: 14 }),
                              h('span', null, action.label),
                              action.hint ? h('kbd', null, action.hint) : null,
                            ),
                          ),
                          h('p', { className: 'gb-search-hint' }, t('searchHint')),
                        )
                      : searchResults.length === 0
                        ? h(
                            'p',
                            { className: 'gb-search-empty' },
                            t('searchEmpty'),
                          )
                        : searchResults.map((item) => {
                            const isMemory = item.kind === 'memory'
                            const isThread = item.kind === 'thread'
                            const meta = (isMemory
                              ? [item.botName, t('memory')]
                              : isThread
                                ? [t('tasks'), item.threadTitle || item.title]
                                : [searchScope === 'all' && item.threadTitle,
                                    item.kind === 'user' ? t('replyYou') : item.speaker?.name || 'DSH Bot',
                                    formatClock(item.time)]
                            ).filter(Boolean).join(' · ')
                            const text = isMemory
                              ? item.snippet
                              : isThread
                                ? item.title
                                : snippetAround(item.text, searchQuery)
                            return h(
                              'button',
                              {
                                key: `${item.kind || 'message'}:${item.threadId || item.botId || 'current'}:${item.id}`,
                                type: 'button',
                                className: `gb-search-item is-${item.kind || 'message'}`,
                                onClick: () => openSearchResult(item),
                              },
                              h('span', { className: 'gb-search-meta' }, meta),
                              h(
                                'span',
                                { className: 'gb-search-text' },
                                highlightText(text, searchQuery),
                              ),
                            )
                          }),
                ),
                searchQuery.trim() && searchTotal > SEARCH_PAGE_SIZE
                  ? h('div', { className: 'gb-search-pager' },
                      h('button', {
                        type: 'button', className: 'gb-small-btn',
                        disabled: searchBusy || searchOffset === 0,
                        onClick: () => setSearchOffset(Math.max(0, searchOffset - SEARCH_PAGE_SIZE)),
                      }, t('previousPage')),
                      h('span', { role: 'status' }, !searchBusy && !searchError
                        ? t('searchRange', {
                            start: searchOffset + 1, end: searchOffset + searchResults.length, total: searchTotal,
                          }) : ''),
                      h('button', {
                        type: 'button', className: 'gb-small-btn',
                        disabled: searchBusy || searchOffset + SEARCH_PAGE_SIZE >= searchTotal,
                        onClick: () => setSearchOffset(searchOffset + SEARCH_PAGE_SIZE),
                      }, t('nextPage')),
                    )
                  : null,
              ),
            )
          : null,
        pinsOpen
          ? h(
              'div',
              { className: 'gb-search-overlay', onClick: () => setPinsOpen(false) },
              h(
                'div',
                { className: 'gb-search-panel', onClick: (event) => event.stopPropagation() },
                h(
                  'div',
                  { className: 'gb-search-head' },
                  h(Icon, { name: 'pin', size: 14 }),
                  h('span', { className: 'gb-pins-title' }, t('pinsTitle')),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'gb-search-close',
                      onClick: () => setPinsOpen(false),
                      'aria-label': t('close'),
                    },
                    '×',
                  ),
                ),
                h(
                  'div',
                  { className: 'gb-search-results' },
                  pinsBusy
                    ? h('div', { className: 'gb-search-empty' }, h(Spinner, { size: 14 }))
                    : pinsList.length === 0
                      ? h('p', { className: 'gb-search-empty' }, t('pinsEmpty'))
                      : pinsList.map((pin) =>
                          h(
                            'div',
                            { key: `${pin.threadId}:${pin.id}`, className: 'gb-pin-row' },
                            h(
                              'button',
                              {
                                type: 'button',
                                className: 'gb-search-item',
                                onClick: () => openPin(pin),
                              },
                              h(
                                'span',
                                { className: 'gb-search-meta' },
                                `${pin.threadTitle} · ${pin.name || t('replyYou')} · ${formatClock(pin.at)}`,
                              ),
                              h('span', { className: 'gb-search-text' }, truncateText(pin.text, 180)),
                            ),
                            h(
                              'button',
                              {
                                type: 'button',
                                className: 'gb-search-close',
                                onClick: () => removePin(pin),
                                title: t('pinsRemove'),
                                'aria-label': t('pinsRemove'),
                              },
                              '×',
                            ),
                          ),
                        ),
                ),
              ),
            )
          : null,
      )
    }

    function BotIcon({ size = 18, active = false }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none', focusable: false,
        'aria-hidden': true, stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round',
        style: { display: 'block', opacity: active ? 1 : .85 },
      },
        h('path', { d: 'M12 6l2-4M3 13C3 8 7 6 12 6s9 2 9 7-3 7-9 7-9-2-9-7ZM1 12v3m22-3v3M9 12v2m6-2v2' }),
      )
    }

    const CSS = `
/* Keep both the theme and the viewport inside DSH's main slot. */
.gb-root {
  --gb-bg: #12141a; --gb-panel: #191c24; --gb-panel-2: #222631; --gb-overlay: #272b37;
  --gb-line: #303542; --gb-line-strong: #484f63;
  --gb-text: #f1f3fb; --gb-muted: #b7bfd3; --gb-faint: #9ca6bd;
  --gb-accent: #aabaff; --gb-error: #ff9699; --gb-warn: #f3c379; --gb-success: #78d9b9;
  --gb-sky: #27345f; --gb-horizon: #96a3f2; --gb-sun: #d0e0ff;
  --gb-ridge: #485689; --gb-near: #222b51;
  --gb-suit: #ecf3ff; --gb-wing: #9daee8; --gb-lamp: #7dfff2;
  --gb-contrast: #151825; --gb-shadow: #0004; color-scheme: dark;
}
.gb-root[data-theme="warm"] {
  --gb-bg: #fcf8f1; --gb-panel: #f5efe5; --gb-panel-2: #efe5d6; --gb-overlay: #fffdf9;
  --gb-line: #e4dacc; --gb-line-strong: #c5ae97;
  --gb-text: #372c25; --gb-muted: #655342; --gb-faint: #725c49;
  --gb-accent: #9a4314; --gb-error: #ab322e; --gb-warn: #865308; --gb-success: #2c6e4c;
  --gb-sky: #f9e1bf; --gb-horizon: #ffc08a; --gb-sun: #fff8d7;
  --gb-ridge: #d27a40; --gb-near: #875435;
  --gb-suit: #fffaf1; --gb-wing: #d7a16b; --gb-lamp: #ffd67d;
  --gb-contrast: #fff; --gb-shadow: #4e372815; color-scheme: light;
}
.gb-root[data-theme="ink"] {
  --gb-bg: #f7f8f5; --gb-panel: #edf0ed; --gb-panel-2: #e1e8e3; --gb-overlay: #ffffff;
  --gb-line: #d7dfdb; --gb-line-strong: #a4b6ad;
  --gb-text: #202f2b; --gb-muted: #465e54; --gb-faint: #4e655a;
  --gb-accent: #276253; --gb-error: #a22b27; --gb-warn: #7a540b; --gb-success: #266444;
  --gb-sky: #d4e2dd; --gb-horizon: #faf4e3; --gb-sun: #ce503a;
  --gb-ridge: #729588; --gb-near: #2c5146;
  --gb-suit: #f9fbf1; --gb-wing: #89a999; --gb-lamp: #a7f1ce;
  --gb-contrast: #fff; --gb-shadow: #4e372815; color-scheme: light;
}
.gb-root[data-theme="aurora"] {
  --gb-bg: #0e1b1e; --gb-panel: #142427; --gb-panel-2: #1c3135; --gb-overlay: #223d41;
  --gb-line: #294147; --gb-line-strong: #406065;
  --gb-text: #e9f8f6; --gb-muted: #b2cfca; --gb-faint: #93b2af;
  --gb-accent: #87dbce; --gb-error: #ff9894; --gb-warn: #ebc784; --gb-success: #96e2b1;
  --gb-sky: #144453; --gb-horizon: #64efc9; --gb-sun: #ddfff6;
  --gb-ridge: #277277; --gb-near: #163642;
  --gb-suit: #eafffa; --gb-wing: #87c3c4; --gb-lamp: #8ff8e6;
  --gb-contrast: #151825; --gb-shadow: #0004; color-scheme: dark;
}
.gb-root[data-theme="ember"] {
  --gb-bg: #1b171b; --gb-panel: #231e23; --gb-panel-2: #302930; --gb-overlay: #3b3036;
  --gb-line: #40353d; --gb-line-strong: #5d4953;
  --gb-text: #fff2ee; --gb-muted: #d3bcc1; --gb-faint: #baa2a9;
  --gb-accent: #ffa58f; --gb-error: #ff9da9; --gb-warn: #f3c984; --gb-success: #aad69e;
  --gb-sky: #633945; --gb-horizon: #f59464; --gb-sun: #ffdb9a;
  --gb-ridge: #95414a; --gb-near: #472735;
  --gb-suit: #fff3e9; --gb-wing: #e19686; --gb-lamp: #ffbb83;
  --gb-contrast: #151825; --gb-shadow: #0004; color-scheme: dark;
}
.gb-root {
  --gb-signal: var(--gb-accent);
  --gb-active: color-mix(in srgb, var(--gb-accent) 14%, var(--gb-panel));
  --gb-surface: color-mix(in srgb, var(--gb-panel-2) 65%, var(--gb-bg));
  --gb-radius: 16px;
  --gb-column: 812px;
  --gb-gutter: 32px;
  position: relative;
  display: flex;
  flex: 1 1 auto;
  width: 100%;
  height: 100dvh;
  max-height: 100%;
  min-height: 0;
  min-width: 0;
  overflow: hidden;
  contain: layout paint;
  container: gb-frame / size;
  isolation: isolate;
  box-sizing: border-box;
  background: var(--gb-bg);
  color: var(--gb-text);
  font: 14px/1.5 "Segoe UI Variable Text", "Segoe UI", "PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", system-ui, sans-serif;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  accent-color: var(--gb-accent);
}
.gb-root[data-theme="warm"], .gb-root[data-theme="ink"] { --gb-surface: var(--gb-overlay); }
.gb-root *, .gb-root *::before, .gb-root *::after { box-sizing: border-box; }
.gb-root, .gb-root * { -webkit-app-region: no-drag; scrollbar-width: thin; scrollbar-color: var(--gb-line-strong) transparent; }
.gb-root ::selection { background: color-mix(in srgb, var(--gb-accent) 32%, transparent); color: var(--gb-text); }
.gb-root :where(button, textarea, input, select) { font: inherit; color: inherit; letter-spacing: normal; }
.gb-root :where(button) { border: 0; padding: 0; background: transparent; cursor: pointer; text-transform: none; }
.gb-root button:disabled { cursor: default; }
.gb-root :focus-visible { outline: 2px solid var(--gb-accent); outline-offset: 2px; }
.gb-root svg { flex: none; }
.gb-root :where(h1, h2, h3, h4, strong) { color: inherit; }
.gb-mono { font-family: "Cascadia Code", "SFMono-Regular", Consolas, ui-monospace, monospace; font-size: 12px; }
.gb-muted, .gb-sep { color: var(--gb-muted); }
.gb-orb { display: block; overflow: visible; }
.gb-orb.is-working .gb-orb-eyes { transform-origin: 39px 42px; animation: gb-blink-eyes 2.8s infinite; }
@keyframes gb-blink-eyes { 0%, 42%, 50%, 100% { transform: scaleY(1); } 46% { transform: scaleY(.15); } }
@keyframes gb-breathe { 0%,100% { opacity: .65 } 50% { opacity: 1 } }
@keyframes gb-spin { to { transform: rotate(360deg) } }
@keyframes gb-blink { 0%,100% { opacity: .2 } 50% { opacity: 1 } }
@keyframes gb-shimmer { 0% { background-position: -200% 0 } 100% { background-position: 200% 0 } }
@keyframes gb-fade { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: none } }
@keyframes gb-slide { from { opacity: 0; transform: translateX(14px) } to { opacity: 1; transform: none } }

/* rail */
.gb-rail { position: relative; z-index: 20; display: flex; flex-direction: column; flex: none; width: 254px; padding: 0 14px 13px; background: var(--gb-panel); border-right: 1px solid var(--gb-line); overflow-y: auto; }
.gb-brand { display: flex; align-items: center; gap: 9px; min-height: 74px; padding: 0 6px; }
.gb-brand-name { font: 680 20px/1 "Segoe UI Variable Display", "Segoe UI", system-ui, sans-serif; letter-spacing: -.5px; }
.gb-presence { display: flex; align-items: center; gap: 6px; color: var(--gb-muted); font-size: 11px; }
.gb-status-dot, .gb-signal { display: inline-block; width: 7px; height: 7px; flex: none; border-radius: 50%; background: var(--gb-faint); }
.gb-status-dot.is-running, .gb-signal { background: var(--gb-success); }
.gb-new-btn { display: flex; align-items: center; gap: 9px; flex: none; width: 100%; height: 42px; padding: 0 13px; border-radius: 11px; color: var(--gb-contrast); background: var(--gb-accent); font-weight: 600; }
.gb-new-btn:hover, .gb-send-btn:hover:not(:disabled) { filter: brightness(1.08); box-shadow: 0 3px 12px var(--gb-shadow); }
.gb-new-kbd { margin-left: auto; font-family: inherit; font-size: 11px; font-weight: 500; opacity: .82; }
.gb-section-label { display: flex; align-items: center; gap: 7px; padding: 0 7px; margin: 22px 0 7px; color: var(--gb-muted); font-size: 12px; font-weight: 600; }
.gb-section-count { font-size: 12px; color: var(--gb-faint); font-variant-numeric: tabular-nums; }
.gb-thread-list { display: flex; flex-direction: column; gap: 3px; min-height: 90px; overflow-y: auto; }
.gb-thread { position: relative; display: flex; align-items: center; gap: 1px; flex: none; border-radius: 10px; padding: 0 5px 0 0; }
.gb-thread:hover { background: var(--gb-panel-2); }
.gb-thread.is-active { background: var(--gb-active); }
.gb-thread-main { display: flex; align-items: flex-start; gap: 9px; min-width: 0; flex: 1; border-radius: inherit; padding: 10px 4px 10px 10px; text-align: left; }
.gb-thread-main:focus-visible { outline-offset: -2px; }
.gb-thread-icon { display: grid; place-items: center; flex: none; width: 18px; height: 21px; color: var(--gb-faint); }
.gb-thread.is-active .gb-thread-icon, .gb-thread.is-active .gb-thread-title { color: var(--gb-accent); }
.gb-thread-text { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.gb-thread-title, .gb-thread-meta { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gb-thread-title { font-size: 13.5px; font-weight: 500; }
.gb-thread-meta { font-size: 11.5px; color: var(--gb-faint); }
.gb-thread-difficulty { margin-left: 7px; }
.gb-thread-difficulty.is-standard { display: none; }
.gb-thread-difficulty.is-simple, .gb-thread.is-running .gb-thread-meta { color: var(--gb-signal); }
.gb-thread-difficulty.is-hard { color: var(--gb-warn); }
.gb-thread-delete, .gb-thread-pin { display: none; place-items: center; width: 28px; height: 32px; flex: none; border-radius: 7px; color: var(--gb-faint); }
.gb-thread:is(:hover,:focus-within) :is(.gb-thread-delete,.gb-thread-pin), .gb-thread-pin.is-pinned { display: grid; }
.gb-thread-delete:hover { background: color-mix(in srgb, var(--gb-error) 12%, transparent); color: var(--gb-error); }
.gb-thread-pin.is-pinned, .gb-thread-pin:hover { color: var(--gb-accent); }
.gb-thread-archived-toggle { min-height: 34px; margin: 7px 0; border-radius: 8px; color: var(--gb-faint); font-size: 12px; text-align: left; padding-left: 10px; }
.gb-thread-archived-toggle:hover { color: var(--gb-text); background: var(--gb-panel-2); }
.gb-thread.is-dragging { opacity: .45; }
.gb-thread[draggable="true"] .gb-thread-main { cursor: grab; }
.gb-thread[draggable="true"] .gb-thread-main:active { cursor: grabbing; }
.gb-thread-empty { padding: 14px 10px; font-size: 13px; color: var(--gb-faint); }
.gb-rail-grow { flex: 1; min-height: 14px; }
.gb-rail-foot { display: flex; flex-direction: column; gap: 2px; border-top: 1px solid var(--gb-line); padding-top: 11px; }
.gb-rail-foot-btn, .gb-host-line { display: flex; align-items: center; gap: 10px; min-height: 35px; padding: 0 10px; border-radius: 8px; color: var(--gb-muted); font-size: 13px; }
.gb-rail-foot-btn:hover { background: var(--gb-panel-2); color: var(--gb-text); }
.gb-host-line { margin-top: 6px; font-size: 11.5px; color: var(--gb-faint); overflow-wrap: anywhere; }
.gb-host-line span + span { margin-left: auto; }
.gb-rail .gb-rail-close { display: none; margin-left: auto; }

/* main + topbar */
.gb-main { position: relative; display: flex; flex-direction: column; flex: 1; min-width: 0; min-height: 0; container: gb-work / inline-size; background: var(--gb-bg); }
.gb-topbar { position: relative; z-index: 48; display: flex; align-items: center; flex: none; gap: 14px; min-height: 74px; padding: 12px 24px; background: var(--gb-bg); border-bottom: 1px solid var(--gb-line); }
.gb-topbar-left { display: flex; flex: 1; min-width: 0; flex-direction: column; gap: 3px; }
.gb-topbar-title { min-width: 0; max-width: 100%; }
.gb-topbar-name, .gb-topbar-status > .gb-mono { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gb-topbar-name { font-size: 16px; font-weight: 620; line-height: 1.45; cursor: text; }
.gb-topbar-input { max-width: 100%; width: 420px; padding: 3px 7px; border-radius: 7px; border: 1px solid var(--gb-line-strong); background: var(--gb-panel); font-size: 15px; }
.gb-topbar-status { display: flex; align-items: center; gap: 7px; font-size: 12px; white-space: nowrap; color: var(--gb-muted); }
.gb-topbar-status .gb-mono { font: inherit; }
.gb-topbar-meta { display: flex; align-items: center; gap: 7px; flex: none; }
.gb-icon-btn, .gb-attach-btn, .gb-foot-icon { display: inline-grid; place-items: center; width: 36px; height: 36px; border-radius: 10px; color: var(--gb-muted); flex: none; }
.gb-icon-btn:hover, .gb-icon-btn[aria-expanded=true], .gb-theme-trigger:is(:hover,[aria-expanded=true]), .gb-foot-icon:hover { background: var(--gb-panel-2); color: var(--gb-text); }
.gb-icon-btn.is-on, .gb-foot-icon[aria-pressed=true] { color: var(--gb-accent); }
.gb-theme-trigger { display: flex; align-items: center; justify-content: center; height: 36px; gap: 8px; padding: 0 10px; border-radius: 10px; color: var(--gb-muted); font-size: 13px; }
.gb-theme-swatch { display: inline-block; flex: none; width: 18px; height: 18px; border-radius: 50%; border: 1px solid color-mix(in srgb, var(--gb-text) 20%, transparent); }
.gb-theme-swatch.is-dark { background: linear-gradient(135deg, #12141a 0 40%, #96a3f2 41% 70%, #aabaff 71%); }
.gb-theme-swatch.is-warm { background: linear-gradient(135deg, #fcf8f1 0 40%, #ffc08a 41% 70%, #9a4314 71%); }
.gb-theme-swatch.is-ink { background: linear-gradient(135deg, #f7f8f5 0 40%, #faf4e3 41% 70%, #276253 71%); }
.gb-theme-swatch.is-aurora { background: linear-gradient(135deg, #0e1b1e 0 40%, #64efc9 41% 70%, #87dbce 71%); }
.gb-theme-swatch.is-ember { background: linear-gradient(135deg, #1b171b 0 40%, #f59464 41% 70%, #ffa58f 71%); }
.gb-theme-pop, .gb-more-pop, .gb-template-menu, .gb-mention-pop { position: absolute; z-index: 52; width: min(274px, 100% - 24px); max-height: min(360px, 100cqh - 92px); overflow-y: auto; padding: 7px; border: 1px solid var(--gb-line); border-radius: 16px; background: var(--gb-overlay); box-shadow: 0 18px 46px var(--gb-shadow), 0 2px 6px var(--gb-shadow); }
.gb-theme-pop, .gb-more-pop { top: calc(100% - 4px); right: 18px; }
.gb-more-pop { width: min(202px, 100% - 24px); }
.gb-theme-pop-head, .gb-template-head { display: flex; align-items: center; gap: 8px; padding: 6px 10px 9px; font-size: 12px; font-weight: 600; color: var(--gb-muted); }
.gb-theme-option, .gb-more-pop button, .gb-template-item { display: flex; align-items: center; gap: 12px; width: 100%; padding: 9px 10px; font-size: 13px; color: var(--gb-text); text-align: left; border-radius: 10px; }
.gb-theme-option:hover, .gb-more-pop button:hover, .gb-template-item:hover { background: color-mix(in srgb, var(--gb-accent) 9%, transparent); }
.gb-more-pop svg, .gb-template-item > svg { color: var(--gb-muted); }
.gb-theme-option.is-active { background: var(--gb-active); }
.gb-theme-option .gb-theme-swatch { width: 38px; height: 32px; border-radius: 8px; }
.gb-theme-option-text { display: flex; flex-direction: column; gap: 1px; min-width: 0; flex: 1; }
.gb-theme-option-text strong { font-size: 14px; font-weight: 600; }
.gb-theme-option-text small { color: var(--gb-muted); font-size: 12px; }
.gb-theme-option > svg { color: var(--gb-accent); }
.gb-kicker, .gb-kicker-small { color: var(--gb-muted); font-size: 12px; font-weight: 600; }
.gb-offline { display: flex; align-items: center; gap: 8px; padding: 7px 26px; border-bottom: 1px solid color-mix(in srgb, var(--gb-warn) 28%, var(--gb-line)); background: color-mix(in srgb, var(--gb-warn) 10%, transparent); color: var(--gb-warn); font-size: 13px; }
.gb-offline-sub { color: var(--gb-muted); }

/* chat */
.gb-chat-view { position: relative; flex: 1; min-height: 0; display: flex; flex-direction: column; }
.gb-chat-scroll { flex: 1; min-height: 0; overflow-y: auto; overflow-x: hidden; overscroll-behavior: contain; }
.gb-pinned-wrap { position: relative; width: calc(100% - 28px); max-width: var(--gb-column); margin: 9px auto 5px; }
.gb-guide-backdrop, .gb-modal-backdrop, .gb-search-overlay { position: fixed; inset: 0; z-index: 220; display: flex; align-items: center; justify-content: center; padding: clamp(10px, 4cqw, 24px); background: #070b176b; backdrop-filter: blur(5px); }
.gb-guide { width: min(530px, 100%); max-height: 100%; overflow: auto; padding: clamp(14px, 4cqw, 26px); border: 1px solid var(--gb-line); border-radius: 22px; background: var(--gb-overlay); box-shadow: 0 20px 70px var(--gb-shadow); }
.gb-guide-head { display: flex; align-items: center; gap: 12px; }
.gb-guide-headings { flex: 1; min-width: 0; }
.gb-guide-kicker { display: block; color: var(--gb-muted); font-size: 12px; }
.gb-guide-headings h2 { margin: 0; color: var(--gb-text); font-size: 19px; font-weight: 600; }
.gb-guide-progress { display: flex; gap: 10px; margin: 24px 0 16px; }
.gb-guide-dot { display: grid; place-items: center; flex: 1; height: 32px; border-radius: 9px; color: var(--gb-muted); background: var(--gb-panel-2); font-size: 13px; font-weight: 600; }
.gb-guide-dot:hover { color: var(--gb-text); }
.gb-guide-dot.is-active { color: var(--gb-contrast); background: var(--gb-accent); }
.gb-guide-dot.is-done { color: var(--gb-accent); background: var(--gb-active); }
.gb-guide-body { padding: 8px 2px 18px; }
.gb-guide-step { color: var(--gb-accent); font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums; }
.gb-guide-body h3 { margin: 5px 0 8px; color: var(--gb-text); font-size: 21px; font-weight: 620; }
.gb-guide-body p { margin: 0; color: var(--gb-muted); font-size: 14px; line-height: 1.75; }
.gb-guide-list { display: grid; gap: 10px; margin: 16px 0 0; padding: 14px; background: var(--gb-panel); border-radius: 12px; list-style: none; }
.gb-guide-list li { display: flex; align-items: flex-start; gap: 8px; font-size: 13px; line-height: 1.62; }
.gb-guide-list li > svg { margin-top: 4px; color: var(--gb-success); }
.gb-guide-action { display: inline-flex; align-items: center; gap: 6px; margin-top: 14px; padding: 8px 12px; border-radius: 9px; color: var(--gb-accent); font-size: 13px; font-weight: 600; background: var(--gb-active); }
.gb-guide-action:hover { filter: brightness(1.08); }
.gb-guide-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; border-top: 1px solid var(--gb-line); padding-top: 16px; }
.gb-guide-foot-right { display: flex; gap: 8px; }
.gb-guide-foot .gb-small-btn { min-height: 36px; padding: 0 13px; border-radius: 10px; font-size: 13px; }
.gb-guide-foot .gb-small-btn.is-primary { color: var(--gb-contrast); background: var(--gb-accent); border-color: transparent; font-weight: 600; }
.gb-replay { width: min(680px, 92cqw); }
.gb-modal-title { color: var(--gb-text); font-size: 14px; font-weight: 600; letter-spacing: .025em; }
.gb-modal-sub { margin-top: 3px; color: var(--gb-faint); font-family: "Cascadia Code", Consolas, monospace; font-size: 12px; }
.gb-replay-body { flex: 1; min-height: 220px; max-height: 56cqh; overflow: auto; padding: 18px; background: color-mix(in srgb, var(--gb-panel-2) 26%, transparent); }
.gb-replay-item { display: flex; flex-direction: column; gap: 8px; }
.gb-replay-author { color: var(--gb-signal); font-family: "Cascadia Code", Consolas, monospace; font-size: 12px; letter-spacing: .025em; }
.gb-replay-author.is-user { color: var(--gb-muted); }
.gb-replay-text { white-space: pre-wrap; overflow-wrap: anywhere; color: var(--gb-text); font-size: 12px; line-height: 1.75; }
.gb-replay-empty { color: var(--gb-faint); font-size: 13px; }
.gb-replay-controls { display: flex; align-items: center; gap: 10px; flex: none; padding: 12px 16px; border-top: 1px solid var(--gb-line); }
.gb-replay-controls input[type="range"] { flex: 1; accent-color: var(--gb-signal); }
.gb-model-warning { display: flex; align-items: flex-start; gap: 7px; width: calc(100% - 28px); max-width: var(--gb-column); margin: 9px auto 4px; padding: 7px 9px; border: 1px solid color-mix(in srgb, var(--gb-warn) 40%, var(--gb-line)); border-radius: 8px; background: color-mix(in srgb, var(--gb-warn) 10%, transparent); color: var(--gb-warn); }
.gb-problem { display: flex; gap: 10px; margin: 16px 0 16px 38px; padding: 12px 13px; border: 1px solid color-mix(in srgb, var(--gb-error) 36%, var(--gb-line)); border-radius: 11px; background: color-mix(in srgb, var(--gb-error) 7%, transparent); animation: gb-fade .25s ease both; }
.gb-problem-icon { display: grid; place-items: center; width: 26px; height: 26px; flex: none; border-radius: 7px; background: color-mix(in srgb, var(--gb-error) 13%, transparent); color: var(--gb-error); }
.gb-problem-body { flex: 1; min-width: 0; }
.gb-problem-title { color: var(--gb-text); font-size: 13px; font-weight: 650; }
.gb-problem-reason { margin: 5px 0 4px; color: var(--gb-muted); font-size: 12.5px; line-height: 1.6; overflow-wrap: anywhere; }
.gb-problem-tried { color: var(--gb-faint); font-size: 12px; line-height: 1.6; }
.gb-problem-actions { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 9px; }
.gb-problem-details { margin-top: 8px; color: var(--gb-faint); font-size: 12px; }
.gb-problem-details summary { cursor: pointer; }
.gb-problem-details pre { max-height: 180px; margin: 6px 0 0; overflow: auto; padding: 7px; border-radius: 6px; background: color-mix(in srgb, var(--gb-panel-2) 60%, transparent); color: var(--gb-muted); font-size: 11.5px; white-space: pre-wrap; overflow-wrap: anywhere; }
.gb-update-banner { display: flex; align-items: center; gap: 9px; width: calc(100% - 28px); max-width: var(--gb-column); flex-wrap: wrap; margin: 9px auto 4px; padding: 7px 9px; border: 1px solid color-mix(in srgb, var(--gb-signal) 34%, var(--gb-line)); border-radius: 8px; background: color-mix(in srgb, var(--gb-signal) 8%, transparent); color: var(--gb-text); }
.gb-update-banner > svg { flex: none; color: var(--gb-signal); }
.gb-stall-banner { display: flex; align-items: center; gap: 8px; width: calc(100% - 28px); max-width: var(--gb-column); flex-wrap: wrap; margin: 9px auto 4px; padding: 7px 9px; border: 1px solid color-mix(in srgb, var(--gb-warn) 40%, var(--gb-line)); border-radius: 8px; background: color-mix(in srgb, var(--gb-warn) 8%, transparent); color: var(--gb-warn); font-size: 12px; }
.gb-stall-banner > svg { flex: none; }
.gb-stall-banner > span { flex: 1; }
.gb-update-text { display: flex; flex-direction: column; gap: 2px; flex: 1; min-width: 0; font-size: 12px; }
.gb-update-text strong { font-size: 12px; }
.gb-update-text span { color: var(--gb-muted); }
.gb-model-warning-text { display: flex; flex-direction: column; gap: 2px; font-size: 12px; }
.gb-model-warning-text strong { font-size: 12px; }
.gb-model-warning-text span { color: var(--gb-muted); }
.gb-pinned { display: flex; align-items: center; gap: 6px; width: 100%; padding: 5px 9px; border: 1px solid var(--gb-line); border-radius: 8px; background: color-mix(in srgb, var(--gb-panel-2) 45%, transparent); }
.gb-pinned > svg { flex: none; color: var(--gb-signal); }
.gb-pinned-body { display: flex; align-items: center; gap: 6px; flex: 1; min-width: 0; border: 0; background: transparent; text-align: left; cursor: pointer; }
.gb-pinned-label { flex: none; color: var(--gb-signal); font-size: 11.5px; }
.gb-pinned-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--gb-faint); font-size: 12px; }
.gb-pinned-count { flex: none; height: 18px; padding: 0 5px; border: 1px solid var(--gb-line); border-radius: 999px; background: transparent; color: var(--gb-muted); font-size: 11.5px; }
.gb-pinned-count:hover { border-color: var(--gb-line-strong); color: var(--gb-text); }
.gb-pinned-list { display: flex; flex-direction: column; gap: 2px; max-height: 180px; margin-top: 4px; padding: 4px; overflow: auto; border: 1px solid var(--gb-line); border-radius: 8px; background: var(--gb-panel); }
.gb-pinned-item { display: flex; align-items: center; gap: 4px; }
.gb-pinned-item-main { display: flex; align-items: center; gap: 6px; flex: 1; min-width: 0; padding: 4px 6px; border: 0; border-radius: 5px; background: transparent; text-align: left; }
.gb-pinned-item-main:hover { background: color-mix(in srgb, var(--gb-panel-2) 65%, transparent); }
.gb-pinned-item-name { flex: none; color: var(--gb-signal); font-size: 11.5px; }
.gb-pinned-item-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--gb-faint); font-size: 11.5px; }
.gb-pinned-clear { flex: none; width: 18px; height: 18px; border: 0; border-radius: 5px; background: transparent; color: var(--gb-faint); font-size: 12px; }
.gb-pinned-clear:hover { background: color-mix(in srgb, var(--gb-error) 14%, transparent); color: var(--gb-error); }
.gb-search-overlay { align-items: flex-start; padding-top: 10cqh; }
.gb-search-panel { display: flex; flex-direction: column; width: min(640px, 100%); max-height: 80cqh; overflow: hidden; border: 1px solid var(--gb-line-strong); border-radius: 16px; background: var(--gb-overlay); box-shadow: 0 20px 60px var(--gb-shadow); }
.gb-search-head { display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-bottom: 1px solid var(--gb-line); }
.gb-search-head:focus-within { border-color: var(--gb-accent); }
.gb-root .gb-search-head input:focus-visible { outline: 0; }
.gb-search-head input { flex: 1; min-width: 0; border: 0; padding: 4px 2px; background: transparent; color: var(--gb-text); font-size: 14px; }
.gb-search-close { width: 32px; height: 32px; flex: none; color: var(--gb-muted); border-radius: 8px; font-size: 18px; }
.gb-search-close:hover { background: color-mix(in srgb, var(--gb-panel-2) 70%, transparent); color: var(--gb-text); }
.gb-search-scope { display: flex; gap: 2px; flex: none; padding: 2px; border: 1px solid var(--gb-line); border-radius: 9px; }
.gb-pins-title { flex: 1; color: var(--gb-text); font-size: 12px; }
.gb-pin-row { display: flex; align-items: center; gap: 4px; }
.gb-pin-row .gb-search-item { flex: 1; min-width: 0; }
.gb-search-scope-btn { padding: 6px 8px; border: 0; border-radius: 4px; background: transparent; color: var(--gb-muted); font-size: 12px; }
.gb-search-scope-btn.is-active { background: color-mix(in srgb, var(--gb-panel-2) 80%, transparent); color: var(--gb-text); }
.gb-search-results { display: flex; flex-direction: column; gap: 2px; padding: 6px; overflow: auto; }
.gb-search-pager { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 8px 12px; border-top: 1px solid var(--gb-line); font-size: 12px; color: var(--gb-muted); }
.gb-search-pager .gb-small-btn { min-height: 32px; font-size: 12px; }
.gb-search-pager button:disabled { opacity: .45; cursor: default; }
.gb-search-item { display: flex; flex-direction: column; gap: 4px; padding: 7px 8px; border: 0; border-radius: 7px; background: transparent; text-align: left; }
.gb-search-item:hover { background: color-mix(in srgb, var(--gb-panel-2) 65%, transparent); }
.gb-search-meta { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--gb-muted); font-size: 13px; }
.gb-search-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--gb-text); font-size: 13px; line-height: 1.5; }
.gb-search-results > .gb-search-item { flex-shrink: 0; min-height: 48px; }
.gb-search-text mark { border-radius: 2px; background: color-mix(in srgb, var(--gb-signal) 32%, transparent); color: var(--gb-text); }
.gb-search-empty { padding: 16px; color: var(--gb-muted); font-size: 12px; text-align: center; }
.gb-search-empty button { margin-left: 8px; }
.gb-command-list { display: flex; flex-direction: column; gap: 3px; padding: 4px; }
.gb-command-head { display: flex; align-items: center; gap: 7px; padding: 6px 8px 8px; color: var(--gb-faint); font-size: 11.5px; letter-spacing: .025em; text-transform: uppercase; }
.gb-command-head span { flex: 1; }
.gb-command-item { display: flex; align-items: center; gap: 9px; width: 100%; padding: 9px 9px; border: 1px solid transparent; border-radius: 8px; background: transparent; color: var(--gb-text); font-size: 13px; text-align: left; transition: background .15s ease, border-color .15s ease, transform .15s ease; }
.gb-command-item:hover { background: color-mix(in srgb, var(--gb-panel-2) 70%, transparent); border-color: var(--gb-line); transform: translateX(2px); }
.gb-command-item > svg { color: var(--gb-signal); flex: none; }
.gb-command-item > span { flex: 1; }
.gb-search-hint { margin: 6px 8px 4px; color: var(--gb-muted); font-size: 12px; line-height: 1.6; }
.gb-search-item.is-memory { border-left: 2px solid color-mix(in srgb, var(--gb-signal) 55%, transparent); }
.gb-search-item.is-thread { border-left: 2px solid color-mix(in srgb, var(--gb-accent) 55%, transparent); }
.gb-chat-inner { max-width: calc(var(--gb-column) + 2 * var(--gb-gutter)); margin: 0 auto; padding: 28px var(--gb-gutter) 12px; }
.gb-chat-inner.is-empty { display: flex; align-items: center; min-height: 100%; padding-block: 12px; }
.gb-chat-spacer { height: 14px; }
.gb-history-load { display: flex; justify-content: center; padding: 4px 0 14px; }
.gb-history-end { color: var(--gb-faint); font-size: 11.5px; }
.gb-quote { display: block; width: 100%; margin: 4px 0 8px; padding: 6px 9px; border: 0; border-left: 2px solid var(--gb-line-strong); border-radius: 0 6px 6px 0; background: color-mix(in srgb, var(--gb-panel-2) 45%, transparent); text-align: left; cursor: pointer; }
.gb-quote:hover { border-left-color: var(--gb-signal); background: color-mix(in srgb, var(--gb-panel-2) 70%, transparent); }
.gb-quote-author { display: block; color: var(--gb-muted); font-size: 11.5px; }
.gb-quote p { margin: 2px 0 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--gb-faint); font-size: 12px; }
.gb-quote-static { cursor: default; }
.gb-quote-static:hover { border-left-color: var(--gb-line-strong); background: color-mix(in srgb, var(--gb-panel-2) 45%, transparent); }
.gb-compose-quote { position: relative; display: flex; flex-direction: column; gap: 1px; margin: 0 0 7px; padding: 5px 26px 5px 8px; border-left: 2px solid var(--gb-signal); border-radius: 0 6px 6px 0; background: color-mix(in srgb, var(--gb-panel-2) 55%, transparent); }
.gb-compose-quote-label { color: var(--gb-muted); font-size: 11.5px; }
.gb-compose-quote p { margin: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--gb-faint); font-size: 12px; }
.gb-compose-quote-clear { position: absolute; top: 3px; right: 4px; width: 18px; height: 18px; border: 0; border-radius: 5px; background: transparent; color: var(--gb-faint); font-size: 12px; }
.gb-compose-quote-clear:hover { background: color-mix(in srgb, var(--gb-error) 14%, transparent); color: var(--gb-error); }
.gb-message-flash, .is-flash { animation: gb-flash 1.4s ease; }
@keyframes gb-flash { 0% { background: color-mix(in srgb, var(--gb-signal) 16%, transparent); } 100% { background: transparent; } }
.gb-meeting-minutes { margin-top: 10px; padding: 8px; border: 1px solid var(--gb-line); border-radius: 8px; }
.gb-meeting-minutes-head { display: flex; justify-content: space-between; margin-bottom: 4px; color: var(--gb-muted); font-size: 12px; }
.gb-meeting-minutes p { max-height: 140px; margin: 0 0 6px; overflow: auto; color: var(--gb-faint); font-size: 12px; line-height: 1.5; white-space: pre-wrap; }
.gb-meeting-history { margin-top: 10px; }
.gb-meeting-actions { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
.gb-meeting-search { width: 100%; margin: 4px 0 6px; padding: 5px 7px; border: 1px solid var(--gb-line); border-radius: 7px; background: color-mix(in srgb, var(--gb-bg) 70%, transparent); color: var(--gb-text); font-size: 12px; outline: 0; }
.gb-meeting-search:focus { border-color: var(--gb-line-strong); }
.gb-meeting-history-head { margin-bottom: 4px; color: var(--gb-muted); font-size: 12px; }
.gb-meeting-history-item { padding: 4px 0; border-top: 1px solid var(--gb-line); }
.gb-meeting-history-item summary { display: flex; justify-content: space-between; gap: 6px; color: var(--gb-muted); font-size: 12px; cursor: pointer; }
.gb-meeting-history-item p { max-height: 160px; margin: 4px 0 0; overflow: auto; color: var(--gb-faint); font-size: 11.5px; line-height: 1.5; white-space: pre-wrap; }
.gb-jump { position: absolute; left: 50%; bottom: 14px; z-index: 8; display: flex; align-items: center; gap: 6px; transform: translateX(-50%); height: 28px; padding: 0 11px; border: 1px solid var(--gb-line-strong); border-radius: 999px; background: color-mix(in srgb, var(--gb-overlay) 92%, transparent); color: var(--gb-muted); font-size: 12.5px; box-shadow: 0 8px 30px rgba(0,0,0,.35); }
.gb-jump:hover { color: var(--gb-text); }

/* Start a draft */
.gb-welcome { flex: 1; min-width: 0; margin: auto; text-align: center; }
.gb-landscape { position: relative; width: min(100%, 84cqh); margin: 0 auto; aspect-ratio: 10 / 3; mask-image: linear-gradient(90deg, transparent, black 3% 97%, transparent); pointer-events: none; user-select: none; }
.gb-scenery { width: 100%; height: 100%; display: block; }
.gb-mascot { position: absolute; left: 50%; top: 44%; width: 15%; height: auto; transform: translate(-50%, -50%); filter: drop-shadow(0 10px 9px #12172826); }
.gb-hero-title { margin: 4px 0 10px; font-size: clamp(25px, 4cqw, 36px); line-height: 1.32; font-weight: 650; letter-spacing: -.025em; text-wrap: balance; color: var(--gb-text); }
.gb-hero-sub { margin: 0; color: var(--gb-muted); font-size: 14px; line-height: 1.6; text-wrap: balance; }
.gb-chips { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 12px; max-width: 584px; margin: 30px auto 0; }
.gb-chip { display: flex; align-items: center; gap: 13px; padding: 12px 17px 12px 13px; border-radius: 15px; border: 1px solid var(--gb-line); background: var(--gb-surface); color: var(--gb-text); text-align: left; font-size: 14px; font-weight: 500; transition: border-color .16s, transform .16s, background .16s; }
.gb-chip-icon { display: grid; place-items: center; width: 34px; height: 34px; flex: none; border-radius: 10px; color: var(--gb-accent); background: color-mix(in srgb, currentColor 12%, transparent); }
.gb-chip:nth-child(2) .gb-chip-icon { color: var(--gb-warn); }
.gb-chip:nth-child(3) .gb-chip-icon { color: var(--gb-success); }
.gb-chip:nth-child(4) .gb-chip-icon { color: color-mix(in srgb, var(--gb-error) 58%, var(--gb-accent)); }
.gb-chip > svg { margin-left: auto; color: var(--gb-faint); transition: transform .16s; }
.gb-chip:hover { border-color: color-mix(in srgb, var(--gb-accent) 60%, var(--gb-line)); transform: translateY(-2px); background: color-mix(in srgb, var(--gb-accent) 6%, var(--gb-surface)); }
.gb-chip:hover > svg { transform: translate(2px,-2px); color: var(--gb-accent); }
.gb-welcome-team { display: inline-flex; align-items: center; justify-content: center; gap: 7px; color: var(--gb-muted); margin-top: 14px; padding: 6px 10px; font-size: 13px; border-radius: 8px; }
.gb-welcome-team:hover { background: var(--gb-panel-2); color: var(--gb-text); }

/* messages */
.gb-user { display: flex; justify-content: flex-end; margin: 8px 0 24px; animation: gb-fade .28s ease both; content-visibility: auto; contain-intrinsic-size: auto 120px; }
.gb-user-bubble { max-width: min(80%, 640px); padding: 13px 18px 10px; border-radius: 18px 18px 5px 18px; background: var(--gb-active); }
.gb-user.is-pending .gb-user-bubble { opacity: .72; }
.gb-user-text { white-space: pre-wrap; overflow-wrap: anywhere; font-size: 15px; line-height: 1.7; }
.gb-user-meta { display: flex; align-items: center; justify-content: flex-end; gap: 5px; margin-top: 5px; font-size: 11px; color: var(--gb-muted); }
.gb-assistant { display: flex; gap: 12px; margin: 26px 0; animation: gb-fade .3s ease both; content-visibility: auto; contain-intrinsic-size: auto 160px; }
.gb-assistant-avatar { padding-top: 1px; }
.gb-assistant-body { flex: 1; min-width: 0; }
.gb-assistant-head { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; min-height: 32px; margin-bottom: 7px; font-size: 12px; color: var(--gb-faint); }
.gb-author { font-size: 15px; font-weight: 650; color: var(--gb-text); }
.gb-time { font-variant-numeric: tabular-nums; }
.gb-model-tag { font-size: 11px; color: var(--gb-muted); background: var(--gb-panel-2); border-radius: 5px; padding: 2px 6px; }
.gb-md { font-size: 15px; line-height: 1.8; overflow-wrap: anywhere; }
.gb-attachments { display: flex; flex-direction: column; gap: 8px; margin: 2px 0 12px; }
.gb-attachment-group { display: flex; flex-direction: column; gap: 5px; }
.gb-attachment-group-label { color: var(--gb-faint); font-size: 11.5px; letter-spacing: .025em; text-transform: uppercase; }
.gb-attachment-group-row { display: flex; flex-wrap: wrap; gap: 7px; }
.gb-attachment { display: inline-flex; align-items: center; gap: 2px; max-width: min(100%, 400px); padding: 5px 6px 5px 9px; border: 1px solid var(--gb-line); border-radius: 8px; background: color-mix(in srgb, var(--gb-panel-2) 60%, transparent); color: var(--gb-text); font-size: 12.5px; }
.gb-attachment:hover { border-color: color-mix(in srgb, var(--gb-signal) 45%, var(--gb-line)); background: color-mix(in srgb, var(--gb-panel-2) 85%, transparent); }
.gb-attachment-main { display: inline-flex; align-items: center; gap: 7px; min-width: 0; padding: 2px 3px; border: 0; background: transparent; color: inherit; text-align: left; }
.gb-attachment-main > svg { flex: none; color: var(--gb-signal); }
.gb-attachment:focus-within { border-color: color-mix(in srgb, var(--gb-signal) 55%, var(--gb-line)); box-shadow: 0 0 0 2px color-mix(in srgb, var(--gb-signal) 18%, transparent); }
.gb-attachment-thumb { width: 28px; height: 28px; flex: none; border-radius: 5px; object-fit: cover; background: var(--gb-panel); }
.gb-attachment-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gb-attachment-copy { display: grid; place-items: center; width: 22px; height: 22px; flex: none; padding: 0; border: 0; border-radius: 5px; background: transparent; color: var(--gb-faint); }
.gb-attachment-copy:hover { color: var(--gb-text); background: color-mix(in srgb, var(--gb-line) 55%, transparent); }
.gb-attachment-lightbox { position: fixed; inset: 0; z-index: 240; display: grid; place-items: center; padding: 32px; background: rgba(0, 0, 0, .74); backdrop-filter: blur(8px); animation: gb-fade .16s ease both; }
.gb-attachment-lightbox img { max-width: min(92cqw, 1200px); max-height: 82cqh; border: 1px solid rgba(255,255,255,.14); border-radius: 12px; box-shadow: 0 28px 90px rgba(0,0,0,.55); object-fit: contain; transition: transform .12s ease; user-select: none; }
.gb-attachment-lightbox-stage { display: grid; place-items: center; max-width: 92cqw; max-height: 82cqh; overflow: hidden; touch-action: none; }
.gb-attachment-lightbox-stage.is-zoomed { cursor: grab; }
.gb-attachment-lightbox-stage.is-zoomed:active { cursor: grabbing; }
.gb-attachment-lightbox-close { position: absolute; right: 24px; bottom: 24px; display: inline-flex; align-items: center; gap: 6px; min-width: 34px; height: 34px; padding: 0 12px; border: 1px solid rgba(255,255,255,.2); border-radius: 999px; background: rgba(0,0,0,.55); color: #fff; font-size: 12.5px; }
.gb-attachment-lightbox-close:hover { background: rgba(255,255,255,.14); }
.gb-attachment-lightbox-download { position: absolute; right: 112px; bottom: 24px; display: inline-flex; align-items: center; gap: 6px; height: 34px; padding: 0 12px; border: 1px solid rgba(255,255,255,.2); border-radius: 999px; background: rgba(0,0,0,.55); color: #fff; font-size: 12.5px; text-decoration: none; }
.gb-attachment-lightbox-download:hover { background: rgba(255,255,255,.14); }
.gb-attachment-lightbox-count { position: absolute; left: 24px; bottom: 64px; color: rgba(255,255,255,.72); font-family: "Cascadia Code", Consolas, monospace; font-size: 12.5px; letter-spacing: .025em; }
.gb-attachment-lightbox-zoom { position: absolute; left: 24px; bottom: 24px; display: inline-flex; align-items: center; gap: 3px; padding: 3px; border: 1px solid rgba(255,255,255,.2); border-radius: 999px; background: rgba(0,0,0,.55); color: #fff; font-size: 12.5px; }
.gb-attachment-lightbox-zoom button { min-width: 26px; height: 26px; padding: 0 7px; border: 0; border-radius: 999px; background: transparent; color: #fff; font-size: 13px; }
.gb-attachment-lightbox-zoom button:hover { background: rgba(255,255,255,.14); }
.gb-attachment-lightbox-zoom span { min-width: 36px; text-align: center; font-family: "Cascadia Code", Consolas, monospace; font-size: 12px; color: rgba(255,255,255,.72); }
.gb-attachment-lightbox-nav { position: absolute; top: 50%; transform: translateY(-50%); display: grid; place-items: center; width: 42px; height: 42px; border: 1px solid rgba(255,255,255,.2); border-radius: 999px; background: rgba(0,0,0,.5); color: #fff; }
.gb-attachment-lightbox-nav:hover { background: rgba(255,255,255,.16); }
.gb-attachment-lightbox-nav.is-prev { left: 22px; }
.gb-attachment-lightbox-nav.is-next { right: 22px; }
.gb-attachment-lightbox button:focus-visible, .gb-attachment-lightbox a:focus-visible { outline: 2px solid var(--gb-accent); outline-offset: 2px; }
.gb-md p { margin: 0 0 12px; }
.gb-md p:last-child { margin-bottom: 0; }
.gb-md-heading { margin: 18px 0 8px; font-size: 17px; line-height: 1.4; font-weight: 650; letter-spacing: -.01em; }
.gb-md-list { margin: 0 0 12px; padding-left: 20px; }
.gb-md-list li { margin: 4px 0; }
.gb-md-quote { margin: 0 0 12px; padding: 2px 0 2px 13px; border-left: 2px solid var(--gb-line-strong); color: var(--gb-muted); }
.gb-md-quote p { margin: 0 0 6px; }
.gb-link { color: var(--gb-signal); text-decoration: none; border-bottom: 1px solid color-mix(in srgb, var(--gb-signal) 35%, transparent); }
.gb-link:hover { border-bottom-color: var(--gb-signal); }
.gb-inline-code { padding: 1px 5px; border: 1px solid var(--gb-line); border-radius: 4px; background: color-mix(in srgb, var(--gb-panel-2) 70%, transparent); font-family: "Cascadia Code", Consolas, monospace; font-size: .88em; }
.gb-codeblock { margin: 12px 0; border: 1px solid var(--gb-line); border-radius: 11px; overflow: hidden; background: var(--gb-panel); }
.gb-codeblock-head { display: flex; align-items: center; justify-content: space-between; height: 38px; padding: 0 10px 0 12px; border-bottom: 1px solid var(--gb-line); font-family: "Cascadia Code", Consolas, monospace; font-size: 11.5px; letter-spacing: .025em; color: var(--gb-faint); }
.gb-code-copy { display: flex; align-items: center; gap: 4px; padding: 3px 6px; border: 0; border-radius: 4px; background: transparent; color: var(--gb-faint); font-size: 11.5px; }
.gb-code-copy:hover { color: var(--gb-text); background: var(--gb-panel-2); }
.gb-codeblock pre { margin: 0; padding: 12px 13px; overflow-x: auto; font-family: "Cascadia Code", Consolas, monospace; font-size: 13.5px; line-height: 1.62; color: var(--gb-text); }
.gb-cursor { display: inline-block; width: 6px; height: 14px; margin-left: 2px; vertical-align: -2px; background: var(--gb-signal); animation: gb-blink 1s steps(2) infinite; }
.gb-typing { display: flex; align-items: center; gap: 4px; height: 20px; }
.gb-typing span { width: 5px; height: 5px; border-radius: 50%; background: var(--gb-muted); animation: gb-blink 1.2s ease-in-out infinite; }
.gb-typing span:nth-child(2) { animation-delay: .15s; }
.gb-typing span:nth-child(3) { animation-delay: .3s; }
.gb-message-tools { display: flex; align-items: center; flex-wrap: wrap; gap: 2px; margin-top: 10px; }
.gb-message-tools .gb-ghost-btn { height: 32px; }
.gb-ghost-btn { display: inline-flex; align-items: center; gap: 5px; height: 25px; padding: 0 7px; border: 0; border-radius: 5px; background: transparent; color: var(--gb-faint); font-size: 12px; }
.gb-ghost-btn:hover { color: var(--gb-text); background: var(--gb-panel-2); }
.gb-reasoning { margin: 0 0 10px; }
.gb-reasoning-toggle { display: flex; align-items: center; gap: 5px; padding: 3px 7px 3px 4px; border: 1px solid var(--gb-line); border-radius: 5px; background: transparent; color: var(--gb-faint); font-size: 12px; }
.gb-reasoning-toggle:hover { color: var(--gb-muted); border-color: var(--gb-line-strong); }
.gb-reasoning-count { opacity: .55; font-family: "Cascadia Code", Consolas, monospace; font-size: 11.5px; }
.gb-reasoning-body { margin-top: 7px; padding: 10px 12px; border-left: 2px solid var(--gb-line-strong); color: var(--gb-muted); font-size: 13px; line-height: 1.65; white-space: pre-wrap; max-height: 240px; overflow-y: auto; }
.gb-reasoning-body p { margin: 0 0 5px; }
.gb-thought { margin: 0 0 16px 38px; border: 1px solid var(--gb-line); border-radius: 10px; overflow: hidden; background: color-mix(in srgb, var(--gb-panel) 58%, transparent); animation: gb-fade .3s ease both; }
.gb-thought.is-streaming { border-color: color-mix(in srgb, var(--gb-signal) 32%, var(--gb-line)); }
.gb-thought-head { display: flex; align-items: center; gap: 7px; padding: 8px 10px; }
.gb-thought-label { color: var(--gb-muted); font-size: 12.5px; letter-spacing: .025em; }
.gb-thought.is-streaming .gb-thought-label { color: var(--gb-signal); }
.gb-thought-count { flex: 1; color: var(--gb-faint); font-size: 11.5px; opacity: .65; }
.gb-thought-toggle { display: inline-flex; align-items: center; gap: 4px; padding: 3px 6px; border: 1px solid var(--gb-line); border-radius: 5px; background: transparent; color: var(--gb-faint); font-size: 11.5px; }
.gb-thought-toggle:hover { color: var(--gb-text); border-color: var(--gb-line-strong); }
.gb-thought-body { max-height: 300px; overflow-y: auto; padding: 9px 12px 11px; border-top: 1px solid var(--gb-line); color: var(--gb-muted); font-size: 13px; line-height: 1.68; white-space: pre-wrap; }
.gb-thought-body p { margin: 0 0 5px; }

/* activity */
.gb-run { margin: 15px 0 15px 38px; border: 1px solid var(--gb-line); border-radius: 12px; overflow: hidden; background: color-mix(in srgb, var(--gb-panel) 42%, transparent); animation: gb-fade .3s ease both; }
.gb-run.is-running { border-color: color-mix(in srgb, var(--gb-signal) 26%, var(--gb-line)); }
.gb-run.is-failed { border-color: color-mix(in srgb, var(--gb-error) 30%, var(--gb-line)); }
.gb-run-head { display: flex; align-items: center; gap: 8px; width: 100%; min-height: 36px; padding: 0 11px; border: 0; background: transparent; color: var(--gb-muted); text-align: left; }
.gb-run-head:hover { background: color-mix(in srgb, var(--gb-panel-2) 40%, transparent); }
.gb-run-orb { display: grid; place-items: center; width: 18px; height: 18px; border-radius: 50%; border: 1px solid var(--gb-line); color: var(--gb-faint); }
.gb-run-orb.is-running { color: var(--gb-signal); border-color: color-mix(in srgb, var(--gb-signal) 36%, var(--gb-line)); }
.gb-run-title { flex: 1; font-size: 12.5px; color: var(--gb-muted); }
.gb-run-duration { color: var(--gb-faint); font-family: "Cascadia Code", Consolas, monospace; font-size: 12px; }
.gb-run-chevron { display: grid; place-items: center; color: var(--gb-faint); }
.gb-run-list { border-top: 1px solid var(--gb-line); }
.gb-act + .gb-act { border-top: 1px solid color-mix(in srgb, var(--gb-line) 65%, transparent); }
.gb-act-row { display: flex; align-items: center; gap: 8px; width: 100%; min-height: 34px; padding: 0 11px; border: 0; background: transparent; color: var(--gb-muted); text-align: left; }
.gb-act-row:hover { background: color-mix(in srgb, var(--gb-panel-2) 38%, transparent); }
.gb-act-icon { display: grid; place-items: center; width: 16px; height: 16px; flex: none; color: var(--gb-faint); }
.gb-act-icon.is-done { color: var(--gb-success); }
.gb-act-icon.is-error { color: var(--gb-error); }
.gb-act-icon.is-running { color: var(--gb-signal); }
.gb-act-icon.is-stopped { color: var(--gb-warn); }
.gb-act-main { display: flex; align-items: baseline; gap: 7px; flex: 1; min-width: 0; }
.gb-act-label { flex: none; font-size: 12.5px; color: var(--gb-text); }
.gb-act-target { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: "Cascadia Code", Consolas, monospace; font-size: 12px; color: var(--gb-faint); }
.gb-act-duration { font-family: "Cascadia Code", Consolas, monospace; font-size: 11.5px; color: var(--gb-faint); }
.gb-act-detail { padding: 2px 11px 11px 35px; animation: gb-fade .2s ease both; }
.gb-act-section { margin-top: 7px; }
.gb-act-kicker { margin-bottom: 4px; font-size: 11.5px; letter-spacing: .025em; color: var(--gb-faint); }
.gb-act-section pre { margin: 0; padding: 8px 10px; border: 1px solid var(--gb-line); border-radius: 7px; background: var(--gb-bg); color: var(--gb-text); font-family: "Cascadia Code", Consolas, monospace; font-size: 12px; line-height: 1.6; white-space: pre-wrap; word-break: break-word; max-height: 190px; overflow-y: auto; }
.gb-act-section.is-error pre { color: var(--gb-error); border-color: color-mix(in srgb, var(--gb-error) 30%, var(--gb-line)); }
.gb-notice { display: flex; align-items: center; gap: 8px; margin: 11px 0 11px 38px; padding: 8px 11px; border: 1px solid var(--gb-line); border-radius: 8px; background: color-mix(in srgb, var(--gb-panel) 40%, transparent); color: var(--gb-muted); font-size: 12.5px; }
.gb-notice.is-error { color: var(--gb-error); border-color: color-mix(in srgb, var(--gb-error) 26%, var(--gb-line)); background: color-mix(in srgb, var(--gb-error) 7%, transparent); }
.gb-notice.is-warn { color: var(--gb-warn); border-color: color-mix(in srgb, var(--gb-warn) 26%, var(--gb-line)); }
.gb-notice-text { flex: 1; min-width: 0; }
.gb-working-strip { display: flex; align-items: center; gap: 8px; margin: 16px 0 16px 38px; padding: 9px 12px; border: 1px dashed color-mix(in srgb, var(--gb-signal) 30%, var(--gb-line)); border-radius: 9px; color: var(--gb-muted); font-size: 12.5px; }
.gb-working-strip.is-waiting { color: var(--gb-warn); border-color: color-mix(in srgb, var(--gb-warn) 45%, var(--gb-line)); background: color-mix(in srgb, var(--gb-warn) 7%, transparent); }
.gb-working-target { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--gb-faint); font-family: "Cascadia Code", Consolas, monospace; font-size: 12px; }
.gb-spinner { display: inline-block; border: 1.4px solid color-mix(in srgb, currentColor 24%, transparent); border-top-color: currentColor; border-radius: 50%; animation: gb-spin .8s linear infinite; }

/* composer */
.gb-composer-wrap { flex: none; padding: 12px var(--gb-gutter) 15px; }
.gb-composer { position: relative; max-width: var(--gb-column); margin: 0 auto; padding: 14px 14px 12px; border: 1px solid var(--gb-line-strong); border-radius: 20px; background: var(--gb-surface); box-shadow: 0 5px 22px var(--gb-shadow); transition: border-color .16s, box-shadow .16s; }
.gb-template-menu { left: 0; bottom: calc(100% + 8px); width: min(300px, 100%); max-height: min(420px, 50cqh); }
.gb-mention-pop { bottom: calc(100% + 8px); left: 0; width: 100%; max-height: min(250px, 38cqh); }
.gb-mention-item { display: flex; align-items: center; gap: 7px; width: 100%; padding: 5px 7px; border: 0; border-radius: 6px; background: transparent; color: var(--gb-text); text-align: left; }
.gb-mention-item:hover { background: color-mix(in srgb, var(--gb-panel-2) 70%, transparent); }
.gb-mention-avatar { display: grid; place-items: center; width: 18px; height: 18px; border: 1px solid var(--gb-line); border-radius: 5px; font-size: 12.5px; }
.gb-mention-name { flex: 1; font-size: 12px; }
.gb-mention-role { color: var(--gb-faint); font-size: 11.5px; }
.gb-composer:focus-within, .gb-composer.is-running { border-color: color-mix(in srgb, var(--gb-accent) 62%, var(--gb-line-strong)); box-shadow: 0 0 0 3px color-mix(in srgb, var(--gb-accent) 9%, transparent), 0 5px 22px var(--gb-shadow); }
.gb-input { display: block; width: 100%; max-height: min(160px, 23cqh); min-height: 42px; padding: 2px 4px; border: 0; resize: none; field-sizing: content; overflow-y: auto; background: transparent; color: var(--gb-text); font-size: 15px; line-height: 1.6; }
.gb-root .gb-input:focus-visible { outline: 0; }
.gb-input::placeholder { color: var(--gb-faint); opacity: 1; }
.gb-composer-row, .gb-composer-tools, .gb-composer-actions, .gb-foot-left, .gb-composer-foot { display: flex; align-items: center; gap: 6px; }
.gb-composer-row { justify-content: space-between; margin-top: 6px; }
.gb-composer-tools { min-width: 0; }
.gb-composer-actions { flex: none; }
.gb-access-pill, .gb-admin-pill { display: inline-flex; align-items: center; gap: 6px; padding: 3px 5px; font-size: 12px; color: var(--gb-muted); }
.gb-admin-pill { color: var(--gb-warn); background: color-mix(in srgb, var(--gb-warn) 10%, transparent); border-radius: 6px; }
.gb-admin-ack { display: flex; align-items: flex-start; gap: 7px; margin-top: 7px; color: var(--gb-warn); font-size: 12px; line-height: 1.55; }
.gb-admin-ack input { margin-top: 2px; accent-color: var(--gb-warn); }
.gb-attach-btn.is-listening { color: var(--gb-signal); border-color: color-mix(in srgb, var(--gb-signal) 60%, var(--gb-line)); box-shadow: 0 0 0 3px color-mix(in srgb, var(--gb-signal) 14%, transparent); animation: gb-pulse 1.4s ease-in-out infinite; }
.gb-composer.is-dragging { border-color: var(--gb-signal); box-shadow: 0 0 0 1px color-mix(in srgb, var(--gb-signal) 30%, transparent), 0 16px 50px rgba(0,0,0,.26); }
.gb-drop-overlay { position: absolute; inset: 4px; z-index: 5; display: flex; align-items: center; justify-content: center; gap: 8px; border: 1px dashed var(--gb-signal); border-radius: 12px; background: color-mix(in srgb, var(--gb-signal) 10%, var(--gb-overlay)); color: var(--gb-signal); font-size: 13px; pointer-events: none; }
.gb-attach-list { display: flex; flex-wrap: wrap; gap: 5px; max-height: min(110px, 16cqh); overflow-y: auto; padding: 2px 2px 7px; }
.gb-attach-chip { display: inline-flex; align-items: center; gap: 5px; max-width: 240px; height: 31px; padding: 0 5px 0 7px; border: 1px solid var(--gb-line); border-radius: 6px; background: color-mix(in srgb, var(--gb-panel-2) 60%, transparent); color: var(--gb-muted); font-size: 12px; }
.gb-attach-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gb-attach-thumb { width: 20px; height: 20px; object-fit: cover; border-radius: 4px; flex: none; }
.gb-attach-remove { display: grid; place-items: center; flex: none; width: 22px; height: 22px; border: 0; border-radius: 4px; background: transparent; color: var(--gb-faint); font-size: 13px; line-height: 1; }
.gb-attach-remove:hover { color: var(--gb-error); background: color-mix(in srgb, var(--gb-error) 10%, transparent); }
.gb-attach-btn:hover:not(:disabled), .gb-foot-btn:hover, .gb-foot-btn[aria-expanded=true] { color: var(--gb-accent); background: var(--gb-active); }
.gb-attach-btn:disabled { opacity: .5; }
.gb-attach-busy { width: 13px; height: 13px; border: 1.5px solid color-mix(in srgb, currentColor 25%, transparent); border-top-color: currentColor; border-radius: 50%; animation: gb-spin .8s linear infinite; }
.gb-send-btn { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 50%; color: var(--gb-contrast); background: var(--gb-accent); transition: background .16s, color .16s; }
.gb-send-btn:disabled { background: color-mix(in srgb, var(--gb-accent) 28%, var(--gb-panel-2)); color: var(--gb-muted); }
.gb-user-bubble { animation: gb-rise .22s cubic-bezier(.2,.8,.2,1) both; }
@keyframes gb-rise { from { opacity: 0; transform: translateY(7px) scale(.985) } to { opacity: 1; transform: none } }
.gb-stop-btn { display: flex; align-items: center; gap: 6px; min-height: 35px; padding: 0 10px; border-radius: 9px; background: color-mix(in srgb, var(--gb-error) 10%, transparent); color: var(--gb-error); font-size: 13px; }
.gb-stop-btn:hover { background: color-mix(in srgb, var(--gb-error) 17%, transparent); }
.gb-composer-foot { flex-wrap: wrap; justify-content: space-between; max-width: var(--gb-column); margin: 10px auto 0; color: var(--gb-faint); }
.gb-foot-left { flex-wrap: wrap; gap: 8px; }
.gb-foot-btn { display: inline-flex; align-items: center; justify-content: center; gap: 7px; min-height: 35px; padding: 5px 10px; border-radius: 10px; color: var(--gb-muted); font-size: 13px; white-space: nowrap; }
.gb-foot-icon { width: 32px; height: 32px; }
.gb-desktop-toggle { background: color-mix(in srgb, var(--gb-accent) 8%, transparent); color: var(--gb-accent); min-width: 0; }
.gb-desktop-toggle > span:first-of-type { overflow: hidden; text-overflow: ellipsis; }
.gb-desktop-live { flex: none; font-variant-numeric: tabular-nums; }
.gb-desktop-live [aria-hidden] { display: none; }
.gb-difficulty { display: inline-flex; align-items: center; flex: none; gap: 2px; padding: 3px; border-radius: 10px; background: var(--gb-panel); }
.gb-difficulty-label { padding: 0 6px; font-size: 12px; color: var(--gb-faint); }
.gb-difficulty-btn { min-height: 27px; padding: 0 11px; border-radius: 8px; color: var(--gb-muted); font-size: 12px; }
.gb-difficulty-btn:hover { color: var(--gb-text); }
.gb-difficulty-btn.is-active { color: var(--gb-accent); background: var(--gb-active); font-weight: 600; }
.gb-difficulty-pill { padding: 1px 6px; background: var(--gb-panel-2); color: var(--gb-muted); font-size: 11px; border-radius: 5px; }
.gb-difficulty-pill.is-simple { color: var(--gb-signal); }
.gb-difficulty-pill.is-hard { color: var(--gb-warn); }
.gb-composer-note { font-size: 12px; color: var(--gb-faint); }

/* quality / checkpoint / skills */
.gb-quality-list { display: flex; flex-direction: column; gap: 3px; margin-top: 9px; }
.gb-quality-row { display: flex; align-items: center; gap: 6px; min-width: 0; padding: 4px 5px; border-radius: 5px; background: color-mix(in srgb, var(--gb-bg) 45%, transparent); }
.gb-quality-dot { width: 5px; height: 5px; border-radius: 50%; flex: none; background: var(--gb-faint); }
.gb-quality-dot.is-success { background: var(--gb-signal); }
.gb-quality-dot.is-failed { background: var(--gb-error); }
.gb-quality-dot.is-aborted { background: var(--gb-warn); }
.gb-quality-text { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--gb-muted); font-size: 11.5px; }
.gb-quality-verdict { flex: none; padding: 1px 4px; border-radius: 3px; font-size: 11.5px; color: var(--gb-faint); background: var(--gb-panel-2); }
.gb-quality-verdict.is-passed { color: var(--gb-signal); background: color-mix(in srgb, var(--gb-signal) 12%, transparent); }
.gb-quality-verdict.is-failed { color: var(--gb-error); background: color-mix(in srgb, var(--gb-error) 12%, transparent); }
.gb-quality-verdict.is-needs_review { color: var(--gb-warn); background: color-mix(in srgb, var(--gb-warn) 10%, transparent); }
.gb-quality-meta { flex: none; color: var(--gb-faint); font-size: 11.5px; font-family: "Cascadia Code", Consolas, monospace; }
.gb-safety-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 7px 8px; margin-top: 5px; border: 1px solid color-mix(in srgb, var(--gb-warn) 20%, var(--gb-line)); border-radius: 7px; background: color-mix(in srgb, var(--gb-warn) 5%, transparent); }
.gb-safety-main { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.gb-safety-main b { font-size: 12px; color: var(--gb-text); font-weight: 550; }
.gb-safety-main small { font-size: 11.5px; color: var(--gb-faint); }
.gb-checkpoint { flex: none; width: calc(100% - 28px); max-width: var(--gb-column); max-height: 34cqh; overflow-y: auto; margin: 0 auto 8px; padding: 10px 12px; border: 1px solid color-mix(in srgb, var(--gb-warn) 28%, var(--gb-line)); border-radius: 10px; background: color-mix(in srgb, var(--gb-warn) 6%, var(--gb-bg)); }
.gb-checkpoint-head { display: flex; align-items: center; gap: 7px; color: var(--gb-warn); font-size: 12.5px; }
.gb-checkpoint-head span { margin-left: auto; font-size: 11.5px; }
.gb-checkpoint-prompt { margin: 7px 0 3px; color: var(--gb-text); font-size: 12.5px; line-height: 1.55; }
.gb-checkpoint-error { margin: 0 0 5px; color: var(--gb-error); font-size: 12px; }
.gb-checkpoint-actions { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 6px; }
.gb-checkpoint-hint { color: var(--gb-faint); font-size: 11.5px; }
.gb-skill-list { display: flex; flex-direction: column; gap: 6px; margin-top: 10px; }
.gb-skill-row { padding: 8px 9px; border: 1px solid var(--gb-line); border-radius: 8px; background: color-mix(in srgb, var(--gb-bg) 45%, transparent); }
.gb-skill-main { display: flex; flex-direction: column; gap: 2px; }
.gb-skill-main b { color: var(--gb-text); font-size: 12.5px; font-weight: 550; }
.gb-skill-main small { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--gb-faint); font-size: 11.5px; }
.gb-skill-meta { display: flex; align-items: center; gap: 7px; margin-top: 4px; color: var(--gb-faint); font-size: 11.5px; }
.gb-skill-badge { padding: 1px 4px; border: 1px solid var(--gb-line); border-radius: 3px; color: var(--gb-signal); font-size: 11.5px; }
.gb-skill-actions { display: flex; align-items: center; gap: 5px; margin-top: 6px; }

/* pending question / approval */
.gb-pending-wrap { flex: none; width: 100%; max-width: calc(var(--gb-column) + var(--gb-gutter) * 2); margin: 0 auto; padding: 0 var(--gb-gutter); }
.gb-pending { max-height: 43cqh; overflow-y: auto; overflow-wrap: anywhere; margin: 6px 0 8px; padding: 12px 14px; border: 1px solid color-mix(in srgb, var(--gb-signal) 26%, var(--gb-line)); border-radius: 12px; background: var(--gb-surface); box-shadow: 0 6px 16px var(--gb-shadow); animation: gb-fade .25s ease both; }
.gb-pending.is-approval { border-color: color-mix(in srgb, var(--gb-warn) 30%, var(--gb-line)); }
.gb-pending-head { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
.gb-pending-kicker { font-family: "Cascadia Code", Consolas, monospace; font-size: 11.5px; letter-spacing: .025em; color: var(--gb-signal); white-space: nowrap; }
.gb-pending.is-approval .gb-pending-kicker { color: var(--gb-warn); }
.gb-pending-title { flex: 1; font-size: 14px; font-weight: 600; color: var(--gb-text); }
.gb-pending-count { font-family: "Cascadia Code", Consolas, monospace; font-size: 11.5px; color: var(--gb-faint); }
.gb-pending-body { max-height: 38cqh; overflow-y: auto; scrollbar-width: thin; }
.gb-pending-reason { display: flex; align-items: center; gap: 4px; font-family: "Cascadia Code", Consolas, monospace; font-size: 12px; color: var(--gb-muted); }
.gb-pending-reason b { color: var(--gb-text); font-weight: 600; }
.gb-pending-body p { margin: 7px 0 0; font-size: 13.5px; line-height: 1.6; color: var(--gb-muted); white-space: pre-wrap; }
.gb-pending-hint { margin-top: 8px; font-size: 11.5px; color: var(--gb-faint); }
.gb-question + .gb-question { margin-top: 13px; padding-top: 12px; border-top: 1px solid var(--gb-line); }
.gb-question-header { margin-bottom: 4px; font-family: "Cascadia Code", Consolas, monospace; font-size: 11.5px; letter-spacing: .025em; color: var(--gb-faint); }
.gb-question-text { font-size: 12px; line-height: 1.55; color: var(--gb-text); }
.gb-question-detail { margin: 7px 0 0; padding: 8px 9px; border: 1px solid var(--gb-line); border-radius: 7px; max-height: 150px; overflow-y: auto; background: var(--gb-bg); color: var(--gb-muted); font-family: "Cascadia Code", Consolas, monospace; font-size: 12px; line-height: 1.55; white-space: pre-wrap; }
.gb-question-multi { margin-top: 5px; font-size: 11.5px; color: var(--gb-faint); }
.gb-question-options { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 5px; margin-top: 8px; }
.gb-question-option { display: flex; align-items: center; gap: 7px; min-height: 34px; padding: 6px 9px; border: 1px solid var(--gb-line); border-radius: 8px; background: transparent; color: var(--gb-muted); font-size: 12.5px; text-align: left; }
.gb-question-option:hover { color: var(--gb-text); border-color: var(--gb-line-strong); background: var(--gb-panel-2); }
.gb-question-option.is-active { color: var(--gb-text); border-color: color-mix(in srgb, var(--gb-signal) 46%, var(--gb-line)); background: color-mix(in srgb, var(--gb-signal) 7%, transparent); }
.gb-option-mark { display: grid; place-items: center; width: 13px; height: 13px; flex: none; border: 1px solid var(--gb-line-strong); border-radius: 3px; font-size: 12px; color: var(--gb-signal); }
.gb-question-option.is-active .gb-option-mark { border-color: var(--gb-signal); }
.gb-question-custom { display: flex; align-items: center; gap: 8px; margin-top: 7px; }
.gb-question-custom span { flex: none; font-size: 11.5px; color: var(--gb-faint); }
.gb-question-custom input { flex: 1; min-width: 0; height: 27px; padding: 0 9px; border: 1px solid var(--gb-line); border-radius: 6px; outline: 0; background: var(--gb-bg); color: var(--gb-text); font-size: 12.5px; }
.gb-question-custom input:focus { border-color: var(--gb-line-strong); }
.gb-pending-actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 7px; margin-top: 10px; }
.gb-pending-btn { display: inline-flex; align-items: center; gap: 5px; min-height: 35px; padding: 0 11px; border: 1px solid var(--gb-line); border-radius: 7px; background: transparent; color: var(--gb-muted); font-size: 12px; }
.gb-pending-btn:hover:not(:disabled) { color: var(--gb-text); border-color: var(--gb-line-strong); background: var(--gb-panel-2); }
.gb-pending-btn.is-primary { border-color: transparent; background: var(--gb-accent); color: var(--gb-contrast); }
.gb-pending-btn.is-primary:hover:not(:disabled) { filter: brightness(1.08); }
.gb-pending-btn:disabled { opacity: .45; }

/* right deck */
.gb-deck { position: relative; display: flex; z-index: 30; isolation: isolate; flex-direction: column; flex: none; width: 376px; min-height: 0; border-left: 1px solid var(--gb-line); background: var(--gb-panel); animation: gb-slide .18s ease both; }
.gb-deck-head, .gb-deck-title, .gb-deck-head-right, .gb-live-pill { display: flex; align-items: center; gap: 10px; }
.gb-deck-head { justify-content: space-between; height: 64px; flex: none; padding: 0 14px 0 20px; }
.gb-deck-title > svg { color: var(--gb-accent); transform: rotate(180deg); }
.gb-deck-name { font-size: 16px; font-weight: 620; }
.gb-live-pill { gap: 6px; font-size: 12px; color: var(--gb-muted); }
.gb-tabs { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 3px; flex: none; padding: 0 12px 12px; border-bottom: 1px solid var(--gb-line); }
.gb-tab { display: flex; justify-content: center; align-items: center; gap: 5px; min-width: 0; min-height: 34px; padding: 4px 2px; border-radius: 9px; color: var(--gb-muted); font-size: 12.5px; line-height: 1.35; overflow-wrap: anywhere; }
.gb-tab:hover { background: var(--gb-panel-2); color: var(--gb-text); }
.gb-tab.is-active { color: var(--gb-accent); background: var(--gb-active); font-weight: 600; }
.gb-deck-scroll { flex: 1; min-height: 0; overflow-y: auto; padding: 16px 18px 22px; overscroll-behavior: contain; }
.gb-screen-card { margin-bottom: 8px; }
.gb-screen { display: grid; place-items: center; aspect-ratio: 16 / 10; overflow: hidden; border: 1px solid var(--gb-line); border-radius: 12px; background: var(--gb-bg); }
.gb-screen img, .gb-screen video { display: block; width: 100%; height: 100%; min-height: 0; min-width: 0; object-fit: contain; }
.gb-screen-bottom { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin: 10px 0 4px; }
.gb-live-tag, .gb-screen-actions { display: flex; align-items: center; gap: 6px; }
.gb-screen-actions { flex: none; }
.gb-screen-btn { display: flex; align-items: center; gap: 6px; min-height: 32px; padding: 0 9px; border: 1px solid var(--gb-line-strong); border-radius: 8px; color: var(--gb-text); font-size: 12px; }
.gb-screen-btn:hover:not(:disabled) { color: var(--gb-accent); background: var(--gb-active); }
.gb-screen-empty { display: flex; flex-direction: column; align-items: center; gap: 7px; padding: 10px; text-align: center; color: var(--gb-muted); }
.gb-screen-empty-title { font-size: 14px; color: var(--gb-text); font-weight: 600; }
.gb-screen-empty-sub { max-width: 244px; font-size: 12px; line-height: 1.6; }
.gb-screen-note { overflow-wrap: anywhere; font-size: 12px; color: var(--gb-faint); }
.gb-small-btn { display: inline-flex; align-items: center; gap: 5px; min-height: 30px; padding: 0 8px; border: 1px solid var(--gb-line); border-radius: 8px; background: color-mix(in srgb, var(--gb-panel) 60%, transparent); color: var(--gb-muted); font-size: 12px; }
.gb-small-btn:hover:not(:disabled) { color: var(--gb-text); border-color: var(--gb-line-strong); }
.gb-small-btn:disabled { opacity: .35; }
.gb-deck-section { margin-top: 16px; padding-top: 14px; border-top: 1px solid var(--gb-line); }
.gb-deck-section:first-child { border-top: 0; }
.gb-deck-section-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; font-size: 12px; letter-spacing: .025em; color: var(--gb-faint); }
.gb-stat { margin-bottom: 10px; }
.gb-stat-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 5px; font-size: 12px; color: var(--gb-muted); }
.gb-bar { height: 3px; border-radius: 2px; background: color-mix(in srgb, var(--gb-panel-2) 80%, transparent); overflow: hidden; }
.gb-bar-fill { height: 100%; border-radius: 2px; background: linear-gradient(90deg, color-mix(in srgb, var(--gb-signal) 65%, var(--gb-muted)), var(--gb-signal)); transition: width .5s ease; }
.gb-stat-detail { margin-top: 4px; font-family: "Cascadia Code", Consolas, monospace; font-size: 11.5px; color: var(--gb-faint); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gb-app-list { display: flex; flex-direction: column; gap: 1px; }
.gb-app-row { display: flex; align-items: center; gap: 7px; min-height: 34px; padding: 4px 2px; border-bottom: 1px solid color-mix(in srgb, var(--gb-line) 50%, transparent); }
.gb-app-row:last-child { border-bottom: 0; }
.gb-app-dot { width: 4px; height: 4px; flex: none; border-radius: 50%; background: color-mix(in srgb, var(--gb-signal) 58%, transparent); }
.gb-app-text { display: flex; flex-direction: column; gap: 1px; min-width: 0; flex: 1; }
.gb-app-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12.5px; color: var(--gb-muted); }
.gb-app-name { font-family: "Cascadia Code", Consolas, monospace; font-size: 11.5px; color: var(--gb-faint); }
.gb-app-cpu { font-family: "Cascadia Code", Consolas, monospace; font-size: 11.5px; color: var(--gb-faint); }
.gb-more-btn { width: 100%; margin-top: 5px; padding: 5px 0; border: 0; border-radius: 5px; background: transparent; color: var(--gb-faint); font-size: 11.5px; }
.gb-more-btn:hover { color: var(--gb-muted); background: var(--gb-panel-2); }
.gb-deck-empty { padding: 8px 0; font-size: 12px; color: var(--gb-faint); }
.gb-deck-empty-hint { display: block; margin-top: 3px; color: var(--gb-faint); font-size: 11.5px; line-height: 1.55; }
.gb-path { display: flex; align-items: center; gap: 6px; width: 100%; padding: 6px 7px; border: 1px solid var(--gb-line); border-radius: 6px; background: transparent; color: var(--gb-muted); font-family: "Cascadia Code", Consolas, monospace; font-size: 11.5px; text-align: left; overflow: hidden; }
.gb-path span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gb-path:hover { color: var(--gb-text); border-color: var(--gb-line-strong); }
.gb-meta-line { display: flex; flex-wrap: wrap; gap: 4px 12px; margin-top: 8px; font-family: "Cascadia Code", Consolas, monospace; font-size: 11.5px; color: var(--gb-faint); }
.gb-deck-copy { margin: 0 0 10px; font-size: 12px; line-height: 1.6; color: var(--gb-muted); }
.gb-team-empty { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 30px 10px; color: var(--gb-faint); font-size: 12.5px; }
.gb-empty-title { color: var(--gb-text); font-size: 13px; font-weight: 600; }
.gb-empty-hint { max-width: 280px; color: var(--gb-faint); font-size: 12px; line-height: 1.6; text-align: center; }
.gb-routine-empty { gap: 7px; padding-bottom: 18px; }
.gb-routine-empty > b { color: var(--gb-text); font-size: 13px; font-weight: 600; }
.gb-routine-empty > span { max-width: 260px; color: var(--gb-faint); font-size: 12px; line-height: 1.6; text-align: center; }
.gb-routine-presets { display: flex; flex-direction: column; gap: 6px; width: min(100%, 300px); margin-top: 5px; }
.gb-routine-preset { display: flex; align-items: center; gap: 8px; width: 100%; padding: 9px 10px; border: 1px solid var(--gb-line); border-radius: 8px; background: color-mix(in srgb, var(--gb-panel-2) 55%, transparent); color: var(--gb-muted); font-size: 12px; text-align: left; }
.gb-routine-preset:hover { border-color: color-mix(in srgb, var(--gb-signal) 45%, var(--gb-line)); color: var(--gb-text); }
.gb-routine-preset > svg:first-child { flex: none; color: var(--gb-signal); }
.gb-routine-preset > span { flex: 1; }
.gb-routine-preset > svg:last-child { opacity: .5; }
.gb-team-list { display: flex; flex-direction: column; gap: 5px; }
.gb-team-row { display: flex; align-items: center; gap: 8px; padding: 8px 9px; border: 1px solid var(--gb-line); border-radius: 7px; background: color-mix(in srgb, var(--gb-bg) 55%, transparent); }
.gb-team-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--gb-faint); flex: none; }
.gb-team-dot.is-running { background: var(--gb-signal); box-shadow: 0 0 8px color-mix(in srgb, var(--gb-signal) 50%, transparent); }
.gb-team-id { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--gb-muted); font-size: 12px; }
.gb-team-status { flex: none; color: var(--gb-faint); font-family: "Cascadia Code", Consolas, monospace; font-size: 11.5px; text-transform: uppercase; letter-spacing: .025em; }
.gb-memory-input { width: 100%; min-height: 220px; padding: 9px 10px; border: 1px solid var(--gb-line); border-radius: 8px; outline: 0; resize: vertical; background: color-mix(in srgb, var(--gb-bg) 60%, transparent); color: var(--gb-text); font-family: "Cascadia Code", Consolas, monospace; font-size: 12px; line-height: 1.62; }
.gb-memory-input:focus { border-color: var(--gb-line-strong); }
.gb-memory-actions { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 8px; }
.gb-memory-actions .gb-mono { max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* bots */
.gb-bot-switch { display: flex; align-items: center; gap: 3px; margin-bottom: 16px; }
.gb-bot-current { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0; padding: 6px; text-align: left; border-radius: 10px; }
.gb-bot-avatar { display: grid; place-items: center; flex: none; width: 35px; height: 35px; font-size: 19px; border-radius: 11px; background: var(--gb-panel-2); }
.gb-bot-id { display: grid; min-width: 0; }
.gb-bot-id strong, .gb-bot-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
.gb-bot-current > svg { color: var(--gb-muted); margin-left: auto; }
.gb-bot-current[aria-expanded=true] > svg { transform: rotate(180deg); }
.gb-bot-strip { display: grid; gap: 2px; flex: none; max-height: 158px; overflow-y: auto; margin: -8px 0 12px; padding: 4px; background: var(--gb-bg); border-radius: 12px; }
.gb-bot-chip { display: flex; align-items: center; gap: 10px; min-width: 0; min-height: 36px; padding: 0 10px; text-align: left; border-radius: 8px; color: var(--gb-muted); font-size: 13px; }
.gb-bot-chip > svg { margin-left: auto; }
.gb-bot-chip[aria-pressed=true] { color: var(--gb-accent); background: var(--gb-active); }
.gb-bot-add, .gb-bot-edit { display: grid; place-items: center; flex: none; width: 32px; height: 34px; border-radius: 8px; color: var(--gb-muted); }
.gb-bot-current:hover, .gb-bot-chip:hover, .gb-bot-add:hover, .gb-bot-edit:hover { color: var(--gb-text); background: var(--gb-panel-2); }

/* routines */
.gb-routine-form { display: flex; flex-direction: column; gap: 9px; margin: 2px 0 14px; padding: 10px; border: 1px solid color-mix(in srgb, var(--gb-signal) 22%, var(--gb-line)); border-radius: 9px; background: color-mix(in srgb, var(--gb-signal) 4%, transparent); }
.gb-routine-form .gb-field { margin: 0; }
.gb-routine-form-actions { display: flex; align-items: center; justify-content: flex-end; gap: 6px; }
.gb-routine-form-actions .gb-primary-btn { margin-top: 0; height: 30px; }
.gb-routine-list { display: flex; flex-direction: column; gap: 7px; }
.gb-routine-card { display: flex; flex-direction: column; gap: 8px; padding: 10px; border: 1px solid var(--gb-line); border-radius: 9px; background: color-mix(in srgb, var(--gb-bg) 48%, transparent); }
.gb-routine-card.is-paused { opacity: .68; }
.gb-routine-head { display: flex; align-items: baseline; flex-wrap: wrap; gap: 6px; }
.gb-routine-head b { font-size: 12.5px; color: var(--gb-text); }
.gb-routine-schedule { margin-left: auto; padding: 2px 5px; border: 1px solid var(--gb-line); border-radius: 4px; font-family: "Cascadia Code", Consolas, monospace; font-size: 11.5px; color: var(--gb-muted); }
.gb-routine-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--gb-faint); flex: none; }
.gb-routine-dot.is-on { background: var(--gb-signal); box-shadow: 0 0 8px color-mix(in srgb, var(--gb-signal) 50%, transparent); }
.gb-routine-meta { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; font-size: 12px; line-height: 1.55; color: var(--gb-muted); }
.gb-routine-foot { display: flex; align-items: center; gap: 5px; font-family: "Cascadia Code", Consolas, monospace; font-size: 11.5px; color: var(--gb-faint); }
.gb-routine-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 3px; padding-top: 2px; border-top: 1px solid color-mix(in srgb, var(--gb-line) 55%, transparent); }
.gb-routine-actions .gb-ghost-btn { height: 24px; font-size: 11.5px; }
.gb-routine-actions .gb-danger-btn { margin-left: auto; }
.gb-weekdays { display: flex; flex-wrap: wrap; gap: 4px; }
.gb-weekday { width: 24px; height: 24px; border: 1px solid var(--gb-line); border-radius: 5px; background: transparent; color: var(--gb-faint); font-size: 12px; }
.gb-weekday.is-active { border-color: color-mix(in srgb, var(--gb-signal) 55%, var(--gb-line)); color: var(--gb-text); background: color-mix(in srgb, var(--gb-signal) 10%, transparent); }

/* modal + form fields */
.gb-modal { display: flex; flex-direction: column; width: min(620px, 100%); max-height: min(100%, 780px); overflow: hidden; border: 1px solid var(--gb-line); border-radius: 18px; background: var(--gb-overlay); box-shadow: 0 22px 72px var(--gb-shadow); }
.gb-modal-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; flex: none; padding: 16px 16px 12px; border-bottom: 1px solid var(--gb-line); }
.gb-modal-head h2 { margin: 2px 0 0; font-size: 18px; font-weight: 620; letter-spacing: -.02em; }
.gb-modal-body { display: flex; flex-direction: column; gap: 16px; overflow-y: auto; padding: 14px 16px; scrollbar-width: thin; }
.gb-modal-body > * { flex-shrink: 0; }
.gb-modal-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; flex: none; padding: 12px 16px; border-top: 1px solid var(--gb-line); }
.gb-modal-foot-right { display: flex; align-items: center; gap: 6px; margin-left: auto; }
.gb-modal-foot .gb-primary-btn, .gb-modal-foot .gb-ghost-btn, .gb-modal-foot .gb-danger-btn { margin-top: 0; }
.gb-modal-error { display: flex; align-items: flex-start; gap: 6px; padding: 7px 8px; border: 1px solid color-mix(in srgb, var(--gb-error) 30%, var(--gb-line)); border-radius: 6px; color: var(--gb-error); font-size: 12px; line-height: 1.5; }
.gb-field { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.gb-field > span { font-size: 13px; letter-spacing: .025em; color: var(--gb-muted); }
.gb-field small { font-size: 12px; line-height: 1.5; color: var(--gb-faint); }
.gb-field input, .gb-field select, .gb-field textarea { width: 100%; min-height: 37px; padding: 8px 10px; border: 1px solid var(--gb-line); border-radius: 6px; outline: 0; background: color-mix(in srgb, var(--gb-bg) 72%, transparent); color: var(--gb-text); font: inherit; font-size: 12.5px; line-height: 1.5; }
.gb-field textarea { min-height: 74px; resize: vertical; }
.gb-field input:focus, .gb-field select:focus, .gb-field textarea:focus { border-color: var(--gb-line-strong); }
.gb-field-emoji { flex: 0 0 70px; }
.gb-field-emoji input { font-size: 18px; text-align: center; padding: 2px; }
.gb-field-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.gb-danger-btn { display: inline-flex; align-items: center; gap: 5px; height: 30px; padding: 0 9px; border: 1px solid color-mix(in srgb, var(--gb-error) 32%, var(--gb-line)); border-radius: 6px; background: color-mix(in srgb, var(--gb-error) 8%, transparent); color: var(--gb-error); font-size: 12px; }
.gb-danger-btn:hover:not(:disabled) { background: color-mix(in srgb, var(--gb-error) 14%, transparent); border-color: var(--gb-error); }
.gb-danger-btn:disabled { opacity: .35; }

/* stats + activity */
.gb-stat-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.gb-stat-grid > div { display: flex; flex-direction: column; gap: 3px; padding: 9px 10px; border: 1px solid var(--gb-line); border-radius: 8px; background: color-mix(in srgb, var(--gb-panel-2) 35%, transparent); }
.gb-stat-grid b { font-family: "Cascadia Code", Consolas, monospace; font-size: 14px; font-weight: 500; }
.gb-stat-grid span { font-size: 11.5px; letter-spacing: .025em; color: var(--gb-faint); text-transform: uppercase; }
.gb-current-tool { display: flex; align-items: center; gap: 9px; margin-top: 12px; padding: 9px 10px; border: 1px solid color-mix(in srgb, var(--gb-signal) 24%, var(--gb-line)); border-radius: 8px; background: color-mix(in srgb, var(--gb-signal) 5%, transparent); color: var(--gb-muted); }
.gb-current-tool > div { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.gb-current-tool span { font-size: 11.5px; letter-spacing: .025em; color: var(--gb-faint); }
.gb-current-tool b { font-size: 12.5px; color: var(--gb-text); }
.gb-current-tool small { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: "Cascadia Code", Consolas, monospace; font-size: 11.5px; color: var(--gb-faint); }
.gb-log-list { display: flex; flex-direction: column; }
.gb-log-row { display: flex; align-items: center; gap: 7px; min-height: 32px; border-bottom: 1px solid color-mix(in srgb, var(--gb-line) 50%, transparent); }
.gb-log-status { width: 5px; height: 5px; flex: none; border-radius: 50%; background: var(--gb-faint); }
.gb-log-status.is-running { background: var(--gb-signal); box-shadow: 0 0 8px var(--gb-signal); }
.gb-log-status.is-done { background: var(--gb-success); }
.gb-log-status.is-error { background: var(--gb-error); }
.gb-log-status.is-stopped { background: var(--gb-warn); }
.gb-log-text { display: flex; flex-direction: column; gap: 1px; min-width: 0; flex: 1; }
.gb-log-text b { font-size: 12px; font-weight: 500; color: var(--gb-muted); }
.gb-log-text small { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: "Cascadia Code", Consolas, monospace; font-size: 11.5px; color: var(--gb-faint); }
.gb-log-time { font-family: "Cascadia Code", Consolas, monospace; font-size: 11.5px; color: var(--gb-faint); }
.gb-deck-error { display: flex; align-items: flex-start; gap: 7px; margin-top: 14px; padding: 9px; border: 1px solid color-mix(in srgb, var(--gb-error) 25%, var(--gb-line)); border-radius: 7px; color: var(--gb-error); font-size: 12px; line-height: 1.55; }

/* misc */
.gb-toast { position: absolute; left: 50%; top: 12px; z-index: 10; pointer-events: none; display: flex; align-items: center; gap: 8px; width: max-content; max-width: min(520px, 94%); translate: -50% 0; padding: 9px 13px; border: 1px solid var(--gb-line-strong); border-radius: 9px; background: color-mix(in srgb, var(--gb-overlay) 94%, transparent); color: var(--gb-text); font-size: 12px; box-shadow: 0 18px 50px rgba(0,0,0,.4); animation: gb-fade .2s ease both; }
.gb-toast-text { min-width: 0; overflow-wrap: anywhere; }
.gb-toast-close { display: grid; place-items: center; width: 20px; height: 20px; flex: none; padding: 0; border: 0; border-radius: 5px; background: transparent; color: var(--gb-faint); pointer-events: auto; }
.gb-toast-close:hover { background: color-mix(in srgb, var(--gb-line) 55%, transparent); color: var(--gb-text); }
.gb-toast:focus-visible, .gb-toast button:focus-visible { outline: 2px solid var(--gb-signal); outline-offset: 2px; }
.gb-rail-backdrop { display: none; }
.gb-deck-backdrop { display: none; }
.gb-loading { align-items: center; justify-content: center; }
.gb-loading-card { display: flex; flex-direction: column; align-items: center; gap: 10px; max-width: min(100%, 560px); min-width: 0; padding: 30px; text-align: center; }
.gb-loading-card h1 { margin: 4px 0 0; font-size: 32px; letter-spacing: -.04em; }
.gb-loading-card p { max-width: 420px; margin: 0; color: var(--gb-muted); font-size: 12px; line-height: 1.7; }
.gb-error-code { max-width: 100%; padding: 7px 9px; border: 1px solid var(--gb-line); border-radius: 5px; background: var(--gb-panel); color: var(--gb-error); font-family: "Cascadia Code", Consolas, monospace; font-size: 12px; overflow-wrap: anywhere; }
.gb-primary-btn { display: inline-flex; align-items: center; gap: 7px; min-height: 36px; margin-top: 10px; padding: 0 14px; border-radius: 10px; background: var(--gb-accent); color: var(--gb-contrast); font-size: 13px; font-weight: 600; }
.gb-primary-btn:hover { filter: brightness(1.07); }

/* The frame is DSH's center slot. The work area can be narrower still
   when either the task rail or the tools panel is docked. */
@container gb-frame (width > 1100px) {
  .gb-root.is-collapsed .gb-rail { display: none; }
}
@container gb-frame (max-width: 1500px) {
  .gb-root.is-deck-open .gb-rail { display: none; }
  .gb-deck { width: 362px; }
}
@container gb-frame (max-width: 1280px) {
  .gb-deck { width: 348px; }
  .gb-main { --gb-gutter: 24px; }
}
@container gb-frame (max-width: 1100px) {
  .gb-rail { position: fixed; z-index: 80; top: 0; left: 0; bottom: 0; width: min(282px, 88%); visibility: hidden; transform: translateX(-102%); box-shadow: 20px 0 48px var(--gb-shadow); }
  .gb-rail.is-open { visibility: visible; transform: none; }
  .gb-rail-backdrop { display: block; position: fixed; inset: 0; z-index: 75; background: #080b155e; }
  .gb-rail .gb-rail-close { display: grid; }
}
@container gb-frame (max-width: 760px) {
  .gb-deck { position: fixed; top: 0; right: 0; bottom: 0; width: min(390px, 94%); z-index: 120; box-shadow: -20px 0 60px var(--gb-shadow); }
  .gb-deck-backdrop { display: block; position: fixed; inset: 0; z-index: 119; background: #080b1573; }
}
@container gb-work (max-width: 740px) {
  .gb-composer-note, .gb-difficulty-label { display: none; }
  .gb-topbar { gap: 10px; padding: 10px 14px; min-height: 66px; }
  .gb-topbar-meta { gap: 3px; }
  .gb-user-bubble { max-width: 88%; }
}
@container gb-work (max-width: 560px) {
  .gb-chat-inner, .gb-composer-wrap, .gb-pending-wrap { --gb-gutter: 14px; }
  .gb-topbar { gap: 7px; min-height: 62px; padding: 8px 10px; }
  .gb-topbar-name { font-size: 15px; }
  .gb-topbar-status { font-size: 11px; gap: 5px; }
  .gb-topbar-meta { gap: 0; }
  .gb-topbar .gb-theme-trigger { width: 36px; padding: 0; }
  .gb-theme-trigger :is(.gb-theme-label, svg), .gb-template-toggle span, .gb-stop-btn span, .gb-topbar-status .gb-difficulty-pill { display: none; }
  .gb-theme-pop, .gb-more-pop { right: 10px; }
  .gb-desktop-live span:first-child { display: none; }
  .gb-desktop-live [aria-hidden] { display: inline; }
  .gb-desktop-toggle > span:first-of-type { white-space: normal; line-height: 1.25; }
  .gb-hero-sub { font-size: 13px; }
  .gb-topbar-members { max-height: 54px; overflow: auto; }
  .gb-welcome .gb-landscape { width: 100%; aspect-ratio: 2.5; overflow: clip; mask-image: linear-gradient(90deg, transparent, black 11% 89%, transparent); }
  .gb-landscape .gb-scenery { width: 133.33%; margin-left: -16.665%; }
  .gb-landscape .gb-mascot { width: 20%; }
  .gb-chips { gap: 8px; margin-top: 21px; }
  .gb-chip { gap: 7px; padding: 10px; border-radius: 12px; font-size: 13px; }
  .gb-chip-icon { width: 28px; height: 29px; border-radius: 8px; }
  .gb-chip > svg { display: none; }
  .gb-assistant { gap: 8px; }
  .gb-assistant-avatar > svg { width: 26px; height: 26px; }
  .gb-run, .gb-notice, .gb-working-strip, .gb-thought { margin-left: 32px; }
  .gb-question-options { grid-template-columns: 1fr; }
  .gb-composer-wrap { padding: 9px 12px 10px; }
  .gb-composer { padding: 11px 9px 8px; border-radius: 16px; }
  .gb-input { min-height: 38px; font-size: 16px; }
  .gb-composer-row, .gb-composer-actions, .gb-composer-tools { gap: 3px; }
  .gb-foot-btn { padding: 5px 8px; gap: 5px; }
  .gb-composer-foot { margin-top: 7px; }
  .gb-foot-left { justify-content: space-between; gap: 4px; width: 100%; }
  .gb-difficulty-btn { min-height: 30px; padding: 0 9px; }
}
@container gb-work (max-width: 360px) {
  .gb-chip { padding-inline: 7px; font-size: 12px; gap: 5px; }
  .gb-chip-icon { width: 25px; height: 26px; }
  .gb-topbar-status :is(.gb-sep,.gb-mono) { display: none; }
  .gb-composer-tools .gb-attach-btn, .gb-composer-actions .gb-attach-btn { width: 30px; }
  .gb-difficulty-btn { padding: 0 7px; }
  .gb-attach-btn, .gb-foot-btn { padding-inline: 5px; }
  .gb-working-strip { margin-left: 0; flex-wrap: wrap; }
  .gb-desktop-toggle { gap: 4px; font-size: 12px; }
}
@media (hover: none) {
  .gb-thread :is(.gb-thread-pin,.gb-thread-delete) { display: grid; }
  .gb-assistant .gb-message-tools { opacity: 1; }
}

/* markdown */
.gb-md-table-wrap { overflow-x: auto; margin: 14px 0 18px; border: 1px solid var(--gb-line); border-radius: 12px; }
.gb-md-table { width: 100%; border-collapse: collapse; font-size: 14px; }
.gb-md-table th, .gb-md-table td { padding: 9px 14px; border-bottom: 1px solid var(--gb-line); text-align: left; vertical-align: top; }
.gb-md-table th { background: var(--gb-panel); color: var(--gb-text); font-weight: 600; }
.gb-md-table td { color: var(--gb-muted); }
.gb-md-table tbody tr:last-child td { border-bottom: 0; }

/* team roster + delegations */
.gb-roster-list { display: flex; flex-direction: column; gap: 5px; margin-top: 8px; }
.gb-roster-row { display: flex; align-items: center; gap: 8px; padding: 7px 8px; border: 1px solid var(--gb-line); border-radius: 8px; background: color-mix(in srgb, var(--gb-panel-2) 35%, transparent); }
.gb-roster-emoji { display: grid; place-items: center; width: 24px; height: 24px; flex: none; border: 1px solid var(--gb-line-strong); border-radius: 7px; background: var(--gb-panel-2); font-size: 13px; }
.gb-roster-text { display: flex; flex-direction: column; gap: 1px; flex: 1; min-width: 0; }
.gb-roster-name { display: flex; align-items: center; gap: 5px; color: var(--gb-text); font-size: 12.5px; font-weight: 600; }
.gb-role-chip { padding: 0 5px; border: 1px solid var(--gb-line); border-radius: 999px; color: var(--gb-faint); font-size: 11.5px; font-weight: 400; }
.gb-role-chip.is-lead { border-color: color-mix(in srgb, var(--gb-signal) 40%, var(--gb-line)); color: var(--gb-signal); }
.gb-roster-meta { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--gb-faint); font-size: 11.5px; }
.gb-delegation-list { display: flex; flex-direction: column; gap: 5px; margin-top: 8px; }
.gb-team-filters { display: flex; flex-wrap: wrap; gap: 4px; margin: 8px 0 2px; }
.gb-team-filter { padding: 2px 7px; border: 1px solid var(--gb-line); border-radius: 999px; background: transparent; color: var(--gb-faint); font-size: 11.5px; }
.gb-team-filter:hover { color: var(--gb-text); border-color: var(--gb-line-strong); }
.gb-team-filter.is-active { color: var(--gb-text); border-color: color-mix(in srgb, var(--gb-signal) 45%, var(--gb-line)); background: color-mix(in srgb, var(--gb-signal) 7%, transparent); }
.gb-delegation-stats { color: var(--gb-faint); font-family: "Cascadia Code", Consolas, monospace; font-size: 11.5px; }
.gb-delegation-retry { align-self: flex-start; display: inline-flex; align-items: center; gap: 3px; margin-top: 2px; padding: 1px 6px; border: 1px solid var(--gb-line); border-radius: 999px; background: transparent; color: var(--gb-faint); font-size: 11.5px; }
.gb-delegation-actions { display: flex; align-items: center; gap: 5px; margin-top: 2px; }
.gb-delegation-retry-count { color: var(--gb-faint); font-size: 11.5px; }
.gb-delegation-retry:hover { color: var(--gb-text); border-color: var(--gb-line-strong); }
.gb-delegation-row { display: flex; flex-direction: column; gap: 3px; padding: 7px 8px; border: 1px solid var(--gb-line); border-radius: 8px; }
.gb-delegation-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
.gb-delegation-route { color: var(--gb-muted); font-size: 12px; }
.gb-delegation-status { color: var(--gb-faint); font-size: 11.5px; }
.gb-delegation-status.is-success { color: var(--gb-success); }
.gb-delegation-status.is-running { color: var(--gb-signal); }
.gb-delegation-status.is-failed, .gb-delegation-status.is-aborted { color: var(--gb-error); }
.gb-delegation-summary { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--gb-faint); font-size: 11.5px; }

/* team assignment */
.gb-assignment { margin: 12px 0 12px 38px; border: 1px solid var(--gb-line); border-radius: 10px; background: color-mix(in srgb, var(--gb-panel-2) 55%, transparent); overflow: hidden; }
.gb-assignment-head { display: flex; align-items: center; gap: 9px; padding: 9px 11px; }
.gb-assignment-avatar { display: grid; place-items: center; width: 26px; height: 26px; flex: none; border: 1px solid var(--gb-line-strong); border-radius: 8px; background: var(--gb-panel-2); font-size: 14px; }
.gb-assignment-text { min-width: 0; flex: 1; }
.gb-assignment-title { display: flex; align-items: center; gap: 7px; font-size: 12.5px; color: var(--gb-muted); }
.gb-assignment-title strong { font-size: 13px; color: var(--gb-text); font-weight: 600; }
.gb-assignment-status { padding: 1px 6px; border: 1px solid var(--gb-line); border-radius: 999px; color: var(--gb-faint); font-size: 11.5px; letter-spacing: .025em; }
.gb-assignment.is-running { border-color: color-mix(in srgb, var(--gb-signal) 25%, var(--gb-line)); }
.gb-assignment.is-running .gb-assignment-status { color: var(--gb-signal); border-color: color-mix(in srgb, var(--gb-signal) 40%, var(--gb-line)); }
.gb-assignment.is-success .gb-assignment-status { color: var(--gb-success); border-color: color-mix(in srgb, var(--gb-success) 35%, var(--gb-line)); }
.gb-assignment.is-failed .gb-assignment-status, .gb-assignment.is-aborted .gb-assignment-status { color: var(--gb-error); border-color: color-mix(in srgb, var(--gb-error) 35%, var(--gb-line)); }
.gb-assignment-task { margin-top: 3px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; color: var(--gb-faint); }
.gb-assignment-meta { margin-top: 2px; color: var(--gb-faint); font-family: "Cascadia Code", Consolas, monospace; font-size: 11.5px; }
.gb-assignment-actions { display: flex; justify-content: flex-end; margin-top: 6px; }
.gb-assignment-retry-count { margin-left: 4px; color: var(--gb-faint); font-size: 11.5px; }
.gb-assignment-summary { padding: 7px 11px 10px; border-top: 1px solid color-mix(in srgb, var(--gb-line) 60%, transparent); }
.gb-assignment-summary span { font-size: 11.5px; letter-spacing: .025em; color: var(--gb-faint); }
.gb-assignment-summary p { margin: 4px 0 0; font-size: 12.5px; line-height: 1.6; color: var(--gb-muted); white-space: pre-wrap; word-break: break-word; }

/* memory history */
.gb-memory-dirty { margin-top: 6px; padding: 3px 7px; border: 1px solid color-mix(in srgb, var(--gb-warn) 35%, var(--gb-line)); border-radius: 5px; color: var(--gb-warn); font-size: 11.5px; }
.gb-memory-history { display: flex; flex-direction: column; gap: 4px; margin-top: 8px; }
.gb-memory-commit { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 8px; padding: 7px 8px; border: 1px solid var(--gb-line); border-radius: 7px; background: transparent; color: var(--gb-muted); text-align: left; }
.gb-memory-commit:hover { border-color: var(--gb-line-strong); color: var(--gb-text); }
.gb-memory-commit.is-active { border-color: color-mix(in srgb, var(--gb-signal) 45%, var(--gb-line)); background: color-mix(in srgb, var(--gb-signal) 6%, transparent); color: var(--gb-text); }
.gb-memory-commit-sha { font-family: "Cascadia Code", Consolas, monospace; font-size: 11.5px; color: var(--gb-signal); }
.gb-memory-commit-subject { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; }
.gb-memory-commit-time { font-size: 11.5px; color: var(--gb-faint); }
.gb-memory-diff-wrap { margin-top: 8px; border: 1px solid var(--gb-line); border-radius: 8px; overflow: hidden; }
.gb-memory-diff-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 8px; border-bottom: 1px solid var(--gb-line); color: var(--gb-faint); font-size: 11.5px; }
.gb-memory-diff { margin: 0; padding: 8px; max-height: 260px; overflow: auto; color: var(--gb-muted); font-family: "Cascadia Code", Consolas, monospace; font-size: 11.5px; line-height: 1.55; white-space: pre-wrap; word-break: break-word; }

/* group channels */
.gb-section-action { display: inline-flex; align-items: center; gap: 3px; margin-left: auto; min-height: 28px; padding: 0 6px; border-radius: 6px; color: var(--gb-muted); font-size: 12px; }
.gb-section-action:hover { color: var(--gb-text); background: var(--gb-panel-2); }

.gb-topbar-members { display: flex; align-items: center; flex-wrap: wrap; gap: 4px; margin-top: 3px; }
.gb-topbar-member { display: inline-flex; align-items: center; gap: 4px; height: 20px; padding: 0 7px; border: 1px solid var(--gb-line); border-radius: 999px; background: color-mix(in srgb, var(--gb-panel-2) 60%, transparent); color: var(--gb-muted); font-size: 11.5px; }
.gb-topbar-member i { font-style: normal; font-size: 12.5px; }
.gb-topbar-member.is-running { border-color: color-mix(in srgb, var(--gb-signal) 45%, var(--gb-line)); color: var(--gb-text); box-shadow: 0 0 12px color-mix(in srgb, var(--gb-signal) 12%, transparent); }
.gb-topbar-manage { display: inline-flex; align-items: center; gap: 3px; height: 20px; padding: 0 7px; border: 1px dashed var(--gb-line); border-radius: 999px; background: transparent; color: var(--gb-faint); font-size: 11.5px; }
.gb-topbar-manage:hover { color: var(--gb-text); border-color: var(--gb-line-strong); }
.gb-assistant-avatar.is-member { display: grid; place-items: start; }
.gb-member-avatar { display: grid; place-items: center; width: 26px; height: 26px; border: 1px solid var(--gb-line-strong); border-radius: 8px; background: color-mix(in srgb, var(--gb-panel-2) 82%, transparent); font-size: 14px; }
.gb-run-speaker { display: inline-flex; align-items: center; gap: 4px; margin-right: 4px; padding: 1px 6px; border: 1px solid var(--gb-line); border-radius: 999px; color: var(--gb-muted); font-size: 11.5px; }
.gb-run-speaker i { font-style: normal; font-size: 12px; }
.gb-mention-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; flex: none; width: calc(100% - 28px); max-width: var(--gb-column); max-height: 15cqh; overflow-y: auto; padding: 7px 0 0; margin: 0 auto; }
.gb-mention-label { font-size: 11.5px; letter-spacing: .025em; color: var(--gb-faint); }
.gb-mention { display: inline-flex; align-items: center; gap: 4px; height: 22px; padding: 0 8px; border: 1px solid var(--gb-line); border-radius: 999px; background: color-mix(in srgb, var(--gb-panel-2) 55%, transparent); color: var(--gb-muted); font-size: 12px; }
.gb-mention:hover { color: var(--gb-text); border-color: color-mix(in srgb, var(--gb-signal) 40%, var(--gb-line)); }
.gb-mention i { font-style: normal; }
.gb-mention.is-all { border-style: dashed; }
.gb-mention.is-running { border-color: color-mix(in srgb, var(--gb-signal) 42%, var(--gb-line)); color: var(--gb-text); }
.gb-mention-hint { margin-left: auto; font-size: 11.5px; color: var(--gb-faint); }
.gb-modal-group { width: min(560px, 92cqw); }
.gb-member-picks { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; }
.gb-member-pick { display: flex; align-items: center; gap: 8px; padding: 8px 9px; border: 1px solid var(--gb-line); border-radius: 9px; background: color-mix(in srgb, var(--gb-bg) 55%, transparent); color: var(--gb-muted); text-align: left; }
.gb-member-pick:hover { border-color: var(--gb-line-strong); }
.gb-member-pick.is-on { border-color: color-mix(in srgb, var(--gb-signal) 50%, var(--gb-line)); background: color-mix(in srgb, var(--gb-signal) 7%, transparent); color: var(--gb-text); }
.gb-member-pick-avatar { display: grid; place-items: center; width: 28px; height: 28px; flex: none; border: 1px solid var(--gb-line-strong); border-radius: 8px; background: var(--gb-panel-2); font-size: 15px; }
.gb-member-pick-text { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.gb-member-pick-text strong { font-size: 12.5px; font-weight: 600; }
.gb-member-pick-text small { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11.5px; color: var(--gb-faint); }
.gb-member-pick > svg { margin-left: auto; color: var(--gb-signal); flex: none; }
@container gb-work (max-width: 620px) {
  .gb-mention-row { flex-wrap: nowrap; overflow-x: auto; }
  .gb-mention-row .gb-mention { flex: none; }
  .gb-member-picks { grid-template-columns: 1fr; }
  .gb-mention-hint { display: none; }
}
/* History and cross-bot overview */
.gb-context-list { overflow: auto; padding: 4px 0 16px; }
.gb-context-list article { padding: 12px; border-radius: 10px; font-size: 13px; }
.gb-context-list article[aria-current=true] { background: var(--gb-panel-2); box-shadow: inset 3px 0 0 var(--gb-signal); }
.gb-context-list time { margin-left: 12px; color: var(--gb-muted); font-size: 13px; }
.gb-context-list p { margin: 6px 0 0; white-space: pre-wrap; overflow-wrap: anywhere; line-height: 1.65; }
.gb-root .gb-overview-search input:focus-visible { outline: none; }
.gb-thread-meta .gb-draft-flag { margin-right: 5px; }
.gb-overview-entry { display: grid; flex: none; width: 100%; gap: 10px; padding: 12px; margin-top: 10px; border-radius: 11px; background: color-mix(in srgb, var(--gb-panel-2) 65%, transparent); color: var(--gb-text); text-align: left; }
.gb-overview-entry:hover { background: var(--gb-panel-2); }
.gb-overview-heading, .gb-overview-top, .gb-overview-search, .gb-overview-foot, .gb-quota-caption { display: flex; align-items: center; gap: 8px; }
.gb-overview-heading { font-size: 13.5px; font-weight: 620; }
.gb-overview-heading svg:first-child, .gb-overview-top > svg, .gb-overview-detail b { color: var(--gb-signal); }
.gb-overview-heading svg:last-child, .gb-overview-top button { margin-left: auto; color: var(--gb-muted); }
.gb-quota { display: grid; gap: 6px; flex: 1; --fill: var(--gb-signal); }
.gb-quota.is-high { --fill: var(--gb-warn); }
.gb-quota.is-full { --fill: var(--gb-error); }
.gb-quota-caption { color: var(--gb-muted); font-size: 13px; font-variant-numeric: tabular-nums; }
.gb-overview-entry .gb-quota-caption { font-size: 11.5px; gap: 5px; }
.gb-quota-used { margin-left: auto; }
.gb-quota-caption strong { color: var(--gb-text); }
.gb-quota-line { display: block; height: 4px; border-radius: 2px; background: var(--gb-line); overflow: hidden; }
.gb-quota-line > span { display: block; height: 100%; background: var(--fill); }
.gb-root .gb-draft-flag { color: var(--gb-warn); font-weight: 600; }
.gb-overview { width: min(660px, 100%); max-height: min(720px, 100%); display: flex; flex-direction: column; padding: 0 22px; border-radius: 18px; border: 1px solid var(--gb-line-strong); background: var(--gb-panel); box-shadow: 0 22px 65px rgba(0,0,0,.32); }
.gb-overview-top { padding: 19px 0 15px; gap: 10px; }
.gb-overview-top h2 { margin: 0; color: var(--gb-text); font-size: 18px; font-weight: 640; }
.gb-overview-search { padding: 0 12px; height: 40px; flex: none; border: 1px solid var(--gb-line-strong); background: var(--gb-bg); color: var(--gb-muted); border-radius: 9px; }
.gb-overview-search:focus-within, .gb-overview button:focus-visible, .gb-overview-entry:focus-visible { outline: 2px solid color-mix(in srgb, var(--gb-signal) 65%, transparent); outline-offset: -2px; }
.gb-overview-search input { border: 0; outline: 0; padding: 0; width: 100%; font: inherit; font-size: 13px; background: transparent; color: var(--gb-text); }
.gb-overview-search input::placeholder { color: var(--gb-muted); }
.gb-overview-filters { display: flex; gap: 4px; flex-wrap: wrap; padding: 12px 0; border-bottom: 1px solid var(--gb-line); }
.gb-overview-filters button { background: transparent; padding: 7px 10px; font-size: 12px; color: var(--gb-muted); border: 0; border-radius: 7px; }
.gb-overview-filters button span { padding-left: 6px; font-variant-numeric: tabular-nums; font-size: 13px; }
.gb-overview-filters button:hover, .gb-overview-row:hover { background: var(--gb-panel-2); color: var(--gb-text); }
.gb-overview-filters button[aria-pressed=true] { background: color-mix(in srgb, var(--gb-signal) 13%, var(--gb-panel)); color: var(--gb-signal); font-weight: 600; }
.gb-overview-list { overflow-y: auto; min-height: 68px; padding: 4px 0 8px; scrollbar-width: thin; }
.gb-overview-list .gb-overview-row { display: grid; grid-template-columns: 34px minmax(0,1fr) auto 70px 15px; width: 100%; text-align: left; align-items: center; padding: 12px 9px; gap: 12px; border-radius: 9px; border: none; background: transparent; color: var(--gb-muted); }
.gb-overview-list .gb-overview-row:hover, .gb-overview-list .gb-overview-row[aria-current=true] { background: var(--gb-panel-2); }
.gb-overview-avatar { height: 34px; display: grid; place-items: center; background: color-mix(in srgb, var(--gb-muted) 9%, transparent); border-radius: 10px; font-size: 17px; }
.gb-overview-detail { display: grid; grid-template-columns: minmax(0, 1fr); gap: 4px; font-size: 13px; }
.gb-overview-detail > * { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gb-overview-detail strong { font-size: 13.5px; font-weight: 550; color: var(--gb-text); }
.gb-overview-detail b { margin-right: 7px; }
.gb-overview-status, .gb-overview-row time { font-size: 13px; text-align: right; }
.gb-overview-status { display: inline-flex; gap: 6px; align-items: center; }
.gb-overview-status::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.gb-overview-status.is-review, .gb-overview-status.is-approval, .gb-overview-status.is-question, .gb-overview-status.is-resume { color: var(--gb-warn); }
.gb-overview-status.is-failed, .gb-overview-status.is-aborted, .gb-overview-alert { color: var(--gb-error); }
.gb-overview-status.is-running { color: var(--gb-signal); }
.gb-overview-status.is-success::before { background: var(--gb-success); }
.gb-overview-alert, .gb-overview-empty { display: flex; align-items: center; justify-content: center; gap: 12px; font-size: 13px; padding: 20px 0; }
.gb-overview-foot { padding: 14px 0 18px; gap: 26px; border-top: 1px solid var(--gb-line); color: var(--gb-muted); font-size: 11px; }
@container gb-frame (max-width: 620px) {
  .gb-root .gb-overview-backdrop { padding: 10px; }
  .gb-overview { padding: 0 12px; }
  .gb-overview-filters { gap: 2px; }
  .gb-overview-filters button { padding: 7px 6px; }
  .gb-overview-list .gb-overview-row { grid-template-columns: 30px minmax(0,1fr) auto; padding: 10px 6px; gap: 8px; }
  .gb-overview-row time, .gb-overview-row > svg, .gb-overview-foot > span:last-child { display: none; }
}
@container gb-frame (max-height: 730px) {
  .gb-rail .gb-brand { min-height: 56px; }
  .gb-rail .gb-section-label { margin-top: 10px; }
  .gb-rail .gb-rail-foot { gap: 1px; padding-top: 5px; }
  .gb-rail .gb-bot-switch { margin-bottom: 8px; }
  .gb-rail .gb-rail-foot-btn { min-height: 31px; }
  .gb-rail .gb-host-line { margin: 0; }
  .gb-chat-inner.is-empty { padding-block: 6px; }
  .gb-landscape { max-width: 76cqh; margin-inline: auto; }
  .gb-hero-title { font-size: 26px; margin: 0 0 6px; }
  .gb-chips { margin-top: 18px; gap: 8px; }
  .gb-chip { padding-block: 8px; }
  .gb-welcome-team { margin-top: 7px; }
}
@container gb-frame (max-height: 540px) {
  .gb-topbar { min-height: 50px; padding-block: 4px; }
  .gb-composer-wrap { padding-block: 5px; }
  .gb-composer { padding-block: 7px; }
  .gb-input { min-height: 32px; max-height: 16cqh; }
  .gb-welcome .gb-landscape { width: min(100%, 240px); }
  .gb-hero-sub { display: none; }
  .gb-hero-title { font-size: 22px; }
  .gb-tabs { padding-bottom: 6px; }
  .gb-deck-head { height: 44px; }
}

.gb-desktop { font-size: 14px; color: var(--gb-text); line-height: 1.55; overflow-wrap: anywhere; }
.gb-desktop section { padding: 16px 1px; border-bottom: 1px solid var(--gb-line); }
.gb-desktop section:last-child { border: 0; }
.gb-desktop p { margin: 8px 0 0; font-size: 12.5px; color: var(--gb-muted); }
.gb-desktop .gb-desktop-connection { padding: 15px; border: 1px solid color-mix(in srgb, var(--gb-accent) 22%, var(--gb-line)); border-radius: 15px; background: linear-gradient(125deg, var(--gb-active), var(--gb-surface)); }
.gb-desktop-title, .gb-desktop-chips { display: flex; gap: 7px; align-items: center; flex-wrap: wrap; }
.gb-desktop-title { justify-content: space-between; font-size: 17px; }
.gb-desktop-title span { font-size: 12px; font-weight: 600; }
.gb-desktop .is-ready { color: var(--gb-success); }
.gb-desktop .is-warn { color: var(--gb-warn); }
.gb-desktop .gb-desktop-error { color: var(--gb-error); }
.gb-desktop-model { margin: 2px 0 12px; color: var(--gb-muted); font-size: 12px; }
.gb-desktop-chips span { padding: 3px 8px; background: var(--gb-panel); border-radius: 6px; font-size: 12px; }
.gb-desktop-modes, .gb-desktop-counts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin: 10px 0 0; gap: 6px; }
.gb-desktop-modes { background: var(--gb-bg); border-radius: 11px; padding: 4px; gap: 3px; }
.gb-desktop-modes button, .gb-desktop-assert { min-height: 34px; padding: 5px; color: var(--gb-muted); font-size: 13px; border-radius: 8px; }
.gb-desktop button:hover:not(:disabled) { background: var(--gb-panel-2); color: var(--gb-text); }
.gb-desktop-modes button[aria-pressed=true] { background: var(--gb-active); color: var(--gb-accent); font-weight: 600; }
.gb-desktop button:disabled { opacity: .6; }
.gb-desktop-counts div { display: flex; flex-direction: column-reverse; background: var(--gb-panel-2); border-radius: 10px; padding: 8px 3px; text-align: center; }
.gb-desktop-counts dt { font-size: 12px; color: var(--gb-muted); }
.gb-desktop-counts dd { font: 600 21px/1.45 "Segoe UI", sans-serif; font-variant-numeric: tabular-nums; margin: 0; }
.gb-desktop [role=status] { display: flex; gap: 7px; align-items: center; margin-top: 10px; font-size: 13px; font-weight: 600; }
.gb-desktop-events { margin: 8px 0 0; padding: 0; }
.gb-desktop-events li { display: grid; grid-template-columns: max-content minmax(0, 1fr) max-content; align-items: center; gap: 10px; padding: 7px 0; font-size: 12px; }
.gb-desktop-events li + li { border-top: 1px solid var(--gb-line); }
.gb-desktop-events time { color: var(--gb-faint); font-variant-numeric: tabular-nums; }
.gb-desktop-events span { color: var(--gb-muted); }
.gb-desktop-assert { display: flex; width: 100%; justify-content: center; gap: 6px; align-items: center; padding: 9px 8px; border: 1px solid var(--gb-line-strong); color: var(--gb-accent); font-weight: 600; }
@container gb-frame (max-width: 540px) {
  .gb-update-banner .gb-small-btn, .gb-model-warning .gb-small-btn { flex: none; }
  .gb-field-row { grid-template-columns: minmax(0, 1fr); }
  .gb-search-head { gap: 5px; padding: 9px 8px; }
  .gb-search-scope-btn { padding: 6px; }
  .gb-attachment-lightbox { padding: 12px; }
  .gb-attachment-lightbox-close { right: 12px; bottom: 12px; }
  .gb-attachment-lightbox-download { right: 100px; bottom: 12px; }
  .gb-attachment-lightbox-zoom { left: 12px; bottom: 65px; }
}
@container gb-frame (max-width: 375px) {
  .gb-tabs .gb-tab svg { display: none; }
  .gb-deck-scroll { padding-inline: 12px; }
  .gb-guide-foot .gb-small-btn { padding: 0 9px; }
}

@media (prefers-reduced-motion: reduce) {
  .gb-root *, .gb-root *::before, .gb-root *::after { animation-duration: .001ms !important; animation-iteration-count: 1 !important; transition-duration: .001ms !important; scroll-behavior: auto !important; }
}
`

    return {
      inject: ['slots', 'locale', 'layout'],
      apply(ctx) {
        let offLocale = null
        try {
          offLocale = ctx.locale.register(NS, COPY)
        } catch (error) {
          console.error('[dsh-bot] locale registration failed', error)
        }
        ctx.effect(() => () => {
          try {
            offLocale?.()
          } catch {
            /* ignore */
          }
        })

        ctx.effect(() => {
          const timer = setTimeout(() => {
            try {
              if (localStorage.getItem('dshbot.autoOpened.v3') === '1') return
              localStorage.setItem('dshbot.autoOpened.v3', '1')
              ctx.layout.selectPanel(PANEL_ID)
            } catch {
              /* storage or layout unavailable */
            }
          }, 800)
          const onKey = (event) => {
            if ((event.ctrlKey || event.metaKey) && event.shiftKey && String(event.key).toLowerCase() === 'b') {
              event.preventDefault()
              try {
                ctx.layout.selectPanel(PANEL_ID)
              } catch {
                /* layout unavailable */
              }
            }
          }
          window.addEventListener('keydown', onKey)
          return () => {
            clearTimeout(timer)
            window.removeEventListener('keydown', onKey)
          }
        }, 'dsh-bot: panel shortcuts')

        class BotErrorBoundary extends React.Component {
          constructor(props) {
            super(props)
            this.state = { error: null, copied: false }
            this.retry = this.retry.bind(this)
            this.copy = this.copy.bind(this)
          }

          static getDerivedStateFromError(error) {
            return { error }
          }

          componentDidCatch(error, info) {
            const payload = {
              message: String(error?.message || error || 'unknown'),
              stack: String(error?.stack || '').slice(0, 4000),
              componentStack: String(info?.componentStack || '').slice(0, 4000),
              at: Date.now(),
              version: '6.37.0',
            }
            try {
              localStorage.setItem('dsh-bot-last-error', JSON.stringify(payload))
            } catch {
              /* storage is best effort */
            }
            console.error('[dsh-bot] render crashed', payload)
          }

          retry() {
            this.setState({ error: null, copied: false })
          }

          copy() {
            const error = this.state.error
            const text = JSON.stringify(
              {
                message: String(error?.message || error || ''),
                stack: String(error?.stack || ''),
                at: new Date().toISOString(),
                version: '6.37.0',
              },
              null,
              2,
            )
            try {
              navigator.clipboard?.writeText(text)
              this.setState({ copied: true })
            } catch {
              /* clipboard unavailable */
            }
          }

          render() {
            if (!this.state.error) return this.props.children
            return h(
              'div',
              {
                style: {
                  height: '100%', minHeight: 0, overflow: 'auto', flex: 1,
                  display: 'grid',
                  placeItems: 'center',
                  padding: 24,
                  background: '#14161c',
                  color: '#f4f5fc',
                  fontFamily: '"Segoe UI", "Microsoft YaHei", sans-serif',
                },
              },
              h(
                'div',
                {
                  style: {
                    width: 'min(520px, 100%)',
                    minWidth: 0,
                    boxSizing: 'border-box',
                    padding: 24,
                    border: '1px solid #363b49',
                    borderRadius: 16,
                    background: '#1b1e26',
                    boxShadow: '0 24px 80px #0008',
                  },
                },
                h('div', { style: { color: '#b2bdff', fontSize: 10, letterSpacing: '.12em' } }, 'DSH BOT · SAFE MODE'),
                h('h2', { style: { margin: '8px 0 8px', fontSize: 20 } }, '界面出了点问题，任务没有丢'),
                h(
                  'p',
                  { style: { margin: '0 0 14px', color: '#b4b9c9', fontSize: 12, lineHeight: 1.7 } },
                  '后台任务通常还在运行。先点“重试渲染”；如果还是不行，复制诊断信息发给开发者，不要反复刷新页面。',
                ),
                h(
                  'pre',
                  {
                    style: {
                      maxHeight: 150,
                      overflow: 'auto',
                      padding: 10,
                      borderRadius: 8,
                      background: '#101218',
                      color: '#ff8a8a',
                      fontSize: 10,
                      whiteSpace: 'pre-wrap',
                    },
                  },
                  String(this.state.error?.message || this.state.error || 'unknown error').slice(0, 1200),
                ),
                h(
                  'div',
                  { style: { display: 'flex', gap: 8, marginTop: 14 } },
                  h(
                    'button',
                    {
                      type: 'button',
                      onClick: this.retry,
                      style: { padding: '8px 14px', border: 0, borderRadius: 8, background: '#b2bdff', color: '#14182b', fontWeight: 700, cursor: 'pointer' },
                    },
                    '重试渲染',
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      onClick: this.copy,
                      style: { padding: '8px 14px', border: '1px solid #414652', borderRadius: 8, background: 'transparent', color: '#f4f5fc', cursor: 'pointer' },
                    },
                    this.state.copied ? '已复制' : '复制诊断',
                  ),
                ),
              ),
            )
          }
        }

        const Page = () => h(BotErrorBoundary, null, h(App, { ctx }))
        ctx.slots.inject('main', () =>
          ctx.slots.register({ name: 'main', key: PANEL_ID, locale: NS }, Page),
        )
        ctx.slots.inject('sidebar.panellist', () =>
          ctx.slots.register(
            { name: 'sidebar.panellist', id: PANEL_ID, order: 20, locale: NS, label: () => translate(ctx, 'panel') },
            BotIcon,
          ),
        )
      },
    }
  },
})
