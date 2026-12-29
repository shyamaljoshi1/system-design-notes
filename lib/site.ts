/** Change these three lines if you fork the site. */
const REPO = "shyamaljoshi1/system-design-notes";
const AUTHOR = "Shyamal Joshi";
const NAME = "System Design Notes";

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: NAME,
  author: AUTHOR,
  description:
    "Free, open source system design notes. One chapter per YouTube video, grouped by creator.",
  repo: REPO,
  repoUrl: `https://github.com/${REPO}`,
  suggestUrl: `https://github.com/${REPO}/issues/new?template=suggest-a-video.yml`,
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"),
};
