export type Topic =
  | "Scaling"
  | "Networking"
  | "Caching"
  | "Real-time"
  | "Microservices"
  | "Cloud"
  | "Queues"
  | "Security";

export type Chapter = {
  /** Used in the address (/notes/<slug>) and in the notes and PDF file names. */
  slug: string;
  /** Place in the learning order. */
  number: number;
  /** Must match an id in data/creators.ts. */
  creator: string;
  title: string;
  /** Short name for the side menu. */
  shortTitle: string;
  topics: Topic[];
  /** Pages in the notes PDF. */
  pages: number;
  video: { id: string; title: string; duration: string };
};

export const chapters: Chapter[] = [
  {
    slug: "system-design-for-beginners",
    number: 1,
    creator: "piyush-garg",
    title: "System Design for Beginners",
    shortTitle: "Beginner basics",
    topics: ["Scaling", "Queues"],
    pages: 9,
    video: {
      id: "lFeYU31TnQ8",
      title: "System Design for Beginners",
      duration: "47:30",
    },
  },
  {
    slug: "crash-course-part-2",
    number: 2,
    creator: "piyush-garg",
    title: "Crash Course Part 2: traffic, serverless, Kubernetes",
    shortTitle: "Crash course 2",
    topics: ["Scaling", "Cloud"],
    pages: 9,
    video: {
      id: "YuB3OuF3MUE",
      title: "System Design Crash Course - Part 2",
      duration: "50:09",
    },
  },
  {
    slug: "proxy",
    number: 3,
    creator: "shubh-patel",
    title: "Proxy: forward and reverse",
    shortTitle: "Proxy",
    topics: ["Networking"],
    pages: 3,
    video: {
      id: "yuY-2FEF3bc",
      title:
        "Proxy Deep Dive | Forward & Reverse Proxy Explained – System Design",
      duration: "11:13",
    },
  },
  {
    slug: "load-balancer",
    number: 4,
    creator: "shubh-patel",
    title: "Load balancer: L4 vs L7 and algorithms",
    shortTitle: "Load balancer",
    topics: ["Networking", "Scaling"],
    pages: 5,
    video: {
      id: "JJ_T2aDOta0",
      title:
        "Load Balancer in System Design Interviews | L4 vs L7 Explained + Load Balancing Algorithms",
      duration: "26:42",
    },
  },
  {
    slug: "api-gateway",
    number: 5,
    creator: "shubh-patel",
    title: "API gateway: 10 use cases",
    shortTitle: "API gateway",
    topics: ["Networking", "Microservices"],
    pages: 5,
    video: {
      id: "so78Wv-l0sw",
      title:
        "API Gateway Deep Dive: Routing, Auth, Rate Limiting, Caching & More",
      duration: "19:46",
    },
  },
  {
    slug: "cdn",
    number: 6,
    creator: "shubh-patel",
    title: "CDN: caching, invalidation and edge servers",
    shortTitle: "CDN",
    topics: ["Caching"],
    pages: 4,
    video: {
      id: "MSpbQieTfmA",
      title:
        "CDN Explained in 15 Minutes | Caching, Cache Invalidation & Edge Servers",
      duration: "16:18",
    },
  },
  {
    slug: "short-vs-long-polling",
    number: 7,
    creator: "shubh-patel",
    title: "Short polling vs long polling",
    shortTitle: "Polling",
    topics: ["Real-time"],
    pages: 4,
    video: {
      id: "dZidtI1IXZ0",
      title:
        "Short Polling vs Long Polling Explained (with Real Examples!) | System Design",
      duration: "10:11",
    },
  },
  {
    slug: "websockets-vs-polling-vs-sse",
    number: 8,
    creator: "piyush-garg",
    title: "WebSockets vs polling vs SSE",
    shortTitle: "WebSockets",
    topics: ["Real-time"],
    pages: 5,
    video: {
      id: "WS352jTTkPU",
      title: "WebSockets vs Polling vs Server Sent Events",
      duration: "27:24",
    },
  },
  {
    slug: "cors",
    number: 9,
    creator: "piyush-garg",
    title: "CORS: cross-origin resource sharing",
    shortTitle: "CORS",
    topics: ["Security"],
    pages: 6,
    video: {
      id: "WWnR4xptSRk",
      title: "CORS Explained - Cross-Origin Resource Sharing",
      duration: "28:39",
    },
  },
];

/** The "Learning order" tab on the home page. */
export const parts: { name: string; description: string; chapters: number[] }[] =
  [
    {
      name: "Part 1 · Foundations",
      description: "Start here: every building block of a scalable system",
      chapters: [1, 2],
    },
    {
      name: "Part 2 · Traffic and routing",
      description: "What sits between the user and your servers",
      chapters: [3, 4, 5, 6],
    },
    {
      name: "Part 3 · Real-time",
      description: "Keeping the screen up to date",
      chapters: [7, 8],
    },
    {
      name: "Part 4 · Web security",
      description: "What the browser lets your frontend do",
      chapters: [9],
    },
  ];
