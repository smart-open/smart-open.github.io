/* ========================================
   Trending Data - update weekly
   数据调研日期：2026-11-30（本周 11-24 ~ 11-30）
   来源：GitHub Trending 周榜/月榜、GitHub Repositories API、skills.sh 排行榜
   ======================================== */
const TRENDING_DATA = {
  updated: "2026-11-30",
  weekly: [
    {
      rank: 1,
      name: "backnotprop/plannotator",
      url: "https://github.com/backnotprop/plannotator",
      lang: "TypeScript",
      desc: "Agent 监督工作区：塑形、决策、规划、批注、评审代码，一键把反馈发回 Agent，三连周榜首",
      stars: "15.8k"
    },
    {
      rank: 2,
      name: "google-labs-code/stitch-skills",
      url: "https://github.com/google-labs-code/stitch-skills",
      lang: "TypeScript",
      desc: "Google Labs 官方 Agent Skills 库：配合 Stitch MCP server，遵循 Agent Skills 开放标准，本周 +2.4k stars",
      stars: "14.6k"
    },
    {
      rank: 3,
      name: "GoogleChrome/modern-web-guidance-src",
      url: "https://github.com/GoogleChrome/modern-web-guidance-src",
      lang: "TypeScript",
      desc: "Chrome 团队官方源：让编码 Agent 始终掌握最新 Web 最佳实践，连续两周在榜",
      stars: "11.9k"
    },
    {
      rank: 4,
      name: "n8n-io/nod",
      url: "https://github.com/n8n-io/nod",
      lang: "TypeScript",
      desc: "n8n 官方开源个人 Agent：自带一台电脑，追发票、备会议、在真实网站上取消试用，动手前先征求同意，本周 +4.9k 成为涨星王",
      stars: "5.4k"
    },
    {
      rank: 5,
      name: "alibaba/open-code-review",
      url: "https://github.com/alibaba/open-code-review",
      lang: "Go",
      desc: "阿里混合架构代码评审：确定性流水线 + LLM Agent，行级精确评论与多语言规则集，经阿里规模实战验证，累计 57.4k",
      stars: "57.4k"
    },
    {
      rank: 6,
      name: "mvanhorn/last30days-skill",
      url: "https://github.com/mvanhorn/last30days-skill",
      lang: "Python",
      desc: "AI Agent 研究 Skill：跨 Reddit/X/YouTube/HN/Polymarket 与全网检索任意主题并合成有据可查的总结，累计 77.9k",
      stars: "77.9k"
    },
    {
      rank: 7,
      name: "ChromeDevTools/chrome-devtools-mcp",
      url: "https://github.com/ChromeDevTools/chrome-devtools-mcp",
      lang: "TypeScript",
      desc: "Chrome DevTools 官方 MCP：把调试器、性能面板交给编码 Agent，浏览器工具链官方化，累计 59.9k",
      stars: "59.9k"
    },
    {
      rank: 8,
      name: "tradermonty/claude-trading-skills",
      url: "https://github.com/tradermonty/claude-trading-skills",
      lang: "Python",
      desc: "面向股票投资者与交易员的 Claude Code 技能包：行情分析、技术图表、经济日历、选股器与策略开发，垂直 Skill 爆发样本",
      stars: "9.2k"
    },
    {
      rank: 9,
      name: "ag-ui-protocol/ag-ui",
      url: "https://github.com/ag-ui-protocol/ag-ui",
      lang: "TypeScript",
      desc: "Agent-User 交互协议：把 Agent 带进前端应用的标准层，UI 层协议化竞争开启，累计 22.2k",
      stars: "22.2k"
    },
    {
      rank: 10,
      name: "obsidianmd/obsidian-skills",
      url: "https://github.com/obsidianmd/obsidian-skills",
      lang: "Shell",
      desc: "Obsidian 官方 Agent Skills：教会 Agent 使用 Obsidian 与 Markdown/Bases/JSON Canvas 开放格式，笔记生态全面 Agent 化，本周新上榜",
      stars: "55.2k"
    }
  ],
  monthly: [
    {
      rank: 1,
      name: "pingdotgg/t3code",
      url: "https://github.com/pingdotgg/t3code",
      lang: "TypeScript",
      desc: "Theo 出品：从任何电脑或手机控制 Claude Code / Codex 等编码 Agent（本月 +52.6k），登顶月榜涨星王"
    },
    {
      rank: 2,
      name: "cloudflare/security-audit-skill",
      url: "https://github.com/cloudflare/security-audit-skill",
      lang: "JavaScript",
      desc: "Cloudflare 官方编码 Agent 安全审计 Skill：多阶段扫描 + 独立核验的机器可读结论，累计 80.3k（本月 +27.9k）"
    },
    {
      rank: 3,
      name: "milind-soni/OpenMausBot",
      url: "https://github.com/milind-soni/OpenMausBot",
      lang: "TypeScript",
      desc: "开源 Grok Bot 替代品：带虚拟机供 Bot 执行任务，开放 Bot 运行时赛道（本月 +22.1k）"
    },
    {
      rank: 4,
      name: "Nutlope/hallmark",
      url: "https://github.com/Nutlope/hallmark",
      lang: "CSS",
      desc: "反 AI 垃圾设计 Skill，适配 Claude Code / Cursor / Codex，累计 63.3k（本月 +21.5k）"
    },
    {
      rank: 5,
      name: "anthropics/skills",
      url: "https://github.com/anthropics/skills",
      lang: "Python",
      desc: "Anthropic 官方 Agent Skills 公共仓库，本月正式突破 20 万 star（+18.1k），官方生态里程碑"
    },
    {
      rank: 6,
      name: "HKUDS/DeepTutor",
      url: "https://github.com/HKUDS/DeepTutor",
      lang: "Python",
      desc: "HKUDS 出品的终身个性化 AI 导师，教育场景 Agent 化样本，累计 64.5k（本月 +15.3k）"
    },
    {
      rank: 7,
      name: "yetone/magpie",
      url: "https://github.com/yetone/magpie",
      lang: "Go",
      desc: "把 Claude/ChatGPT/Copilot/GLM/Kimi 等订阅额度池化共享，额度耗尽自动切换下一个，订阅聚合层新品类（本月 +18.4k）"
    },
    {
      rank: 8,
      name: "thedotmack/claude-mem",
      url: "https://github.com/thedotmack/claude-mem",
      lang: "TypeScript",
      desc: "跨会话持久上下文记忆：压缩本次会话、注入未来会话，累计 120.8k（本月 +17.0k）"
    },
    {
      rank: 9,
      name: "Ebony-Vinyl/dsh-our-free-model",
      url: "https://github.com/Ebony-Vinyl/dsh-our-free-model",
      lang: "JavaScript",
      desc: "dsh 插件：免登录免 API Key 免费用 DeepSeek V4.1 Flash、Kimi K3 等前沿模型且不限量，免费模型生态爆火（本月 +43.1k）"
    },
    {
      rank: 10,
      name: "heygen-com/hyperframes",
      url: "https://github.com/heygen-com/hyperframes",
      lang: "TypeScript",
      desc: "开源 AI 视频编辑器：写 HTML 渲染 MP4，用 Claude Code/Codex 剪辑或重制任意视频，累计 90.4k（本月 +17.6k）"
    }
  ],
  skills: [
    {
      rank: 1,
      name: "find-skills",
      installs: "4.6M",
      source: "vercel-labs/skills",
      desc: "按任务发现并安装 Agent Skills，生态发现层的基础设施，安装量断层领先（上周 4.4M）"
    },
    {
      rank: 2,
      name: "agent-browser",
      installs: "1.8M",
      source: "vercel-labs/agent-browser",
      desc: "给 Agent 的浏览器自动化能力，反超 hyperframes-cli 升至第二，Rust CLI + Skill 双形态常青"
    },
    {
      rank: 3,
      name: "hyperframes-cli",
      installs: "1.8M",
      source: "heygen-com/hyperframes",
      desc: "HeyGen 视频生成框架的 CLI 入口 Skill，与 agent-browser 仅差 1 万安装"
    },
    {
      rank: 4,
      name: "hyperframes",
      installs: "1.7M",
      source: "heygen-com/hyperframes",
      desc: "让 Agent 写 HTML 直接产出可播放视频，AI 视频工作流的 Skill 化封装"
    },
    {
      rank: 5,
      name: "design-mobile-apps",
      installs: "1.7M",
      source: "designed-by-ai/skills",
      desc: "移动应用设计 Skill，一周 +300K 冲进前五，垂直设计类需求爆发"
    },
    {
      rank: 6,
      name: "media-use",
      installs: "1.6M",
      source: "heygen-com/hyperframes",
      desc: "HeyGen 系媒体资源调用层 Skill，HeyGen 全家桶 Top10 已占四席"
    },
    {
      rank: 7,
      name: "grill-me",
      installs: "1.6M",
      source: "mattpocock/skills",
      desc: "用高强度追问打磨计划与设计，动手前先与 Agent 对齐需求"
    },
    {
      rank: 8,
      name: "reddit-automation",
      installs: "1.6M",
      source: "flowkit-labs/skills",
      desc: "Reddit 内容自动化 Skill，垂直平台运营类 Skill 稳居头部"
    },
    {
      rank: 9,
      name: "hyperframes-registry",
      installs: "1.5M",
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
    { name: "anthropics/skills", stars: "202.6K+", desc: "Anthropic 官方 Agent Skills 公共仓库，本月正式突破 20 万 star，首个达到该量级的官方仓库" },
    { name: "obra/superpowers", stars: "323.8K+", desc: "Agentic Skills 框架与软件开发方法论，稳居 Skill 集合仓库第一" },
    { name: "Leonxlnx/taste-skill", stars: "119.9K+", desc: "给编码 Agent「品味」的技能集：艺术指导 + 参考图 + 浏览器验收" },
    { name: "addyosmani/agent-skills", stars: "119.7K+", desc: "Chrome 团队 Addy Osmani 的生产级工程 Skill 集，与 taste-skill 争夺第二梯队头名" },
    { name: "thedotmack/claude-mem", stars: "120.8K+", desc: "跨会话持久记忆 Agent 插件，记忆赛道累计星数最高的单品" },
    { name: "cloudflare/security-audit-skill", stars: "80.3K+", desc: "Cloudflare 官方安全审计 Skill，月榜稳定增长，大厂单点爆款标杆" }
  ]
};
