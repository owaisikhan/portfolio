export const siteConfig = {
  name: "Owais Khan",
  shortName: "Owais",
  role: "Full-Stack Product Engineer",
  tagline: "I build software people actually run their business on.",
  location: "Pakistan",
  email: "owasikhan22@gmail.com",
  github: "https://github.com/owaisikhan",
  availability: "Available for new client work",

  intro:
    "I design and ship full-stack products end to end — offline desktop software that runs a petrol pump with no internet, e-commerce storefronts with real admin tooling, AI agents that answer questions against a live database, and trading dashboards fed by public market data.",

  about: [
    "Most of what I build is not a landing page. It is software that has to be correct on a Tuesday afternoon when someone is counting cash, reconciling stock, or deciding whether to buy a position — so I care a lot more about the boring parts than the pretty ones: data integrity, failure modes, what happens when the network is gone.",
    "I work mostly in the Next.js App Router with React and Postgres, and I package things as desktop apps with Electron when a business needs to own its own software rather than rent it. When a project calls for AI, I keep it grounded — read-only database roles, query guards, retrieval over real documents, and a cache so it stays affordable.",
    "I also care about how an interface feels. Motion here is not decoration for its own sake: it is used to direct attention, show hierarchy, and make a product feel considered.",
  ],

  nav: [
    { href: "#work", label: "Work" },
    { href: "#about", label: "About" },
    { href: "#stack", label: "Stack" },
    { href: "#contact", label: "Contact" },
  ],

  services: [
    {
      title: "Full-stack web apps",
      body: "Next.js App Router products with Postgres or Supabase behind them — auth, admin panels, dashboards, payments.",
    },
    {
      title: "Offline desktop software",
      body: "Electron builds with a bundled database, licensing and self-update, for businesses that cannot rely on the internet.",
    },
    {
      title: "Applied AI features",
      body: "Text-to-SQL over your own catalog, RAG over your own documents, streamed responses — with hard security boundaries.",
    },
    {
      title: "Motion-led interfaces",
      body: "GSAP and Framer Motion work that makes a product feel deliberate without getting in the user's way.",
    },
  ],

  stack: [
    {
      group: "Frontend",
      items: [
        "React 19",
        "Next.js 16 (App Router)",
        "Tailwind CSS v4",
        "Redux Toolkit",
        "React Router",
        "TanStack Query",
        "Recharts",
      ],
    },
    {
      group: "Motion",
      items: ["GSAP", "ScrollTrigger", "Framer Motion"],
    },
    {
      group: "Backend & data",
      items: [
        "Node.js",
        "PostgreSQL",
        "Supabase",
        "Redis",
        "LangGraph",
        "Google Gemini",
        "Python / FastAPI",
      ],
    },
    {
      group: "Platform",
      items: [
        "Electron",
        "electron-builder",
        "Vercel",
        "Render",
        "Docker",
        "Vite",
        "ESLint",
      ],
    },
  ],

  marquee: [
    "Next.js",
    "React",
    "Electron",
    "PostgreSQL",
    "Supabase",
    "GSAP",
    "Framer Motion",
    "Tailwind v4",
    "LangGraph",
    "Gemini",
    "Redis",
    "FastAPI",
  ],
};

export const stats = [
  { value: "2026", label: "Work shown from" },
  { value: "7", label: "Products shipped" },
  { value: "3", label: "Businesses served" },
  { value: "2", label: "Desktop apps packaged" },
];
