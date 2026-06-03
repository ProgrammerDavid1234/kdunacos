export type Category = "Tech" | "Events" | "Projects" | "Careers" | "Campus Life";

export const categories: Category[] = ["Tech", "Events", "Projects", "Careers", "Campus Life"];

export interface Author {
  id: string;
  name: string;
  role: string;
  avatar: string;
  bio: string;
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  cover: string;
  category: Category;
  tags: string[];
  authorId: string;
  date: string;
  readTime: number;
  status?: "approved" | "pending" | "rejected";
}

export interface ExcoMember {
  name: string;
  role: string;
  avatar: string;
}

export interface NacosEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  cover: string;
  upcoming: boolean;
}

const avatar = (seed: string) =>
  `https://api.dicebear.com/9.x/glass/svg?seed=${encodeURIComponent(seed)}&backgroundColor=0A0F2C,00FF85`;

const cover = (seed: string) =>
  `https://images.unsplash.com/photo-${seed}?auto=format&fit=crop&w=1200&q=70`;

export const authors: Author[] = [
  { id: "a1", name: "Ada Okeke", role: "President, KDU NACOS", avatar: avatar("ada"), bio: "Final-year CS student. Loves distributed systems and jollof rice debugging." },
  { id: "a2", name: "Tunde Bello", role: "Tech Lead", avatar: avatar("tunde"), bio: "Full-stack dev. Building tools that make campus life easier." },
  { id: "a3", name: "Zainab Musa", role: "Events Director", avatar: avatar("zainab"), bio: "Turning hackathons into unforgettable nights since 2022." },
  { id: "a4", name: "Chibuzo Eze", role: "Editor", avatar: avatar("chibuzo"), bio: "Words person. Translating code into stories." },
];

export const posts: Post[] = [
  {
    slug: "rust-vs-go-2026",
    title: "Rust vs Go in 2026: What Campus Devs Should Pick",
    excerpt: "Two systems languages, two philosophies. We benchmark them on real student projects.",
    body: "Rust and Go have matured into the default picks for performance-sensitive backends. In this piece we walk through three projects built by KDU NACOS members — a chat relay, a file sync daemon, and a small game server — and compare ergonomics, memory footprint, and how fast a new contributor could ship a feature.\n\nThe TL;DR: pick Go when your team rotates often. Pick Rust when correctness matters more than headcount.",
    cover: cover("1517694712202-14dd9538aa97?ixlib=rb-4.0.3"),
    category: "Tech",
    tags: ["rust", "go", "backend"],
    authorId: "a2",
    date: "2026-05-22",
    readTime: 7,
    status: "approved",
  },
  {
    slug: "hackathon-recap-2026",
    title: "Inside CodeKDU '26: 48 Hours, 19 Teams, One Winner",
    excerpt: "A behind-the-scenes look at our biggest hackathon yet.",
    body: "The atrium was packed. Pizza boxes stacked like the gang of four. CodeKDU '26 brought 19 teams together for 48 hours of building...\n\nTeam Sigma walked away with the grand prize for their AI-powered campus navigation app.",
    cover: cover("1505373877841-8d25f7d46678?ixlib=rb-4.0.3"),
    category: "Events",
    tags: ["hackathon", "recap"],
    authorId: "a3",
    date: "2026-05-10",
    readTime: 5,
    status: "approved",
  },
  {
    slug: "open-source-portfolio",
    title: "Your First Real Open-Source PR (Without Cringing)",
    excerpt: "A practical guide for students who want their GitHub to look less empty.",
    body: "Most students think open source means contributing to React. It doesn't. Start with the tools you use daily, fix the typo in their README, open the PR, and feel the dopamine.",
    cover: cover("1542831371-29b0f74f9713?ixlib=rb-4.0.3"),
    category: "Careers",
    tags: ["open-source", "github", "career"],
    authorId: "a1",
    date: "2026-04-28",
    readTime: 6,
    status: "approved",
  },
  {
    slug: "campus-wifi-investigation",
    title: "We Reverse-Engineered the Campus Wi-Fi (Don't Tell IT)",
    excerpt: "What happens when four bored CS students get curious about the network stack.",
    body: "Disclaimer: we did this with permission from the IT department. Mostly. Here's what we learned about captive portals, RADIUS, and why your Zoom calls drop at 2pm.",
    cover: cover("1518770660439-4636190af475?ixlib=rb-4.0.3"),
    category: "Campus Life",
    tags: ["networking", "campus"],
    authorId: "a2",
    date: "2026-04-15",
    readTime: 8,
    status: "approved",
  },
  {
    slug: "nacos-kit-launch",
    title: "Introducing NACOS-Kit: An Open Component Library for Student Devs",
    excerpt: "A React + Tailwind component kit built by us, for us.",
    body: "We got tired of rebuilding the same modal six times a semester. So we shipped NACOS-Kit — a tiny, opinionated component library tuned for student-built projects.",
    cover: cover("1551033406-611cf9a28f67?ixlib=rb-4.0.3"),
    category: "Projects",
    tags: ["react", "library", "open-source"],
    authorId: "a4",
    date: "2026-04-02",
    readTime: 4,
    status: "approved",
  },
  {
    slug: "internship-stories",
    title: "From Lecture Hall to FAANG: Three Internship Stories",
    excerpt: "Three KDU NACOS alumni share what actually got them hired.",
    body: "Spoiler: it wasn't LeetCode grinding. It was projects, community, and one very awkward cold email.",
    cover: cover("1521737604893-d14cc237f11d?ixlib=rb-4.0.3"),
    category: "Careers",
    tags: ["internship", "career", "interview"],
    authorId: "a4",
    date: "2026-03-18",
    readTime: 9,
    status: "approved",
  },
  {
    slug: "ai-tutor-pending",
    title: "Building an AI Tutor for First-Year CS",
    excerpt: "Pending review — submitted by a member.",
    body: "Draft content...",
    cover: cover("1620712943543-bcc4688e7485?ixlib=rb-4.0.3"),
    category: "Projects",
    tags: ["ai", "education"],
    authorId: "a2",
    date: "2026-05-29",
    readTime: 6,
    status: "pending",
  },
];

