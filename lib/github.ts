// Server-only: featured repositories from GitHub, cached with ISR (revalidated hourly).
// - With GITHUB_TOKEN set (a fine-grained token with no extra scopes is enough) it returns your actual PINNED repos
//   via the GraphQL API. The REST API has no "pinned" endpoint.
// - Without a token it falls back to your most-starred, recently updated public non-fork repos via the REST API.
// On any failure it returns [] and the section is simply hidden.

const USER = "ijaspreetsinghh";
const REVALIDATE_S = 3600;

export type Repo = {
  name: string;
  description: string;
  url: string;
  stars: number;
  language: string | null;
};

async function pinned(token: string): Promise<Repo[]> {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `query($login:String!){user(login:$login){pinnedItems(first:6,types:REPOSITORY){nodes{... on Repository{name description url stargazerCount primaryLanguage{name}}}}}}`,
      variables: { login: USER },
    }),
    next: { revalidate: REVALIDATE_S },
  });
  if (!res.ok) return [];
  const json = await res.json();
  const nodes: Array<{ name: string; description: string | null; url: string; stargazerCount: number; primaryLanguage: { name: string } | null }> =
    json?.data?.user?.pinnedItems?.nodes ?? [];
  return nodes.map((n) => ({
    name: n.name,
    description: n.description ?? "",
    url: n.url,
    stars: n.stargazerCount,
    language: n.primaryLanguage?.name ?? null,
  }));
}

async function fromRest(): Promise<Repo[]> {
  const res = await fetch(`https://api.github.com/users/${USER}/repos?type=owner&sort=pushed&per_page=50`, {
    headers: { Accept: "application/vnd.github+json" },
    next: { revalidate: REVALIDATE_S },
  });
  if (!res.ok) return [];
  const list: Array<{ name: string; description: string | null; html_url: string; stargazers_count: number; language: string | null; fork: boolean; archived: boolean; private?: boolean }> =
    await res.json();
  return list
    .filter((r) => !r.fork && !r.archived && !r.private && r.description)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 6)
    .map((r) => ({ name: r.name, description: r.description ?? "", url: r.html_url, stars: r.stargazers_count, language: r.language }));
}

export async function getFeaturedRepos(): Promise<Repo[]> {
  try {
    const token = process.env.GITHUB_TOKEN;
    const repos = token ? await pinned(token) : await fromRest();
    return repos.slice(0, 6);
  } catch (err) {
    console.error("GitHub fetch failed:", err);
    return [];
  }
}
