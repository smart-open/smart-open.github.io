/* ========================================
   Trending Data - update weekly
   数据调研日期：2026-12-07（本周 12-01 ~ 12-07）
   来源：GitHub Trending 周榜/月榜、GitHub Repositories API、skills.sh 排行榜
   ======================================== */
const TRENDING_DATA = {
  updated: "2026-12-07",
  weekly: [
    {
      rank: 1,
      name: "anthropics/formal-math",
      url: "https://github.com/anthropics/formal-math",
      lang: "Lean",
      desc: "Anthropic 官方形式化数学仓库：Lean 生态的 Agent 验证基建，让 AI 证明可被机器核验，本周新上榜",
      stars: "2.1k"
    },
    {
      rank: 2,
      name: "VoltAgent/awesome-design-md",
      url: "https://github.com/VoltAgent/awesome-design-md",
      lang: "Markdown",
      desc: "知名品牌设计系统的 DESIGN.md 分析合集：放进项目让编码 Agent 生成同款 UI，本周 +4.6k stars",
      stars: "135.5k"
    },
    {
      rank: 3,
      name: "p-e-w/heretic",
      url: "https://github.com/p-e-w/heretic",
      lang: "Python",
      desc: "免训练修改语言模型行为：去审查、压 AI 腔、减谄媚，提示工程之外的新路线，本周 +2.2k stars",
      stars: "45.9k"
    },
    {
      rank: 4,
      name: "mvanhorn/last30days-skill",
      url: "https://github.com/mvanhorn/last30days-skill",
      lang: "Python",
      desc: "号称第一的 Agentic 社交搜索引擎：跨 Reddit/X/YouTube/TikTok/HN/Polymarket 等 15+ 来源研究任意主题，累计 81.3k",
      stars: "81.3k"
    },
    {
      rank: 5,
      name: "zhouxiaoka/autoclip",
      url: "https://github.com/zhouxiaoka/autoclip",
      lang: "Python",
      desc: "开源 OpusClip 替代：本地优先 AI 剪辑 + MCP server，一个链接一键把播客/课程剪成短视频并配字幕封面文案，本周 +4.5k stars",
      stars: "22.5k"
    },
    {
      rank: 6,
      name: "stablyai/orca",
      url: "https://github.com/stablyai/orca",
      lang: "TypeScript",
      desc: "用自己的订阅指挥一支 Bot 舰队（Claude Code/Grok/Codex 等），桌面、手机与远程运行时三端齐备，周增 14.5k 登顶涨星王",
      stars: "159.5k"
    },
    {
      rank: 7,
      name: "thesysdev/openui",
      url: "https://github.com/thesysdev/openui",
      lang: "TypeScript",
      desc: "生成式 UI（Generative UI）开放标准：AI 动态生成界面的协议层规范，本周 +2.1k stars",
      stars: "18.8k"
    },
    {
      rank: 8,
      name: "elementalsouls/Claude-BugHunter",
      url: "https://github.com/elementalsouls/Claude-BugHunter",
      lang: "Python",
      desc: "Claude Code 漏洞挖掘与红队技能包：85 个 Skill、681 个披露报告模式覆盖 24 类核心漏洞，周增 8.2k",
      stars: "35.7k"
    },
    {
      rank: 9,
      name: "kunkundi/crossdesk",
      url: "https://github.com/kunkundi/crossdesk",
      lang: "C++",
      desc: "轻量级跨平台远程桌面软件，支持 Web 客户端直接访问，本周 +2.9k stars",
      stars: "12.0k"
    },
    {
      rank: 10,
      name: "cathrynlavery/diagram-design",
      url: "https://github.com/cathrynlavery/diagram-design",
      lang: "HTML",
      desc: "编辑级图表设计 Skill 升级：54 种图表类型、适配 Claude Code/Codex/Cursor/Qoder 等七大 Agent，自包含 HTML+SVG 输出",
      stars: "79.8k"
    }
  ],
  monthly: [
    {
      rank: 1,
      name: "elementalsouls/Claude-BugHunter",
      url: "https://github.com/elementalsouls/Claude-BugHunter",
      lang: "Python",
      desc: "Claude Code 漏洞挖掘与红队技能包：85 skills + 681 披露报告模式，安全测试 Agent 化样本（本月 +30.6k），登顶月榜涨星王"
    },
    {
      rank: 2,
      name: "pingdotgg/t3code",
      url: "https://github.com/pingdotgg/t3code",
      lang: "TypeScript",
      desc: "从任何电脑或手机控制 Claude Code / Codex 等编码 Agent，累计 90.8k（本月 +43.2k）"
    },
    {
      rank: 3,
      name: "Nutlope/hallmark",
      url: "https://github.com/Nutlope/hallmark",
      lang: "CSS",
      desc: "反 AI 垃圾设计 Skill，适配 Claude Code / Cursor / Codex，累计 67.6k（本月 +19.0k）"
    },
    {
      rank: 4,
      name: "anthropics/skills",
      url: "https://github.com/anthropics/skills",
      lang: "Python",
      desc: "Anthropic 官方 Agent Skills 公共仓库，累计 205.0k（本月 +17.6k），官方生态持续扩容"
    },
    {
      rank: 5,
      name: "sherlock-project/sherlock",
      url: "https://github.com/sherlock-project/sherlock",
      lang: "Python",
      desc: "按用户名跨社交网络追踪账号，与 Agent 情报收集场景结合持续走强（本月 +25.9k）"
    },
    {
      rank: 6,
      name: "obra/superpowers",
      url: "https://github.com/obra/superpowers",
      lang: "Shell",
      desc: "Agentic Skills 框架与软件开发方法论，首个突破 33 万 star 的 Skill 集合仓库（本月 +24.5k）"
    },
    {
      rank: 7,
      name: "milind-soni/OpenMausBot",
      url: "https://github.com/milind-soni/OpenMausBot",
      lang: "TypeScript",
      desc: "开源 Grok Bot 替代品：带虚拟机供 Bot 执行任务，累计 30.9k（本月 +18.5k）"
    },
    {
      rank: 8,
      name: "mvanhorn/last30days-skill",
      url: "https://github.com/mvanhorn/last30days-skill",
      lang: "Python",
      desc: "Agentic 社交搜索引擎：跨 15+ 平台研究任意主题并合成有据可查的总结，累计 81.3k（本月 +14.6k）"
    },
    {
      rank: 9,
      name: "HKUDS/CLI-Anything",
      url: "https://github.com/HKUDS/CLI-Anything",
      lang: "Python",
      desc: "HKUDS 出品：让所有软件 Agent 原生化的 CLI 化工程，附 CLI-Hub 生态（本月 +13.2k）"
    },
    {
      rank: 10,
      name: "ZhuLinsen/daily_stock_analysis",
      url: "https://github.com/ZhuLinsen/daily_stock_analysis",
      lang: "Python",
      desc: "LLM 驱动的多市场股票智能分析系统：多源行情、实时新闻、决策看板与自动推送，零成本定时运行（本月 +8.8k）"
    }
  ],
  skills: [
    {
      rank: 1,
      name: "find-skills",
      installs: "4.7M",
      source: "vercel-labs/skills",
      desc: "按任务发现并安装 Agent Skills，生态发现层的基础设施，安装量断层领先（上周 4.6M）"
    },
    {
      rank: 2,
      name: "agent-browser",
      installs: "1.9M",
      source: "vercel-labs/agent-browser",
      desc: "给 Agent 的浏览器自动化能力，稳居第二，Rust CLI + Skill 双形态常青"
    },
    {
      rank: 3,
      name: "design-mobile-apps",
      installs: "1.8M",
      source: "designed-by-ai/skills",
      desc: "移动应用设计 Skill，升至第三，垂直设计类需求持续爆发"
    },
    {
      rank: 4,
      name: "hyperframes-cli",
      installs: "1.8M",
      source: "heygen-com/hyperframes",
      desc: "HeyGen 视频生成框架的 CLI 入口 Skill"
    },
    {
      rank: 5,
      name: "hyperframes",
      installs: "1.8M",
      source: "heygen-com/hyperframes",
      desc: "让 Agent 写 HTML 直接产出可播放视频，AI 视频工作流的 Skill 化封装"
    },
    {
      rank: 6,
      name: "media-use",
      installs: "1.7M",
      source: "heygen-com/hyperframes",
      desc: "HeyGen 系媒体资源调用层 Skill，HeyGen 全家桶 Top10 已占四席"
    },
    {
      rank: 7,
      name: "reddit-automation",
      installs: "1.7M",
      source: "flowkit-labs/skills",
      desc: "Reddit 内容自动化 Skill，垂直平台运营类 Skill 稳居头部"
    },
    {
      rank: 8,
      name: "grill-me",
      installs: "1.7M",
      source: "mattpocock/skills",
      desc: "用高强度追问打磨计划与设计，动手前先与 Agent 对齐需求"
    },
    {
      rank: 9,
      name: "hyperframes-registry",
      installs: "1.6M",
      source: "heygen-com/hyperframes",
      desc: "HeyGen 框架注册表 Skill，矩阵化打法持续巩固视频 Skill 生态"
    },
    {
      rank: 10,
      name: "grill-with-docs",
      installs: "1.4M",
      source: "mattpocock/skills",
      desc: "grill-me 的工程增强版：追问同时构建项目共享语言，内联更新术语表与 ADR 文档"
    }
  ],
  skillRepos: [
    { name: "obra/superpowers", stars: "333.6K+", desc: "Agentic Skills 框架与软件开发方法论，本月重返 GitHub 月榜，首个破 33 万的 Skill 集合仓库" },
    { name: "anthropics/skills", stars: "205.0K+", desc: "Anthropic 官方 Agent Skills 公共仓库，官方生态持续扩容" },
    { name: "VoltAgent/awesome-design-md", stars: "135.5K+", desc: "品牌设计系统 DESIGN.md 合集，本周重返 GitHub 周榜 +4.6k，设计规范数据集化样本" },
    { name: "thedotmack/claude-mem", stars: "120.8K+", desc: "跨会话持久记忆 Agent 插件，记忆赛道累计星数最高的单品" },
    { name: "Leonxlnx/taste-skill", stars: "119.9K+", desc: "给编码 Agent「品味」的技能集：艺术指导 + 参考图 + 浏览器验收" },
    { name: "obsidianmd/obsidian-skills", stars: "56.6K+", desc: "Obsidian 官方 Agent Skills，笔记生态全面 Agent 化的官方入口" }
  ]
};
