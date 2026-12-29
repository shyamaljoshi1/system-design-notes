import { site } from "@/lib/site";

// Ask GitHub at most once an hour, however many people visit.
export const revalidate = 3600;

export async function GET() {
  try {
    const response = await fetch(`https://api.github.com/repos/${site.repo}`, {
      headers: { Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return Response.json({ stars: null });
    const repo: { stargazers_count?: number } = await response.json();
    return Response.json({ stars: repo.stargazers_count ?? null });
  } catch {
    return Response.json({ stars: null });
  }
}
