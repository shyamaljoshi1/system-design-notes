export type Topic =
  | "Scaling"
  | "Networking"
  | "Caching"
  | "Real-time"
  | "Microservices"
  | "Cloud"
  | "Queues"
  | "Security"
  | "Databases";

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
  /** The YouTube playlist the video belongs to: an id in data/playlists.ts. */
  playlist?: string;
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
  {
    slug: "distributed-databases-intro",
    number: 10,
    creator: "shubh-patel",
    title: "Distributed databases: the course roadmap",
    shortTitle: "DB roadmap",
    topics: ["Databases"],
    pages: 4,
    video: {
      id: "SJ_L46_4xdM",
      title: "Distributed Databases – Struggling with System Design? Watch This",
      duration: "5:55",
    },
    playlist: "distributed-databases",
  },
  {
    slug: "database-fundamentals",
    number: 11,
    creator: "shubh-patel",
    title: "Database fundamentals: disk, pages and full table scans",
    shortTitle: "DB basics",
    topics: ["Databases"],
    pages: 4,
    video: {
      id: "JJwyBXfHC10",
      title: "Database Fundamentals in 9 Minutes (Disk, Pages, Indexing)",
      duration: "8:30",
    },
    playlist: "distributed-databases",
  },
  {
    slug: "database-indexes",
    number: 12,
    creator: "shubh-patel",
    title: "Database indexes: B+ tree, geohashing and inverted index",
    shortTitle: "Indexes",
    topics: ["Databases"],
    pages: 5,
    video: {
      id: "QFe1AfvMgko",
      title: "Stop Using the Wrong Database Index (B+ Tree, Geohashing, Inverted Explained)",
      duration: "12:06",
    },
    playlist: "distributed-databases",
  },
  {
    slug: "acid",
    number: 13,
    creator: "shubh-patel",
    title: "ACID: atomicity, consistency, isolation and durability",
    shortTitle: "ACID",
    topics: ["Databases"],
    pages: 5,
    video: {
      id: "o7FUG2k9Y-k",
      title: "ACID in Databases — The Only Explanation You Need",
      duration: "10:26",
    },
    playlist: "distributed-databases",
  },
  {
    slug: "isolation-levels",
    number: 14,
    creator: "shubh-patel",
    title: "Isolation anomalies and isolation levels",
    shortTitle: "Isolation levels",
    topics: ["Databases"],
    pages: 5,
    video: {
      id: "0ZFNCfu-ywI",
      title: "Database Isolation Levels Explained (Dirty, Phantom, Lost Update) | With Example",
      duration: "15:44",
    },
    playlist: "distributed-databases",
  },
  {
    slug: "pessimistic-concurrency-control",
    number: 15,
    creator: "shubh-patel",
    title: "Pessimistic concurrency control: 2PL, cascading aborts and deadlocks",
    shortTitle: "2PL & locks",
    topics: ["Databases"],
    pages: 6,
    video: {
      id: "HAywXOB0aso",
      title: "Pessimistic Concurrency Control | 2PL, Deadlocks & Cascading Aborts",
      duration: "17:46",
    },
    playlist: "distributed-databases",
  },
  {
    slug: "postgresql-mvcc",
    number: 16,
    creator: "shubh-patel",
    title: "PostgreSQL MVCC and locks in Read Committed",
    shortTitle: "Postgres MVCC",
    topics: ["Databases"],
    pages: 5,
    video: {
      id: "IRRYaIAM1Zw",
      title: "How Does PostgreSQL Use MVCC and Locks in Read Committed?",
      duration: "13:28",
    },
    playlist: "distributed-databases",
  },
  {
    slug: "write-ahead-logging",
    number: 17,
    creator: "shubh-patel",
    title: "Write-ahead logging: how databases survive a crash",
    shortTitle: "WAL",
    topics: ["Databases"],
    pages: 4,
    video: {
      id: "VP00nqv6txY",
      title: "The Secret Behind Database Durability: Write-Ahead Logging (WAL)",
      duration: "11:40",
    },
    playlist: "distributed-databases",
  },
  {
    slug: "sharding",
    number: 18,
    creator: "shubh-patel",
    title: "Sharding: shard keys, strategies and challenges",
    shortTitle: "Sharding",
    topics: ["Databases"],
    pages: 6,
    video: {
      id: "7mJs7GKuyhQ",
      title: "Database Sharding: Shard Keys, Strategies & Challenges",
      duration: "21:37",
    },
    playlist: "distributed-databases",
  },
  {
    slug: "consistent-hashing",
    number: 19,
    creator: "shubh-patel",
    title: "Consistent hashing: the hash ring and virtual nodes",
    shortTitle: "Consistent hashing",
    topics: ["Databases"],
    pages: 5,
    video: {
      id: "4ly5J46fu8g",
      title: "Understand Consistent Hashing in 10 Minutes | Modulo Hashing to Virtual Nodes",
      duration: "11:30",
    },
    playlist: "distributed-databases",
  },
  {
    slug: "single-leader-replication",
    number: 20,
    creator: "shubh-patel",
    title: "Single-leader replication: sync, async, quorum and read consistency",
    shortTitle: "Single leader",
    topics: ["Databases"],
    pages: 6,
    video: {
      id: "gEvXK-5A8LE",
      title: "Single Leader Replication in Distributed Systems | Complete Beginner to Advanced Guide",
      duration: "21:38",
    },
    playlist: "distributed-databases",
  },
  {
    slug: "multi-leader-replication",
    number: 21,
    creator: "shubh-patel",
    title: "Multi-leader replication: write conflicts, last write wins and CRDT counters",
    shortTitle: "Multi-leader",
    topics: ["Databases"],
    pages: 6,
    video: {
      id: "uMQOF7xRoAY",
      title: "Multi-Leader Replication in Distributed Systems | Complete Beginner Guide",
      duration: "13:47",
    },
    playlist: "distributed-databases",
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
    {
      name: "Part 5 · Databases and distributed data",
      description: "How a database stores, protects and spreads your data",
      chapters: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
    },
  ];
