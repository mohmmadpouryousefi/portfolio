// Single source of truth for portfolio content. Edit here, not in the components.

export const SITE = {
  name: "Mohammad Pouryousefi",
  role: "Full-Stack Developer",
  location: "Vienna, Austria",
  email: "mohamadpuryosefi@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohammad-pouryousefi",
  cv: "/Mohammad_Pouryousefi_CV.pdf",
};

export const EXPERIENCE = [
  {
    role: "Full-Stack Developer (Freelance)",
    place: "Remote",
    period: "Feb 2024 – Present",
    points: [
      "Fintech applications with React, Next.js and TypeScript, owning features from API to UI.",
      "Real-time dashboards (transactions, investments, price alerts) on WebSockets and GraphQL subscriptions.",
      "OAuth2/JWT authentication; Node.js services with PostgreSQL and REST APIs; Docker and GitHub Actions for deployment.",
    ],
  },
  {
    role: "Frontend Developer, Blubird",
    place: "Iran",
    period: "Nov 2022 – Feb 2024",
    points: [
      "E-commerce platform on React, Next.js and TypeScript (catalog, real-time cart, checkout) serving 1M+ monthly users.",
      "Secured the payment flow with JWT, CSRF protection and SSL.",
      "Modular component architecture and a multi-warehouse sync system for live stock visibility.",
    ],
  },
  {
    role: "Frontend Developer, Hermosa Fashion",
    place: "Iran",
    period: "Sep 2020 – Oct 2022",
    points: [
      "Retail web applications with React and TypeScript.",
      "REST, GraphQL and WebSocket integrations for live product updates and inventory tracking.",
      "Dynamic category pages, real-time search and auto-suggestions with attention to rendering performance.",
    ],
  },
];

export const SKILL_GROUPS = [
  {
    title: "Frontend",
    items: ["React", "Next.js (App Router)", "TypeScript", "Redux", "Tailwind CSS", "Material UI", "shadcn/ui", "Vite", "GSAP"],
  },
  {
    title: "Backend & data",
    items: ["Node.js", "Express", "REST", "GraphQL", "WebSockets", "PostgreSQL", "MongoDB", "MySQL"],
  },
  {
    title: "Quality & web fundamentals",
    items: ["Jest", "React Testing Library", "Cypress", "Semantic HTML", "ARIA & keyboard navigation", "SEO", "Core Web Vitals"],
  },
  {
    title: "Security & auth",
    items: ["OAuth2 / JWT", "CSRF protection", "SSL / HTTPS"],
  },
  {
    title: "Tooling & workflow",
    items: ["Git / GitHub", "Docker", "GitHub Actions", "Cloudflare Pages", "Code review", "Claude Code", "Cursor"],
  },
];

// To add a project: append an object. `image` is optional (put files in public/projects/).
// `liveUrl` is shown as "Live Demo"; `videoUrl` as "Video Demo".
export const PROJECTS = [
  {
    id: "charteasehub",
    title: "CharteaseHub",
    category: "Data visualization",
    description:
      "A Next.js app that turns Excel and CSV files into interactive, customizable charts with one-click PNG/PDF export.",
    features: [
      "Excel/CSV upload with data preview",
      "Bar, line, pie and area charts with customization",
      "PNG and PDF export",
    ],
    technologies: ["Next.js 15", "TypeScript", "Recharts", "SheetJS", "Tailwind CSS", "Google Analytics"],
    liveUrl: "https://charteasehub.com",
    image: null,
    video: null,
  },
  {
    id: "assistant-bot",
    title: "Discord & Telegram Assistant Bot",
    category: "Bot development",
    description:
      "A multi-platform assistant bot for Discord and Telegram with weather data, QR code generation and currency exchange.",
    features: [
      "One command system shared by both platforms",
      "Real-time weather, QR codes and currency exchange",
      "Structured logging and centralized configuration",
    ],
    technologies: ["Node.js", "Discord.js", "Telegram API", "Winston", "WeatherAPI", "MongoDB"],
    liveUrl: null,
    image: null,
    video: { src: "/videos/DiscordAssistantBot.mp4", poster: "/videos/DiscordAssistantBot.jpg" },
  },
];
