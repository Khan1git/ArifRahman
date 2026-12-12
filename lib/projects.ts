export type ProjectStoryReel = {
  title: string
  caption: string
  src: string
}

export type Project = {
  slug: string
  index: string
  title: string
  client: string
  year: string
  category: string
  summary: string
  challenge: string
  approach: string
  result: string
  tools: string[]
  image: string
  gallery?: string[]
  storyReels?: ProjectStoryReel[]
  featured?: boolean
  url?: string
}

export const projects: Project[] = [
  {
    slug: "belti-ai",
    index: "01",
    title: "Belti-Ai: a logistics desk you can talk to",
    client: "Belti-Ai / BiltyDesk",
    year: "2026",
    category: "Desktop · AI",
    image: "/projects/belti-ai/cover.svg",
    gallery: [
      "/projects/belti-ai/cover.svg",
      "/projects/belti-ai/ai-chat-demo.svg",
      "/projects/belti-ai/ai-integration-demo.svg",
    ],
    storyReels: [
      {
        title: "Chat → Approve → Done",
        caption:
          "Ask Claude to create a Lahore arrival (20 bilties · karya 300 · 4pm). AI shows the JSON with Reject / Approve. After Approve: Record saved.",
        src: "/projects/belti-ai/ai-chat-demo.svg",
      },
      {
        title: "How AI is wired",
        caption:
          "AiChatWindow → Claude agent → tools (arrivals, memos, dispatches, bookings) → decide() → local SQLite.",
        src: "/projects/belti-ai/ai-integration-demo.svg",
      },
    ],
    summary:
      "Electron logistics desk with a supervised Claude assistant — chat in plain language, confirm writes, and let the agent create arrivals and desk records.",
    challenge:
      "Freight desks drown in repetitive form entry. Operators want speed without giving an AI unchecked write access to live bilty data.",
    approach:
      "Local-first Electron app with a tool-calling agent, ConfirmCard before writes, and a chat UI operators already understand.",
    result:
      "Clients see ask → JSON approve → record saved. The assistant acts inside the product, not beside it.",
    tools: ["Electron", "React", "TypeScript", "SQLite", "Claude"],
    featured: true,
    url: "https://github.com/Khan1git/Belti-Ai",
  },
  {
    slug: "zama-cafe",
    index: "02",
    title: "ZamaCafe: offline-first restaurant POS",
    client: "ZamaCafe",
    year: "2026",
    category: "Desktop",
    image: "/projects/zama-cafe/cover.svg",
    gallery: ["/projects/zama-cafe/cover.svg", "/projects/zama-cafe/kds.svg"],
    summary:
      "Offline restaurant POS with kitchen display, SQLite, thermal printing, and backup/restore.",
    challenge:
      "Busy cafés cannot freeze when the network drops. Orders, KDS and receipts must stay reliable on a local machine.",
    approach:
      "Electron POS around local SQLite, kitchen stations, printer pipelines and fail-closed backups.",
    result:
      "Take orders offline, push to KDS, print, back up and restore without a fragile SaaS hop.",
    tools: ["Electron", "React", "TypeScript", "SQLite"],
    featured: true,
  },
  {
    slug: "spain-citizenship-2027",
    index: "03",
    title: "Spain citizenship 2027: CCSE study on your phone",
    client: "Spain citizenship 2027",
    year: "2026",
    category: "Mobile",
    image: "/projects/spain-citizenship-2027/home.jpg",
    gallery: [
      "/projects/spain-citizenship-2027/home.jpg",
      "/projects/spain-citizenship-2027/study.jpg",
      "/projects/spain-citizenship-2027/practice.jpg",
      "/projects/spain-citizenship-2027/progress.jpg",
      "/projects/spain-citizenship-2027/settings.png",
    ],
    summary:
      "Offline-first Android app for CCSE citizenship exam prep — lessons, practice, mocks and progress.",
    challenge:
      "Candidates need structured study without accounts, subscriptions or constant connectivity.",
    approach:
      "Expo / React Native with local progress, bilingual UI, timed mocks, glossary and flashcards.",
    result:
      "Production-ready Android study flow with Play Store assets prepared for release.",
    tools: ["Expo", "React Native", "TypeScript", "Supabase"],
    featured: true,
    url: "https://github.com/Khan1git/Spain-citizenship-2027",
  },
  {
    slug: "menumate",
    index: "04",
    title: "MenuMate: a menu-first app for curious eaters",
    client: "MenuMate",
    year: "2026",
    category: "Mobile · Web",
    image: "/projects/menumate/cover.svg",
    gallery: [
      "/projects/menumate/cover.svg",
      "/projects/menumate/app-flow.svg",
    ],
    summary:
      "Mobile-first menu discovery — dishes, places and a calmer path from craving to plan.",
    challenge:
      "Menus are scattered across PDFs and delivery apps. Diners need the full picture before they choose a table.",
    approach:
      "Built the product around the menu itself: discover, explore dishes, save for later.",
    result:
      "2,400+ menus and 18k saved dishes in the first release story.",
    tools: ["Next.js", "React", "TypeScript", "Tailwind"],
    featured: true,
    url: "https://menu-mate-two.vercel.app/",
  },
  {
    slug: "central-park-news",
    index: "05",
    title: "Central Park News",
    client: "Central Park News",
    year: "2026",
    category: "Web",
    image: "/projects/central-park-news/cover.svg",
    gallery: [
      "/projects/central-park-news/cover.svg",
      "/projects/central-park-news/article.svg",
    ],
    summary:
      "Daily newsroom for Central Park — events, wildlife, safety and Friday briefing.",
    challenge:
      "Park news moves constantly. Readers need today’s story without a generic news layout.",
    approach:
      "Lead story, category rails, weather/hours strip, archive and newsletter on one system.",
    result:
      "A scannable local title that publishes daily park reporting.",
    tools: ["Next.js", "React", "TypeScript", "Vercel"],
    featured: false,
    url: "https://www.centralpark.news/",
  },
  {
    slug: "cross-bay-current",
    index: "06",
    title: "Cross Bay Current",
    client: "Cross Bay Current",
    year: "2026",
    category: "Web",
    image: "/projects/cross-bay-current/cover.svg",
    gallery: [
      "/projects/cross-bay-current/cover.svg",
      "/projects/cross-bay-current/article.svg",
    ],
    summary:
      "Real-time local reporting for the Cross Bay corridor — alerts, transit, community.",
    challenge:
      "Local news arrives in bursts. The latest item must surface without burying the archive.",
    approach:
      "Category-led platform with alert slots, lead story and Friday newsletter.",
    result:
      "Fast publishing for Howard Beach, Ozone Park and the corridor.",
    tools: ["Next.js", "React", "TypeScript", "Vercel"],
    featured: false,
    url: "https://www.crossbaycurrent.com/",
  },
  {
    slug: "cross-bay-news",
    index: "07",
    title: "Cross Bay News",
    client: "Cross Bay News",
    year: "2026",
    category: "Web",
    image: "/projects/cross-bay-news/cover.svg",
    gallery: [
      "/projects/cross-bay-news/cover.svg",
      "/projects/cross-bay-news/article.svg",
    ],
    summary:
      "Local paper for Broad Channel, Rockaway and Howard Beach.",
    challenge:
      "Distinct neighborhoods sharing transit, flooding and board concerns.",
    approach:
      "Shared publishing system with neighborhood voice and one newsroom workflow.",
    result:
      "Daily reporting plus a Friday briefing for the bay.",
    tools: ["Next.js", "React", "TypeScript", "Vercel"],
    featured: false,
    url: "https://www.crossbay.news/",
  },
  {
    slug: "bar-exam-news",
    index: "08",
    title: "Bar Exam News",
    client: "Bar Exam News",
    year: "2026",
    category: "Web",
    image: "/projects/bar-exam-news/cover.svg",
    gallery: [
      "/projects/bar-exam-news/cover.svg",
      "/projects/bar-exam-news/article.svg",
    ],
    summary:
      "Specialist newsroom for bar exam policy, results, deadlines and NextGen.",
    challenge:
      "Time-sensitive legal exam news buried inside generic legal coverage.",
    approach:
      "Exam modules, state categories, NextGen section and weekly briefing.",
    result:
      "Candidates can find deadlines and policy changes quickly.",
    tools: ["Next.js", "React", "TypeScript", "Vercel"],
    featured: false,
    url: "https://www.barexam.news/",
  },
  {
    slug: "howard-beach-news",
    index: "09",
    title: "Howard Beach News",
    client: "Howard Beach News",
    year: "2026",
    category: "Web",
    image: "/projects/howard-beach-news/cover.svg",
    gallery: [
      "/projects/howard-beach-news/cover.svg",
      "/projects/howard-beach-news/article.svg",
    ],
    summary:
      "Hyperlocal reporting for Howard Beach, Lindenwood and Hamilton Beach.",
    challenge:
      "Coastal neighborhoods need weather, flood, transit and school news without citywide noise.",
    approach:
      "Neighborhood-first layout with alerts, calendar and Friday newsletter.",
    result:
      "A daily habit site for the shoreline communities.",
    tools: ["Next.js", "React", "TypeScript", "Vercel"],
    featured: false,
    url: "https://www.howardbeach.news/",
  },
]

export const featuredProjects = projects.filter((p) => p.featured)

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
