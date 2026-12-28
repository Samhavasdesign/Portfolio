import type { CaseStudy } from "@/lib/work";

export const labProjects: CaseStudy[] = [
  {
    slug: "purrsist",
    company: "Purrsist",
    role: "Next.js · Claude Code · Cursor",
    year: "2026",
    tags: ["Productivity App", "AI Sorting", "PWA", "Solo Build", "Personal Project"],
    metric: "",
    metricLabel: "",
    summary: "An AI-powered task manager that reduces cognitive load and helps you stay organized.",
    thumbnail: "/images/lab/purrsist-hero.jpg",
    readTime: "4 min read",
    protected: false,
    compact: true,
    headline: "Organizing your life shouldn’t be another task.",
    intro:
      "Purrsist is an AI-powered productivity app I designed and built from scratch. It turns scattered thoughts into manageable daily plans, without the mental overhead of maintaining another productivity system.",
    heroVideo: {
      src: "/images/lab/purrsist-hero.mp4",
      start: "/images/lab/purrsist-hero-start.png",
      done: "/images/lab/purrsist-hero-done.png",
      alt: "Purrsist’s Today screen: tasks are checked off, one more is added, and confetti bursts when the whole list is done",
    },
    metaItems: [
      { label: "Role", value: "Product strategy, design & development" },
      { label: "Project", value: "Independent product" },
      { label: "Year", value: "2026" },
      { label: "Platform", value: "Progressive web app" },
      { label: "Status", value: "Live MVP · In active development" },
    ],
    sections: [
      { id: "opportunity", label: "The opportunity" },
      { id: "strategy", label: "Product strategy" },
      { id: "experience", label: "The experience" },
      { id: "behavior", label: "Behavioral design" },
      { id: "production", label: "Idea to production" },
      { id: "next", label: "What’s next" },
    ],
    externalUrl: "https://purrsist.co",
  },
  {
    slug: "rethink-wallet",
    company: "Rethink Donor Wallet",
    role: "Claude Code · Cursor",
    year: "2026",
    tags: ["Nonprofit", "Prototype", "Dashboard"],
    metric: "",
    metricLabel: "",
    summary: "A digital wallet that helps donors visualize and track their impact.",
    thumbnail: "/images/lab/rethink-wallet-hero.webp",
    readTime: "",
    protected: false,
    sections: [],
    externalUrl: "https://digitizing-44tt.vercel.app/dashboard?wallet=all",
  },
  {
    slug: "design-eval-toolkit",
    company: "AI Design Evaluation Toolkit",
    role: "Claude API · Claude Code",
    year: "2026",
    tags: ["SaaS Tool", "AI Evaluation", "API Integration", "Workflow Optimization", "Personal Project"],
    metric: "",
    metricLabel: "",
    summary: "An AI-powered tool for evaluating design quality, usability, and prompt adherence.",
    thumbnail: "/images/lab/design-eval-toolkit-hero.webp",
    readTime: "",
    protected: false,
    sections: [],
    externalUrl: "https://design-eval-checklist.vercel.app/",
  },
  {
    slug: "flight-finder",
    company: "Flight Finder",
    role: "Scraping · Claude · Vercel",
    year: "2025",
    tags: ["AI", "Scraping", "Travel"],
    metric: "< 1 day",
    metricLabel: "build to deploy",
    summary:
      "A Claude-assisted scrape pipeline that pulls airline deals and surfaces them in a clean, scannable UI.",
    thumbnail: "/images/lab/flight-finder-hero.png",
    readTime: "",
    protected: false,
    sections: [],
    hidden: true,
  },
];

export const visibleLabProjects = labProjects.filter((project) => !project.hidden);

/** Projects with sections have their own page at /lab/<slug>. The rest link straight to the prototype. */
export const hasCaseStudy = (project: CaseStudy) => project.sections.length > 0;
