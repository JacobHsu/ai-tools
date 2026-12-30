import { Category } from '../types';

export const defaultCategories: Category[] = [
  {
    id: "ai-chat",
    title: "Chat & Assistant",
    color: "bg-blue-500", // 藍色 = 溝通、對話、智慧
    bookmarks: [
      {
        id: "chatgpt",
        title: "ChatGPT",
        url: "https://chat.openai.com",
        quotaInfo: "免費版每月有使用限制",
      },
      {
        id: "gemini",
        title: "Gemini",
        url: "https://gemini.google.com",
        quotaInfo: "免費版每日 60 次查詢",
      },
      {
        id: "claude",
        title: "Claude",
        url: "https://claude.ai",
        quotaInfo: "免費版每日有對話限制",
      },
      {
        id: "perplexity",
        title: "Perplexity",
        url: "https://perplexity.ai",
        quotaInfo: "免費版每日 5 次 Pro 搜尋",
      },
      {
        id: "copilot",
        title: "Microsoft Copilot",
        url: "https://copilot.microsoft.com",
        quotaInfo: "免費版有功能限制",
      },
      {
        id: "grok",
        title: "Grok",
        url: "https://grok.com",
        quotaInfo: "X Premium 用戶專享",
      },
      {
        id: "deepseek",
        title: "DeepSeek",
        url: "https://chat.deepseek.com",
        quotaInfo: "免費版有使用限制",
      },
      {
        id: "kuse-ai",
        title: "Kuse.ai",
        url: "https://kuse.ai",
        quotaInfo: "每日免費 10 次查詢",
      },
      {
        id: "felo-ai",
        title: "Felo",
        url: "https://felo.ai",
        quotaInfo: "每日贈送 200 點數",
      },
      {
        id: "openrouter",
        title: "OpenRouter",
        url: "https://openrouter.ai",
        quotaInfo: "聚合多種 AI 模型，包含免費模型",
      },
    ],
  },
  {
    id: "ai-browser",
    title: "AI Browser",
    color: "bg-orange-500", // 橙色 = 瀏覽、探索、連接
    bookmarks: [
      {
        id: "comet-browser",
        title: "Comet Browser",
        url: "https://comet.perplexity.ai",
        quotaInfo: "Perplexity 推出的 AI 瀏覽器",
      },
      {
        id: "chatgpt-browser",
        title: "ChatGPT Chrome Extension",
        url: "https://chromewebstore.google.com/detail/chatgpt/hehggadaopoacecdllhhajmbjkdcmajg",
        quotaInfo: "ChatGPT - Chrome Web Store",
      },
      {
        id: "ego-browser",
        title: "ego(lite)",
        url: "https://lite.ego.app/zh-hant",
        quotaInfo: "AI agent 瀏覽器",
      },
      {
        id: "anchor-browser",
        title: "Anchor Browser",
        url: "https://anchorbrowser.io",
        quotaInfo: "$5 free credits/month",
      },
    ],
  },
  {
    id: "ai-gateway",
    title: "AI Gateway",
    color: "bg-sky-600", // 天藍色 = 連接、整合、流量管理
    bookmarks: [
      {
        id: "portkey-ai",
        title: "Portkey",
        url: "https://portkey.ai",
        quotaInfo: "10k recorded logs per month",
      },
      {
        id: "helicone-ai",
        title: "Helicone",
        url: "https://www.helicone.ai",
        quotaInfo: "10,000 free requests",
      },
    ],
  },
  {
    id: "ai-observability",
    title: "Observability",
    color: "bg-fuchsia-600", // 紫紅色 = 追蹤、洞察、可觀測性
    bookmarks: [
      {
        id: "langfuse",
        title: "LangFuse",
        url: "https://langfuse.com",
        quotaInfo: "50k units/month free (Hobby plan)",
      },
      {
        id: "langsmith",
        title: "LangSmith",
        url: "https://www.langchain.com/langsmith",
        quotaInfo: "5k traces/month free (Developer plan)",
      },
      {
        id: "arize-phoenix",
        title: "Arize Phoenix",
        url: "https://arize.com/docs/phoenix",
        quotaInfo: "開源自架免費；雲端版 25k spans/月免費",
      },
    ],
  },
  {
    id: "ai-agents",
    title: "AI Agents",
    color: "bg-emerald-600", // 翠綠色 = 智能代理、自動執行
    bookmarks: [
      {
        id: "hermes",
        title: "Hermes Agent",
        url: "https://hermes-agent.nousresearch.com/",
        quotaInfo: "開源的自主 AI Agent 框架",
      },
      {
        id: "openclaw",
        title: "OpenClaw",
        url: "https://openclaw.ai",
        quotaInfo: "開源個人 AI 助理，支援多種通訊軟體",
      },
      {
        id: "anygen",
        title: "AnyGen",
        url: "https://www.anygen.io",
        quotaInfo: "每日可獲取新積分: 200點",
        appUrl: "https://www.anygen.io/share/3SzLK5N3thOa0PfO3HGtYl?share_id=7593315276813242078",
      },
      {
        id: "manus",
        title: "Manus",
        url: "https://manus.im",
        quotaInfo: "每日可獲取新積分: 300點",
      },
      {
        id: "langchain",
        title: "LangChain",
        url: "https://langchain.com",
        quotaInfo: "開源框架免費使用",
      },

      {
        id: "dify-ai",
        title: "Dify AI",
        url: "https://dify.ai",
        quotaInfo: "開源平台，支援雲端或自架",
      },
      {
        id: "genspark",
        title: "Genspark",
        url: "https://www.genspark.ai/",
        quotaInfo: "100 credits/day",
      },
      {
        id: "crew-ai",
        title: "CrewAI",
        url: "https://crewai.com",
        quotaInfo: "免費版有使用限制",
      },
      {
        id: "autogen",
        title: "AutoGen",
        url: "https://microsoft.github.io/autogen",
        quotaInfo: "微軟開源專案",
      },
      {
        id: "lobechat",
        title: "LobeChat",
        url: "https://lobechat.com",
        quotaInfo: "開源平台，支援雲端或自架",
      },


    ],
  },
  {
    id: "no-code",
    title: "No-Code",
    color: "bg-violet-500", // 紫色 = 魔法、簡化、創新
    bookmarks: [
      {
        id: "lovable-dev",
        title: "Lovable",
        url: "https://lovable.dev",
        quotaInfo: "5 free daily credits",
        appUrl: "https://crypto-tv-signal.lovable.app",
      },
      {
        id: "replit",
        title: "Replit",
        url: "https://replit.com",
        quotaInfo: "Publish 1 app",
      },
      {
        id: "v0-dev",
        title: "v0.dev",
        url: "https://v0.dev",
        quotaInfo: "$5 of usage credit per month",
        appUrl: "https://v0-crypto-currency-calendar.vercel.app",
      },
      {
        id: "glide",
        title: "Glide",
        url: "https://glideapps.com",
        quotaInfo: "1 editor",
        appUrl: "https://shareholder-gift.glide.page",
      },
      {
        id: "webflow",
        title: "Webflow",
        url: "https://webflow.com",
        quotaInfo: "免費版 2 個專案",
      },
      {
        id: "framer",
        title: "Framer",
        url: "https://framer.com",
        quotaInfo: "免費版 3 個網站",
      },
      {
        id: "wix",
        title: "Wix Studio",
        url: "https://wix.com/studio",
        quotaInfo: "免費版有 Wix 品牌",
      },
      {
        id: "adalo",
        title: "Adalo",
        url: "https://adalo.com",
        quotaInfo: "200 Records Per App",
      },
    ],
  },
  {
    id: "low-code",
    title: "Low-Code",
    color: "bg-indigo-500", // 靛藍色 = 平衡、效率、專業
    bookmarks: [
      {
        id: "retool",
        title: "Retool",
        url: "https://retool.com",
        quotaInfo: "免費版 5 個用戶",
      },
      {
        id: "supabase",
        title: "Supabase",
        url: "https://supabase.com",
        quotaInfo: "免費版 500MB 資料庫",
      },
      {
        id: "firebase",
        title: "Firebase",
        url: "https://firebase.google.com",
        quotaInfo: "免費版 Spark 方案",
      },
      {
        id: "airtable",
        title: "Airtable",
        url: "https://airtable.com",
        quotaInfo: "免費版 1200 筆記錄",
      },
    ],
  },
  {
    id: "ide",
    title: "IDE",
    color: "bg-slate-600", // 石板灰 = 工具、穩定、專業
    bookmarks: [
      {
        id: "vscode",
        title: "Visual Studio Code",
        url: "https://code.visualstudio.com",
        quotaInfo: "完全免費使用",
      },
      {
        id: "antigravity",
        title: "Antigravity",
        url: "https://antigravity.google/",
        quotaInfo: "Generous weekly rate limits",
      },
      {
        id: "codex",
        title: "Codex",
        url: "https://openai.com/zh-Hant/codex/",
        quotaInfo: "Free / Go $8 / Plus $20",
      },
      {
        id: "kiro-dev",
        title: "Kiro.dev",
        url: "https://kiro.dev",
        quotaInfo: "50 credits",
      },
      {
        id: "warp-dev",
        title: "Warp.dev",
        url: "https://warp.dev",
        quotaInfo: "免費版有功能限制",
      },
      {
        id: "cursor",
        title: "Cursor",
        url: "https://cursor.sh",
        quotaInfo: "AI 原生編輯器",
      },
      {
        id: "orca",
        title: "Orca",
        url: "https://orca.dev/",
        quotaInfo: "Agent IDE，平行執行多個 coding agent，免費開源 (MIT)",
      },
      {
        id: "lm-studio",
        title: "LM Studio",
        url: "https://lmstudio.ai/",
        quotaInfo: "本地端管理LLM的桌面應用程式",
      },
    ],
  },
  {
    id: "ide-extensions",
    title: "IDE Extensions",
    color: "bg-zinc-500", // 鋅灰色 = 擴展、插件、增強
    bookmarks: [
      {
        id: "opencode-ai",
        title: "OpenCode",
        url: "https://opencode.ai",
        quotaInfo: "The open source AI coding agent",
      },
      {
        id: "github-copilot",
        title: "GitHub Copilot",
        url: "https://github.com/features/copilot",
        quotaInfo: "免費版每月 2000 次補全",
      },
      {
        id: "continue-dev",
        title: "Continue.dev",
        url: "https://continue.dev",
        quotaInfo: "bring your own API keys",
      },
    ],
  },
  {
    id: "ai-automation",
    title: "Automation",
    color: "bg-amber-500", // 琥珀色 = 自動化、效率、能量
    bookmarks: [
      {
        id: "refly-ai",
        title: "Refly.ai",
        url: "https://refly.ai",
        quotaInfo: "每日可獲取新積分: 100點",
      },
      {
        id: "relay-app",
        title: "Relay.app",
        url: "https://relay.app",
        quotaInfo: "500 free AI credits/mo",
      },
      {
        id: "zapier-ai",
        title: "Zapier",
        url: "https://zapier.com/ai",
        quotaInfo: "100 tasks per month",
      },
      {
        id: "make-ai",
        title: "Make.com",
        url: "https://make.com",
        quotaInfo: "1,000 credits/month",
      },
      {
        id: "n8n",
        title: "n8n",
        url: "https://n8n.io",
        quotaInfo: "開源工作流自動化，支援自架",
      },
      {
        id: "langflow",
        title: "Langflow",
        url: "https://langflow.org",
        quotaInfo: "拖放方式構建 Agent 工作流，開源免費",
      },
      {
        id: "trigger-dev",
        title: "Trigger.dev",
        url: "https://trigger.dev",
        quotaInfo: "$5 free monthly usage",
      },
    ],
  },
  {
    id: "web-data",
    title: "Web Data",
    color: "bg-cyan-600", // 青色 = 數據、網絡、流動
    bookmarks: [
      {
        id: "firecrawl",
        title: "Firecrawl",
        url: "https://firecrawl.dev/agent",
        quotaInfo: "5 free daily runs",
      },
      {
        id: "aptify",
        title: "Aptify",
        url: "https://apify.com/",
        quotaInfo: "$5 to spend in Apify Store",
      },
      {
        id: "browseruse",
        title: "Browser Use",
        url: "https://browser-use.com/",
        quotaInfo: "3 concurrent agents & browsers",
      },
      {
        id: "browseai",
        title: "Browse AI",
        url: "https://www.browse.ai/",
        quotaInfo: "50 Credits per month",
      },
      {
        id: "capalyze",
        title: "Capalyze",
        url: "https://www.capalyze.ai",
        quotaInfo: "AI 驅動的自動化資料收集與分析",
      },
      {
        id: "xcrawl",
        title: "xCrawl",
        url: "https://xcrawl.dev",
        quotaInfo: "1000 credits (one-time)",
      },
    ],
  },
  {
    id: "ai-design",
    title: "Design & Creative",
    color: "bg-rose-500", // 玫瑰色 = 創意、藝術、美感
    bookmarks: [
      {
        id: "midjourney",
        title: "Midjourney",
        url: "https://midjourney.com",
        quotaInfo: "免費試用 25 張圖片",
      },
      {
        id: "stable-diffusion",
        title: "Stable Diffusion",
        url: "https://stablediffusionweb.com",
        quotaInfo: "每日可獲取新積分: 20點",
      },
      {
        id: "canva-ai",
        title: "Canva AI",
        url: "https://canva.com/ai",
        quotaInfo: "免費版每月 50 次 AI 生成",
      },
      {
        id: "figma-ai",
        title: "Figma AI",
        url: "https://figma.com",
        quotaInfo: "免費版有功能限制",
      },
      {
        id: "freepik",
        title: "Freepik",
        url: "https://zh.freepik.com/圖像",
        quotaInfo: "免費版每日下載 10 個素材",
      },
      {
        id: "remini-ai",
        title: "Remini",
        url: "https://remini.ai",
        quotaInfo: "免費版每日有使用限制",
      },
      {
        id: "remove-bg",
        title: "remove.bg",
        url: "https://www.remove.bg/zh",
        quotaInfo: "免費版無限低解析度預覽",
      },
      {
        id: "voai",
        title: "VoAI 絕好聲創",
        url: "https://www.voai.ai",
        quotaInfo: "台灣口音 AI 語音配音、聲音克隆、AI 虛擬人",
      },
    ],
  },
  {
    id: "ai-productivity",
    title: "Productivity",
    color: "bg-teal-500", // 青綠色 = 生產力、成長、平衡
    bookmarks: [
      {
        id: "notion-ai",
        title: "Notion AI",
        url: "https://notion.so/ai",
        quotaInfo: "免費版每月 20 次 AI 回應",
      },
      {
        id: "gamma",
        title: "Gamma",
        url: "https://gamma.app",
        quotaInfo: "免費版每月 400 AI 點數",
      },
      {
        id: "wayin-ai",
        title: "Wayin AI",
        url: "https://wayin.ai",
        quotaInfo: "每天免費工具點數: 30",
      },
      {
        id: "zread",
        title: "Zread",
        url: "https://zread.ai",
        quotaInfo: "AI 輔助閱讀與分析 GitHub 專案",
      },
      {
        id: "canirun-ai",
        title: "Can I Run AI",
        url: "https://canirun.ai",
        quotaInfo: "查詢硬體是否支援本地執行 AI 模型",
      },

    ],
  },
  {
    id: "ai-testing",
    title: "Testing",
    color: "bg-lime-600", // 萊姆綠 = 檢驗、除錯、精準
    bookmarks: [
      {
        id: "replay-io",
        title: "Replay.io",
        url: "https://www.replay.io",
        quotaInfo: "免費版每月 25 credits",
      },
    ],
  },
  {
    id: "skills",
    title: "Skills",
    color: "bg-purple-600", // 紫色 = 技能、擴展、知識庫
    bookmarks: [
      {
        id: "claude-code-skills",
        title: "Claude Code Skills",
        url: "https://github.com/daymade/claude-code-skills",
        quotaInfo: "開源 Claude Code skills marketplace",
      },
    ],
  },
];