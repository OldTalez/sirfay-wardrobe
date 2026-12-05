// LEARNING NOTE: the front door of the Cloudflare version of the wardrobe.
//  - The app files come from the bundle (see build.mjs).
//  - /data.json and /photos/<id>.json are fetched live from the public GitHub repo, because the app saves by
//    committing there. The query string (the app adds ?t=<time>) is passed on, which also dodges GitHub's short cache.
import assets from "./assets-bundle.mjs"

const RAW = "https://raw.githubusercontent.com/OldTalez/sirfay-wardrobe/main"
const SAFE = { "x-content-type-options": "nosniff", "referrer-policy": "strict-origin-when-cross-origin", "x-robots-tag": "noindex" }
const bytes = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))

export default {
  async fetch(req) {
    if (req.method !== "GET" && req.method !== "HEAD") return new Response("Method not allowed", { status: 405, headers: SAFE })
    const url = new URL(req.url)
    let path = url.pathname
    if (path === "/data.json" || /^\/photos\/[A-Za-z0-9._%-]+\.json$/.test(path)) {
      const r = await fetch(RAW + path + url.search, { cf: { cacheTtl: 0 } })
      return new Response(r.ok ? r.body : r.status === 404 ? "Not found" : "Upstream error", {
        status: r.ok ? 200 : r.status === 404 ? 404 : 502,
        headers: { ...SAFE, "content-type": "application/json", "cache-control": "no-store" },
      })
    }
    if (path === "/") path = "/index.html"
    const hit = assets[path]
    if (!hit) return new Response("Not found", { status: 404, headers: SAFE })
    return new Response(req.method === "HEAD" ? null : bytes(hit.b64), {
      headers: { ...SAFE, "content-type": hit.type, "cache-control": "no-cache" },
    })
  },
}
