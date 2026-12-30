# System Design Notes

Free study notes for system design, one chapter per YouTube video. Pick a creator, open a thumbnail, read the notes, and jump back to the exact minute in the video.

**If the notes help you, please star the repo.** It helps other students find it.

## What's inside

| Creator | Chapters |
| --- | --- |
| [Piyush Garg](https://www.youtube.com/@piyushgargdev) | WebSockets vs polling vs SSE · CORS · Playlist "System Design" (14 chapters: System Design for Beginners · Crash Course Part 2 · event sourcing · CQRS · back of the envelope calculations · rate limiting · consistent hashing · video streaming · UPI payments · bloom filters · video calls · gossip protocol · queues · design patterns) |
| [Shubh Patel](https://www.youtube.com/@shubhpatel_18) | Proxy · Load balancer · API gateway · CDN · Short vs long polling · Playlist "Distributed Databases for Engineers" (12 chapters: course roadmap · database basics · indexes · ACID · isolation levels · 2PL and locks · PostgreSQL MVCC · write-ahead logging · sharding · consistent hashing · single-leader replication · multi-leader replication) |

- Notes grouped by creator (with playlists as their own sections), or in learning order
- Section timestamps that open the video at that minute
- Search across every section (Ctrl K or ⌘K)
- Diagrams that open full screen, and a PDF for every chapter
- Reading progress and a revision list, saved in your browser
- Light and dark mode, on phone, tablet and laptop

The videos belong to their creators. Watch the originals and subscribe to them.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Add a chapter

1. Put the notes in `content/notes/<slug>.html` and the PDF in `public/pdfs/<slug>.pdf`. Both use the same `<slug>`, such as `rate-limiting`.
2. Add an entry to `data/chapters.ts` with the title, creator, video ID and topics. The video ID is the part after `watch?v=` in the YouTube address.
3. Add the chapter's number to a part in `data/chapters.ts`, so it shows under "Learning order".
4. For a new creator, add them to `data/creators.ts`. They get their own group, colours and page.
5. For a video from a YouTube playlist, add the playlist to `data/playlists.ts` once, and set `playlist` on each of its chapters in `data/chapters.ts`. Those chapters then show together in a playlist section on the home page and the creator's page.

The site turns each `<h2>` in the notes into a numbered section. A time such as `<span class="ts">14:45 – 19:23</span>` in the heading becomes a link to that minute. A chapter with only a PDF shows the PDF on the page.

## Put it online

1. Create a public repo on GitHub named `system-design-notes`, then push this folder:

   ```bash
   git init -b main
   git add .
   git commit -m "System design notes site"
   git remote add origin https://github.com/shyamaljoshi1/system-design-notes.git
   git push -u origin main
   ```

2. On [vercel.com/new](https://vercel.com/new), import the repo and press **Deploy**. No settings are needed. Every push to `main` then goes live by itself.

If you use another repo name, change `REPO` in `lib/site.ts`. The star button, "Suggest a video" and "Edit this page" links all follow it. For your own domain, set `NEXT_PUBLIC_SITE_URL` in Vercel, such as `https://notes.example.com`.

## Built with

[Next.js](https://nextjs.org), [Tailwind CSS](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com).

## Contributing

Found a mistake? Press **Edit this page** at the end of any chapter. Want another video covered? [Suggest it](https://github.com/shyamaljoshi1/system-design-notes/issues/new?template=suggest-a-video.yml).

## License

The code is under the [MIT License](LICENSE).
