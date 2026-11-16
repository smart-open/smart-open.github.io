/* ========================================
   Trending Data - update weekly
   数据调研日期：2026-11-16（本周 11-10 ~ 11-16）
   来源：GitHub Trending 周榜/月榜、GitHub Repositories API、skills.sh 排行榜
   ======================================== */
const TRENDING_DATA = {
  updated: "2026-11-16",
  weekly: [
    {
      rank: 1,
      name: "meta/astryx",
      url: "https://github.com/meta/astryx",
      lang: "TypeScript",
      desc: "Meta 开源的全可定制、Agent Ready 设计系统，本周 +13.5k stars 登顶，大厂为 AI 时代重写 UI 基建",
      stars: "28.9k"
    },
    {
      rank: 2,
      name: "anthropics/skills",
      url: "https://github.com/anthropics/skills",
      lang: "Python",
      desc: "Anthropic 官方 Agent Skills 公共仓库，周增 6.1k 稳居前列，官方生态持续扩容",
      stars: "195.4k"
    },
    {
      rank: 3,
      name: "sherlock-project/sherlock",
      url: "https://github.com/sherlock-project/sherlock",
      lang: "Python",
      desc: "按用户名跨社交网络追踪账号的老牌工具翻红，本周 +10.4k stars，与 Agent 情报收集场景结合成新用法",
      stars: "112.5k"
    },
    {
      rank: 4,
      name: "backnotprop/plannotator",
      url: "https://github.com/backnotprop/plannotator",
      lang: "TypeScript",
      desc: "Agent 监督工作区：塑形、决策、规划、批注、评审代码，一键把反馈发回 Agent，人机协作审核层新品类",
      stars: "11.9k"
    },
    {
      rank: 5,
      name: "vercel-labs/agent-browser",
      url: "https://github.com/vercel-labs/agent-browser",
      lang: "Rust",
      desc: "给 AI Agent 的浏览器自动化 CLI，Rust 实现，配套 Skill 蝉联 skills.sh Top5，本周 +4.2k stars",
      stars: "51.6k"
    },
    {
      rank: 6,
      name: "ZhuLinsen/daily_stock_analysis",
      url: "https://github.com/ZhuLinsen/daily_stock_analysis",
      lang: "Python",
      desc: "LLM 驱动的多市场股票智能分析系统：多源行情、实时新闻、决策看板与自动推送，支持零成本定时运行，本周 +4.5k stars",
      stars: "72.5k"
    },
    {
      rank: 7,
      name: "we-promise/sure",
      url: "https://github.com/we-promise/sure",
      lang: "Ruby",
      desc: "「人人共建」的个人理财应用，本周 +4.6k stars，非 AI 工具类项目持续走强",
      stars: "15.7k"
    },
    {
      rank: 8,
      name: "milind-soni/OpenMausBot",
      url: "https://github.com/milind-soni/OpenMausBot",
      lang: "TypeScript",
      desc: "开源 Grok Bot 替代品：带虚拟机供 Bot 执行任务，开放 Bot 运行时赛道升温，本周 +5.5k stars",
      stars: "23.4k"
    },
    {
      rank: 9,
      name: "google/elephant-goldfish-model",
      url: "https://github.com/google/elephant-goldfish-model",
      lang: "Python",
      desc: "Google 开源的 Agent 软件设计与评审插件，官方设计评审方法论工具化，本周 +5.1k stars",
      stars: "19.8k"
    },
    {
      rank: 10,
      name: "google-deepmind/mujoco",
      url: "https://github.com/google-deepmind/mujoco",
      lang: "C++",
      desc: "DeepMind 通用物理仿真器，具身智能与机器人训练基建，本周重回周榜 +1.9k stars",
      stars: "18.1k"
    }
  ],
  monthly: [
    {
      rank: 1,
      name: "cloudflare/security-audit-skill",
      url: "https://github.com/cloudflare/security-audit-skill",
      lang: "JavaScript",
      desc: "Cloudflare 官方编码 Agent 安全审计 Skill：多阶段扫描 + 独立核验的机器可读结论（本月 +43.5k），月榜涨星王"
    },
    {
      rank: 2,
      name: "pingdotgg/t3code",
      url: "https://github.com/pingdotgg/t3code",
      lang: "TypeScript",
      desc: "Theo 出品：从任何电脑或手机控制 Claude Code / Codex 等编码 Agent，远程指挥入口级产品（本月 +33.6k）"
    },
    {
      rank: 3,
      name: "pbakaus/impeccable",
      url: "https://github.com/pbakaus/impeccable",
      lang: "Rust",
      desc: "给编码 Agent 的设计词汇表：用 polish/bolder 引导、用 critique/audit 评审，上线即拦截 AI 垃圾设计（本月 +29.6k）"
    },
    {
      rank: 4,
      name: "Nutlope/hallmark",
      url: "https://github.com/Nutlope/hallmark",
      lang: "CSS",
      desc: "反 AI 垃圾设计 Skill，适配 Claude Code / Cursor / Codex，「AI 味」治理成独立赛道（本月 +25.4k）"
    },
    {
      rank: 5,
      name: "heygen-com/hyperframes",
      url: "https://github.com/heygen-com/hyperframes",
      lang: "TypeScript",
      desc: "写 HTML 直接渲染可播放视频文件，为 AI Agent 工作流优化，累计 84.8k（本月 +20.9k）"
    },
    {
      rank: 6,
      name: "sherlock-project/sherlock",
      url: "https://github.com/sherlock-project/sherlock",
      lang: "Python",
      desc: "按用户名跨社交网络追踪账号，与 Agent 情报收集场景结合翻红（本月 +18.4k）"
    },
    {
      rank: 7,
      name: "HKUDS/DeepTutor",
      url: "https://github.com/HKUDS/DeepTutor",
      lang: "Python",
      desc: "HKUDS 出品的终身个性化 AI 导师，教育场景 Agent 化样本（本月 +18.3k）"
    },
    {
      rank: 8,
      name: "thedotmack/claude-mem",
      url: "https://github.com/thedotmack/claude-mem",
      lang: "TypeScript",
      desc: "跨会话持久上下文记忆：压缩本次会话、注入未来会话，兼容 Claude Code/OpenClaw/Codex/Gemini 等（本月 +17k）"
    },
    {
      rank: 9,
      name: "anthropics/skills",
      url: "https://github.com/anthropics/skills",
      lang: "Python",
      desc: "Anthropic 官方 Agent Skills 公共仓库，累计逼近 200k（本月 +14.3k）"
    },
    {
      rank: 10,
      name: "AgriciDaniel/claude-seo",
      url: "https://github.com/AgriciDaniel/claude-seo",
      lang: "Python",
      desc: "Claude Code 通用 SEO Skill：26 子技能 + 19 子 Agent，覆盖技术 SEO、GEO/AEO、Agent Readiness（本月 +10.7k）"
    }
  ],
  skills: [
    {
      rank: 1,
      name: "find-skills",
      installs: "4.4M",
      source: "vercel-labs/skills",
      desc: "按任务发现并安装 Agent Skills，生态发现层的基础设施，安装量断层领先（上周 4.3M）"
    },
    {
      rank: 2,
      name: "hyperframes-cli",
      installs: "1.6M",
      source: "heygen-com/hyperframes",
      desc: "HeyGen 视频生成框架的 CLI 入口 Skill，反超 grill-me 升至第二"
    },
    {
      rank: 3,
      name: "grill-me",
      installs: "1.6M",
      source: "mattpocock/skills",
      desc: "用高强度追问打磨计划与设计，动手前先与 Agent 对齐需求"
    },
    {
      rank: 4,
      name: "hyperframes",
      installs: "1.5M",
      source: "heygen-com/hyperframes",
      desc: "让 Agent 写 HTML 直接产出可播放视频，AI 视频工作流的 Skill 化封装"
    },
    {
      rank: 5,
      name: "agent-browser",
      installs: "1.5M",
      source: "vercel-labs/agent-browser",
      desc: "给 Agent 的浏览器自动化能力，Rust CLI + Skill 双形态，本周同名仓库重返 GitHub 周榜"
    },
    {
      rank: 6,
      name: "media-use",
      installs: "1.5M",
      source: "heygen-com/hyperframes",
      desc: "HeyGen 系媒体资源调用层 Skill，HeyGen 全家桶 Top10 已占四席"
    },
    {
      rank: 7,
      name: "design-mobile-apps",
      installs: "1.4M",
      source: "designed-by-ai/skills",
      desc: "移动应用设计 Skill，垂直设计类需求稳居头部"
    },
    {
      rank: 8,
      name: "reddit-automation",
      installs: "1.4M",
      source: "flowkit-labs/skills",
      desc: "Reddit 内容自动化 Skill，垂直平台运营类 Skill 稳居头部"
    },
    {
      rank: 9,
      name: "grill-with-docs",
      installs: "1.3M",
      source: "mattpocock/skills",
      desc: "grill-me 的工程增强版：追问同时构建项目共享语言，内联更新术语表与 ADR 文档"
    },
    {
      rank: 10,
      name: "hyperframes-registry",
      installs: "1.3M",
      source: "heygen-com/hyperframes",
      desc: "HeyGen 框架注册表 Skill，矩阵化打法持续巩固视频 Skill 生态"
    }
  ],
  skillRepos: [
    { name: "anthropics/skills", stars: "195.4K+", desc: "Anthropic 官方 Agent Skills 公共仓库，逼近 20 万 star，官方生态持续扩容" },
    { name: "addyosmani/agent-skills", stars: "117.9K+", desc: "Chrome 团队 Addy Osmani 的生产级工程 Skill 集，本周重返 GitHub 周榜" },
    { name: "Leonxlnx/taste-skill", stars: "116.2K+", desc: "给编码 Agent「品味」的技能集：艺术指导 + 参考图 + 浏览器验收，月榜 +19.5k" },
    { name: "cloudflare/security-audit-skill", stars: "73.2K+", desc: "Cloudflare 官方安全审计 Skill，本月 +43.5k 成涨星王，大厂单点爆款标杆" },
    { name: "vercel-labs/agent-browser", stars: "51.6K+", desc: "Agent 浏览器自动化的 Rust CLI 实现，Skill 与仓库双榜常青" },
    { name: "vercel-labs/skills", stars: "36.7K+", desc: "开放的 Agent Skills 安装工具（npx skills），生态分发入口" }
  ]
};
