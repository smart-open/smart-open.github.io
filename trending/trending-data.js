/* ========================================
   Trending Data - update weekly
   数据调研日期：2026-12-14（本周 12-08 ~ 12-14）
   来源：GitHub Trending 周榜/月榜、GitHub Repositories API、skills.sh 排行榜
   ======================================== */
const TRENDING_DATA = {
  updated: "2026-12-14",
  weekly: [
    {
      rank: 1,
      name: "mksglu/context-mode",
      url: "https://github.com/mksglu/context-mode",
      lang: "JavaScript",
      desc: "本地上下文瘦身插件：把工具输出挡在编码 Agent 上下文窗口之外，沙箱 + SQLite FTS5 检索让上下文体积降 99%，适配 Claude Code/Codex/Gemini CLI 等十余种 Agent，本周 +5.8k stars",
      stars: "41.3k"
    },
    {
      rank: 2,
      name: "BitterSecurity/Decepticon",
      url: "https://github.com/BitterSecurity/Decepticon",
      lang: "Python",
      desc: "红队自主攻击 Agent：面向渗透测试的开源自主 Hack Agent，安全测试 Agent 化再添热门项目，本周 +5.7k stars",
      stars: "16.5k"
    },
    {
      rank: 3,
      name: "magnitudedev/magnitude",
      url: "https://github.com/magnitudedev/magnitude",
      lang: "Rust",
      desc: "开源推理引擎：把模型分散到 GPU、内存与 SSD，让日常 Mac/PC 也能跑大模型，兼容 Apple Silicon/NVIDIA/AMD/Intel 与纯 CPU，本周 +7.8k stars",
      stars: "20.7k"
    },
    {
      rank: 4,
      name: "langbot-app/LangBot",
      url: "https://github.com/langbot-app/LangBot",
      lang: "Python",
      desc: "在聊天软件里干活的 AI Agent 平台：覆盖微信/飞书/钉钉/QQ/Telegram/Slack/Discord 等平台，内置工作流、知识库与插件，本周 +5.0k stars",
      stars: "25.1k"
    },
    {
      rank: 5,
      name: "koala73/worldmonitor",
      url: "https://github.com/koala73/worldmonitor",
      lang: "TypeScript",
      desc: "开源实时全球情报看板 + REST API + MCP server：地缘政治、冲突、航运要道、市场与国家风险一屏掌握，本周 +3.3k stars",
      stars: "95.1k"
    },
    {
      rank: 6,
      name: "PurpleDoubleD/locally-uncensored",
      url: "https://github.com/PurpleDoubleD/locally-uncensored",
      lang: "TypeScript",
      desc: "桌面端本地 AI 一体化工作室：聊天、图像与视频生成、编码 Agent 融为一体，免 Docker 免终端免云端，本周 +4.0k stars",
      stars: "9.4k"
    },
    {
      rank: 7,
      name: "RinDig/icm-architect",
      url: "https://github.com/RinDig/icm-architect",
      lang: "Python",
      desc: "Agent skill：把任意流程、想法或问题设计成 ICM 工作区（用文件夹结构充当 Agent 架构），或重构既有目录，本周 +3.1k stars",
      stars: "12.8k"
    },
    {
      rank: 8,
      name: "stablyai/orca",
      url: "https://github.com/stablyai/orca",
      lang: "TypeScript",
      desc: "用自己的订阅指挥一支 Bot 舰队（Claude Code/Grok/Codex 等），桌面、手机与远程运行时三端齐备，本周 +19.9k 登顶涨星王",
      stars: "186.6k"
    },
    {
      rank: 9,
      name: "jesdga95/basalt",
      url: "https://github.com/jesdga95/basalt",
      lang: "C++",
      desc: "为 NVIDIA Blackwell 优化的本地推理引擎，新硬件行情下的轻量推理新选择，本周 +2.9k stars",
      stars: "7.5k"
    },
    {
      rank: 10,
      name: "hindsightai/hindsight",
      url: "https://github.com/hindsightai/hindsight",
      lang: "Python",
      desc: "Hindsight：会自我学习的 Agent 记忆系统，本周 +8.9k stars",
      stars: "73.8k"
    }
  ],
  monthly: [
    {
      rank: 1,
      name: "BaaRai/ARTEX",
      url: "https://github.com/BaaRai/ARTEX",
      lang: "Go",
      desc: "AI 自主渗透测试系统：自托管、模型无关、证据可追溯的漏洞发现平台，Autumn-27/ARTEX 社区续作（本月 +39.1k），登顶月榜"
    },
    {
      rank: 2,
      name: "elementalsouls/Claude-BugHunter",
      url: "https://github.com/elementalsouls/Claude-BugHunter",
      lang: "Python",
      desc: "Claude Code 漏洞挖掘与红队技能包：升级到 87 skills、17 个 slash 命令、681 个披露报告模式，本月 +33.1k 稳居次席"
    },
    {
      rank: 3,
      name: "p-e-w/heretic",
      url: "https://github.com/p-e-w/heretic",
      lang: "Python",
      desc: "免训练修改语言模型行为：去审查、压 AI 腔、减谄媚，本月 +6.8k 持续在榜"
    },
    {
      rank: 4,
      name: "google-labs-code/stitch-skills",
      url: "https://github.com/google-labs-code/stitch-skills",
      lang: "TypeScript",
      desc: "Google Labs 的 Agent Skills 库：配合 Stitch MCP server，兼容 Antigravity/Gemini CLI/Claude Code/Cursor（本月 +9.3k）"
    },
    {
      rank: 5,
      name: "mvanhorn/last30days-skill",
      url: "https://github.com/mvanhorn/last30days-skill",
      lang: "Python",
      desc: "号称第一的 Agentic 社交搜索引擎：跨 Reddit/X/YouTube/TikTok/HN/Polymarket 等 15+ 来源研究任意主题，累计 84.8k（本月 +17.3k）"
    },
    {
      rank: 6,
      name: "HKUDS/CLI-Anything",
      url: "https://github.com/HKUDS/CLI-Anything",
      lang: "Python",
      desc: "HKUDS 出品：让所有软件 Agent 原生的 CLI 化工程，附 CLI-Hub 生态（本月 +15.3k）"
    },
    {
      rank: 7,
      name: "EL4CTEO/blender-skills",
      url: "https://github.com/EL4CTEO/blender-skills",
      lang: "Python",
      desc: "Blender 5.3 专业工作流 Agent Skills：建模、UV、PBR、烘焙、绑定、动画与导出质检，兼容五大编码 Agent（本月 +5.1k）"
    },
    {
      rank: 8,
      name: "pingdotgg/t3code",
      url: "https://github.com/pingdotgg/t3code",
      lang: "TypeScript",
      desc: "从任何电脑或手机控制 Claude Code / Codex 等编码 Agent，累计 102.1k（本月 +41.1k）"
    },
    {
      rank: 9,
      name: "cursor/plugins",
      url: "https://github.com/cursor/plugins",
      lang: "TypeScript",
      desc: "Cursor 插件规范与官方插件集合，编辑器插件体系 Agent 化（本月 +8.9k）"
    },
    {
      rank: 10,
      name: "jingyaogong/minimind",
      url: "https://github.com/jingyaogong/minimind",
      lang: "Python",
      desc: "两小时从 0 训出你的 64M 大模型：极简 LLM 训练教学项目（本月 +12.1k）"
    }
  ],
  skills: [
    {
      rank: 1,
      name: "find-skills",
      installs: "4.8M",
      source: "vercel-labs/skills",
      desc: "按任务发现并安装 Agent Skills，生态发现层的基础设施，安装量断层领先（上周 4.7M）"
    },
    {
      rank: 2,
      name: "agent-browser",
      installs: "2.1M",
      source: "vercel-labs/agent-browser",
      desc: "给 Agent 的浏览器自动化能力，稳居第二，Rust CLI + Skill 双形态常青"
    },
    {
      rank: 3,
      name: "design-mobile-apps",
      installs: "2.0M",
      source: "designed-by-ai/skills",
      desc: "移动应用设计 Skill，稳居第三，垂直设计类需求持续爆发"
    },
    {
      rank: 4,
      name: "hyperframes-cli",
      installs: "2.0M",
      source: "heygen-com/hyperframes",
      desc: "HeyGen 视频生成框架的 CLI 入口 Skill"
    },
    {
      rank: 5,
      name: "hyperframes",
      installs: "1.9M",
      source: "heygen-com/hyperframes",
      desc: "让 Agent 写 HTML 直接产出可播放视频，AI 视频工作流的 Skill 化封装"
    },
    {
      rank: 6,
      name: "media-use",
      installs: "1.8M",
      source: "heygen-com/hyperframes",
      desc: "HeyGen 系媒体资源调用层 Skill，HeyGen 全家桶 Top10 占四席"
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
      installs: "1.7M",
      source: "heygen-com/hyperframes",
      desc: "HeyGen 框架注册表 Skill，矩阵化打法持续巩固视频 Skill 生态"
    },
    {
      rank: 10,
      name: "grill-with-docs",
      installs: "1.5M",
      source: "mattpocock/skills",
      desc: "grill-me 的工程增强版：追问同时构建项目共享语言，内联更新术语表与 ADR 文档"
    }
  ],
  skillRepos: [
    { name: "obra/superpowers", stars: "338.7K+", desc: "Agentic Skills 框架与软件开发方法论，本月 +24.5k 稳居 Skills 集合仓库第一" },
    { name: "anthropics/skills", stars: "208.5K+", desc: "Anthropic 官方 Agent Skills 公共仓库，本月 +13.9k 续创新高" },
    { name: "VoltAgent/awesome-design-md", stars: "141.1K+", desc: "品牌设计系统 DESIGN.md 合集，本月 +13.7k，设计规范数据集化样本" },
    { name: "Leonxlnx/taste-skill", stars: "129.7K+", desc: "给编码 Agent「品味」的技能集：艺术指导 + 参考图 + 浏览器验收" },
    { name: "thedotmack/claude-mem", stars: "123.0K+", desc: "跨会话持久记忆 Agent 插件，记忆赛道累计星数最高的单品" },
    { name: "obsidianmd/obsidian-skills", stars: "59.0K+", desc: "Obsidian 官方 Agent Skills，笔记生态全面 Agent 化的官方入口" }
  ]
};