export const excoMembers: ExcoMember[] = [
  { name: "Ada Okeke", role: "President", avatar: avatar("ada") },
  { name: "Tunde Bello", role: "Vice President", avatar: avatar("tunde") },
  { name: "Zainab Musa", role: "Events Director", avatar: avatar("zainab") },
  { name: "Chibuzo Eze", role: "Editor-in-Chief", avatar: avatar("chibuzo") },
  { name: "Femi Adetayo", role: "Treasurer", avatar: avatar("femi") },
  { name: "Halima Yusuf", role: "Secretary", avatar: avatar("halima") },
  { name: "Kelechi Nwosu", role: "Tech Lead", avatar: avatar("kelechi") },
  { name: "Ifeoma Okafor", role: "PR & Media", avatar: avatar("ifeoma") },
];

export const events: NacosEvent[] = [
  {
    id: "e1",
    title: "CodeKDU '26 Hackathon",
    description: "48-hour build sprint with mentors from Paystack, Andela, and Microsoft.",
    date: "2026-09-14",
    location: "KDU Innovation Hub",
    cover: cover("1531297484001-80022131f5a1?ixlib=rb-4.0.3"),
    upcoming: true,
  },
  {
    id: "e2",
    title: "Intro to Cloud Native — Workshop",
    description: "Hands-on Kubernetes for absolute beginners. Bring your laptop.",
    date: "2026-07-02",
    location: "Lecture Theatre 3",
    cover: cover("1451187580459-43490279c0fa?ixlib=rb-4.0.3"),
    upcoming: true,
  },
  {
    id: "e3",
    title: "Tech Career Fair",
    description: "Meet 20+ recruiters from local and international tech companies.",
    date: "2026-10-20",
    location: "KDU Main Auditorium",
    cover: cover("1540575467063-178a50c2df87?ixlib=rb-4.0.3"),
    upcoming: true,
  },
  {
    id: "e4",
    title: "Spring Game Jam",
    description: "Past event. 12 teams shipped playable games in 36 hours.",
    date: "2026-03-08",
    location: "KDU Innovation Hub",
    cover: cover("1493711662062-fa541adb3fc8?ixlib=rb-4.0.3"),
    upcoming: false,
  },
  {
    id: "e5",
    title: "Women in Tech Mixer",
    description: "Past event. A night of storytelling and mentorship.",
    date: "2026-02-19",
    location: "The Lounge, Block C",
    cover: cover("1573164713714-d95e436ab8d6?ixlib=rb-4.0.3"),
    upcoming: false,
  },
];

export const findAuthor = (id: string) => authors.find((a) => a.id === id)!;
export const findPost = (slug: string) => posts.find((p) => p.slug === slug);
