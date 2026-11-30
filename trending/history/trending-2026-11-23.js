/* ========================================
   Trending Data - update weekly
   数据调研日期：2026-11-23（本周 11-17 ~ 11-23）
   来源：GitHub Trending 周榜/月榜、GitHub Repositories API、skills.sh 排行榜
   ======================================== */
const TRENDING_DATA = {
  updated: "2026-11-23",
  weekly: [
    {
      rank: 1,
      name: "backnotprop/plannotator",
      url: "https://github.com/backnotprop/plannotator",
      lang: "TypeScript",
      desc: "Agent 监督工作区：塑形、决策、规划、批注、评审代码，一键把反馈发回 Agent，蝉联周榜首人机协作层",
      stars: "14.3k"
    },
    {
      rank: 2,
      name: "google-labs-code/stitch-skills",
      url: "https://github.com/google-labs-code/stitch-skills",
      lang: "TypeScript",
      desc: "Google Labs 官方 Agent Skills 库：配合 Stitch MCP server，遵循 Agent Skills 开放标准，Gemini CLI/Claude Code/Cursor 通吃",
      stars: "11.7k"
    },
    {
      rank: 3,
      name: "GoogleChrome/modern-web-guidance-src",
      url: "https://github.com/GoogleChrome/modern-web-guidance-src",
      lang: "TypeScript",
      desc: "Chrome 团队官方源：让编码 Agent 始终掌握最新 Web 最佳实践，本周 +4.4k stars",
      stars: "10.0k"
    },
    {
      rank: 4,
      name: "alibaba/open-code-review",
      url: "https://github.com/alibaba/open-code-review",
      lang: "Go",
      desc: "阿里混合架构代码评审：确定性流水线 + LLM Agent，行级精确评论与多语言规则集，经阿里规模实战验证，本周 +4.0k",
      stars: "55.2k"
    },
    {
      rank: 5,
      name: "mvanhorn/last30days-skill",
      url: "https://github.com/mvanhorn/last30days-skill",
      lang: "Python",
      desc: "AI Agent 研究 Skill：跨 Reddit/X/YouTube/HN/Polymarket 与全网检索任意主题并合成有据可查的总结，累计 72.3k",
      stars: "72.3k"
    },
    {
      rank: 6,
      name: "ChromeDevTools/chrome-devtools-mcp",
      url: "https://github.com/ChromeDevTools/chrome-devtools-mcp",
      lang: "TypeScript",
      desc: "Chrome DevTools 官方 MCP：把调试器、性能面板交给编码 Agent，浏览器工具链官方化，本周 +2.8k stars",
      stars: "58.8k"
    },
    {
      rank: 7,
      name: "tradermonty/claude-trading-skills",
      url: "https://github.com/tradermonty/claude-trading-skills",
      lang: "Python",
      desc: "面向股票投资者与交易员的 Claude Code 技能包：行情分析、技术图表、经济日历、选股器与策略开发，垂直 Skill 爆发样本",
      stars: "7.7k"
    },
    {
      rank: 8,
      name: "ag-ui-protocol/ag-ui",
      url: "https://github.com/ag-ui-protocol/ag-ui",
      lang: "TypeScript",
      desc: "Agent-User 交互协议：把 Agent 带进前端应用的标准层，UI 层协议化竞争开启，本周 +3.8k stars",
      stars: "21.1k"
    },
    {
      rank: 9,
      name: "meta/astryx",
      url: "https://github.com/meta/astryx",
      lang: "TypeScript",
      desc: "Meta 开源的全可定制、Agent Ready 设计系统，连续两周在榜累计 32.0k stars",
      stars: "32.0k"
    },
    {
      rank: 10,
      name: "pookjw/HermesEnabler",
      url: "https://github.com/pookjw/HermesEnabler",
      lang: "Objective-C",
      desc: "让任意 Apple Watch 用上 Hermès 表盘的越狱式小工具，非 AI 硬件玩机类本周黑马",
      stars: "2.4k"
    }
  ],
  monthly: [
    {
      rank: 1,
      name: "cloudflare/security-audit-skill",
      url: "https://github.com/cloudflare/security-audit-skill",
      lang: "JavaScript",
      desc: "Cloudflare 官方编码 Agent 安全审计 Skill：多阶段扫描 + 独立核验的机器可读结论（本月 +41.8k），蝉联月榜涨星王"
    },
    {
      rank: 2,
      name: "pingdotgg/t3code",
      url: "https://github.com/pingdotgg/t3code",
      lang: "TypeScript",
      desc: "Theo 出品：从任何电脑或手机控制 Claude Code / Codex 等编码 Agent（本月 +40.0k）"
    },
    {
      rank: 3,
      name: "Nutlope/hallmark",
      url: "https://github.com/Nutlope/hallmark",
      lang: "CSS",
      desc: "反 AI 垃圾设计 Skill，适配 Claude Code / Cursor / Codex，升至月榜前三（本月 +28.7k）"
    },
    {
      rank: 4,
      name: "pbakaus/impeccable",
      url: "https://github.com/pbakaus/impeccable",
      lang: "Rust",
      desc: "给编码 Agent 的设计词汇表：polish/bolder 引导、critique/audit 评审，累计 114.7k（本月 +30.7k）"
    },
    {
      rank: 5,
      name: "milind-soni/OpenMausBot",
      url: "https://github.com/milind-soni/OpenMausBot",
      lang: "TypeScript",
      desc: "开源 Grok Bot 替代品：带虚拟机供 Bot 执行任务，开放 Bot 运行时赛道（本月 +21.2k）"
    },
    {
      rank: 6,
      name: "sherlock-project/sherlock",
      url: "https://github.com/sherlock-project/sherlock",
      lang: "Python",
      desc: "按用户名跨社交网络追踪账号，与 Agent 情报收集场景结合持续走强（本月 +21.1k）"
    },
    {
      rank: 7,
      name: "HKUDS/DeepTutor",
      url: "https://github.com/HKUDS/DeepTutor",
      lang: "Python",
      desc: "HKUDS 出品的终身个性化 AI 导师，教育场景 Agent 化样本（本月 +19.6k）"
    },
    {
      rank: 8,
      name: "thedotmack/claude-mem",
      url: "https://github.com/thedotmack/claude-mem",
      lang: "TypeScript",
      desc: "跨会话持久上下文记忆：压缩本次会话、注入未来会话，累计 118.9k（本月 +17.4k）"
    },
    {
      rank: 9,
      name: "anthropics/skills",
      url: "https://github.com/anthropics/skills",
      lang: "Python",
      desc: "Anthropic 官方 Agent Skills 公共仓库，逼近 20 万 star（本月 +16.3k）"
    },
    {
      rank: 10,
      name: "heygen-com/hyperframes",
      url: "https://github.com/heygen-com/hyperframes",
      lang: "TypeScript",
      desc: "写 HTML 直接渲染可播放视频文件，为 AI Agent 工作流优化，累计 88.0k（本月 +19.2k）"
    }
  ],
  skills: [
    {
      rank: 1,
      name: "find-skills",
      installs: "4.4M",
      source: "vercel-labs/skills",
      desc: "按任务发现并安装 Agent Skills，生态发现层的基础设施，安装量断层领先"
    },
    {
      rank: 2,
      name: "hyperframes-cli",
      installs: "1.6M",
      source: "heygen-com/hyperframes",
      desc: "HeyGen 视频生成框架的 CLI 入口 Skill，稳居第二逼近 grill-me"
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
      desc: "给 Agent 的浏览器自动化能力，Rust CLI + Skill 双形态常青"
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
    { name: "obra/superpowers", stars: "323.8K+", desc: "Agentic Skills 框架与软件开发方法论，稳居 Skill 集合仓库第一" },
    { name: "anthropics/skills", stars: "198.7K+", desc: "Anthropic 官方 Agent Skills 公共仓库，逼近 20 万 star，官方生态持续扩容" },
    { name: "Leonxlnx/taste-skill", stars: "119.9K+", desc: "给编码 Agent「品味」的技能集：艺术指导 + 参考图 + 浏览器验收" },
    { name: "addyosmani/agent-skills", stars: "119.7K+", desc: "Chrome 团队 Addy Osmani 的生产级工程 Skill 集，与 taste-skill 仅差 200 star" },
    { name: "thedotmack/claude-mem", stars: "118.9K+", desc: "跨会话持久记忆 Agent 插件，记忆赛道累计星数最高的单品" },
    { name: "ChromeDevTools/chrome-devtools-mcp", stars: "58.8K+", desc: "Chrome DevTools 官方 MCP，浏览器调试工具链 Agent 化的官方入口" }
  ]
};
