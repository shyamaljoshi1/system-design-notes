export type Topic =
  | "Scaling"
  | "Networking"
  | "Caching"
  | "Real-time"
  | "Microservices"
  | "Cloud"
  | "Queues"
  | "Security"
  | "Databases"
  | "Case studies";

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
    playlist: "piyush-system-design",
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
    playlist: "piyush-system-design",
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
  {
    slug: "event-sourcing",
    number: 22,
    creator: "piyush-garg",
    title: "Event sourcing: events as the source of truth",
    shortTitle: "Event sourcing",
    topics: ["Microservices",  "Databases"],
    pages: 7,
    video: {
      id: "JTmgi0vO5Ug",
      title: "System Design - Event Sourcing",
      duration: "32:46",
    },
    playlist: "piyush-system-design",
  },
  {
    slug: "cqrs",
    number: 23,
    creator: "piyush-garg",
    title: "CQRS: separating commands from queries",
    shortTitle: "CQRS",
    topics: ["Microservices",  "Databases"],
    pages: 8,
    video: {
      id: "vNplj9LwQSw",
      title: "CQRS System Design Pattern",
      duration: "33:22",
    },
    playlist: "piyush-system-design",
  },
  {
    slug: "back-of-envelope-calculations",
    number: 24,
    creator: "piyush-garg",
    title: "Back of the envelope calculations: QPS, storage and servers",
    shortTitle: "Estimations",
    topics: ["Scaling"],
    pages: 6,
    video: {
      id: "DwqTon7ZS_s",
      title: "Back of Envelope Calculation - System Design Concept",
      duration: "16:39",
    },
    playlist: "piyush-system-design",
  },
  {
    slug: "rate-limiting",
    number: 25,
    creator: "piyush-garg",
    title: "Rate limiting: token bucket, leaky bucket and window algorithms",
    shortTitle: "Rate limiting",
    topics: ["Scaling",  "Security"],
    pages: 6,
    video: {
      id: "CVItTb_jdkE",
      title: "Master Rate Limiting - System Design",
      duration: "40:25",
    },
    playlist: "piyush-system-design",
  },
  {
    slug: "consistent-hashing-hash-ring",
    number: 26,
    creator: "piyush-garg",
    title: "Consistent hashing: why modulo breaks, the ring and virtual nodes",
    shortTitle: "Consistent hashing",
    topics: ["Scaling",  "Databases"],
    pages: 6,
    video: {
      id: "IC5Y1EE-aj4",
      title: "Consistent Hashing - System Design",
      duration: "31:00",
    },
    playlist: "piyush-system-design",
  },
  {
    slug: "video-streaming",
    number: 27,
    creator: "piyush-garg",
    title: "Video streaming at scale: adaptive bitrate, HLS and DASH",
    shortTitle: "Video streaming",
    topics: ["Case studies",  "Networking",  "Scaling"],
    pages: 8,
    video: {
      id: "-JtjQ-OA7XE",
      title: "How Video Streaming Works on Scale - System Design",
      duration: "30:52",
    },
    playlist: "piyush-system-design",
  },
  {
    slug: "upi-payments",
    number: 28,
    creator: "piyush-garg",
    title: "UPI payments: NPCI, PSP banks, VPAs and the payment flow",
    shortTitle: "UPI payments",
    topics: ["Case studies",  "Security"],
    pages: 8,
    video: {
      id: "fqySz1Me2pI",
      title: "System Design of UPI Payments",
      duration: "25:25",
    },
    playlist: "piyush-system-design",
  },
  {
    slug: "bloom-filters",
    number: 29,
    creator: "piyush-garg",
    title: "Bloom filters: fast \"is this taken?\" checks at scale",
    shortTitle: "Bloom filters",
    topics: ["Databases",  "Scaling"],
    pages: 7,
    video: {
      id: "vz0QUa4CS3o",
      title: "What are Bloom Filters? | System Design",
      duration: "20:42",
    },
    playlist: "piyush-system-design",
  },
  {
    slug: "video-calls-webrtc-sfu-mcu",
    number: 30,
    creator: "piyush-garg",
    title: "Video calls: WebRTC P2P, mesh, MCU and SFU",
    shortTitle: "Video calls",
    topics: ["Case studies",  "Real-time",  "Networking"],
    pages: 7,
    video: {
      id: "Zaz6hYVm-WE",
      title: "System Design Behind Multi-Conference Video Calls - WebRTC vs SFU vs MCU",
      duration: "24:24",
    },
    playlist: "piyush-system-design",
  },
  {
    slug: "gossip-protocol",
    number: 31,
    creator: "piyush-garg",
    title: "Gossip protocol: sharing cluster state without a master",
    shortTitle: "Gossip protocol",
    topics: ["Scaling",  "Databases"],
    pages: 8,
    video: {
      id: "TUc_hPtxyf8",
      title: "Gossip Protocol System Design",
      duration: "34:35",
    },
    playlist: "piyush-system-design",
  },
  {
    slug: "queues",
    number: 32,
    creator: "piyush-garg",
    title: "Queues: async processing, push vs pull, and ordering",
    shortTitle: "Queues",
    topics: ["Queues",  "Scaling"],
    pages: 9,
    video: {
      id: "2tCfITBVKjA",
      title: "Master Queues | System Design Interview",
      duration: "31:24",
    },
    playlist: "piyush-system-design",
  },
  {
    slug: "system-design-patterns",
    number: 33,
    creator: "piyush-garg",
    title: "System design patterns: database per service, circuit breaker, event sourcing, CQRS",
    shortTitle: "Design patterns",
    topics: ["Microservices",  "Databases",  "Scaling"],
    pages: 7,
    video: {
      id: "OdNpY3WQniQ",
      title: "System Design Patterns you should Master Right Now",
      duration: "20:24",
    },
    playlist: "piyush-system-design",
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
    {
      name: "Part 6 · Patterns and building blocks",
      description: "Estimating load, then the patterns and tools that handle it",
      chapters: [22, 23, 24, 25, 26, 29, 31, 32, 33],
    },
    {
      name: "Part 7 · Real systems",
      description: "How streaming, UPI and video calls are built",
      chapters: [27, 28, 30],
    },
  ];
