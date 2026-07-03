/* Cloudflare Pages Function: /journal
   Fetches Riley's Substack RSS feed server-side (avoids browser CORS)
   and returns clean JSON the homepage renders:
     { items: [{ title, url, date, excerpt }] }
   Cached 30 minutes so it doesn't hit Substack on every visit.

   TO GO LIVE: set SUBSTACK_FEED to Riley's feed URL once the
   Substack exists (https://HANDLE.substack.com/feed). No other
   setup needed beyond deploying to Cloudflare Pages. Until then,
   the fetch fails gracefully and the homepage keeps its sample cards. */

const SUBSTACK_FEED = "https://HANDLE.substack.com/feed"; // <-- replace with Riley's feed

export async function onRequest() {
  try {
    const res = await fetch(SUBSTACK_FEED, {
      cf: { cacheTtl: 1800, cacheEverything: true },
      headers: { "User-Agent": "RileyStillmanSite/1.0" },
    });
    if (!res.ok) throw new Error("feed fetch failed");
    const xml = await res.text();

    const items = [];
    const blocks = xml.split("<item>").slice(1);
    for (const block of blocks.slice(0, 3)) {
      const pick = (tag) => {
        const m = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
        if (!m) return "";
        return m[1].replace(/<!\[CDATA\[|\]\]>/g, "").trim();
      };
      const title = pick("title");
      const url = pick("link");
      const raw = pick("pubDate");
      const date = raw ? new Date(raw).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : "";
      let excerpt = (pick("description") || pick("content:encoded"))
        .replace(/<[^>]+>/g, "")
        .replace(/&[^;]+;/g, " ")
        .trim();
      if (excerpt.length > 140) excerpt = excerpt.slice(0, 137).trimEnd() + "\u2026";
      if (title && url) items.push({ title, url, date, excerpt });
    }

    return new Response(JSON.stringify({ items }), {
      headers: { "content-type": "application/json", "cache-control": "public, max-age=1800" },
    });
  } catch (e) {
    return new Response(JSON.stringify({ items: [] }), {
      headers: { "content-type": "application/json" },
    });
  }
}
