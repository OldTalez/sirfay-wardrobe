// LEARNING NOTE: packs the app's static files into one JavaScript file the Worker serves from memory.
// Why: Cloudflare's normal static-assets upload is blocked from the cloud build session, and the app is small.
// data.json and photos/ are left out on purpose (the Worker reads them live from GitHub). Output:
// cloudflare/assets-bundle.mjs (git-ignored, rebuilt on every deploy).
import { readFileSync, writeFileSync } from "node:fs"
const ROOT = new URL("../", import.meta.url)
const FILES = {
  "/index.html": "text/html; charset=utf-8",
  "/sw.js": "text/javascript; charset=utf-8",
  "/manifest.webmanifest": "application/manifest+json",
  "/icon-192.png": "image/png",
  "/icon-512.png": "image/png",
  "/robots.txt": "text/plain; charset=utf-8",
}
const out = {}
for (const [path, type] of Object.entries(FILES)) out[path] = { type, b64: readFileSync(new URL("." + path, ROOT)).toString("base64") }
writeFileSync(new URL("./assets-bundle.mjs", import.meta.url), `export default ${JSON.stringify(out)}\n`)
console.log(`Bundled ${Object.keys(out).length} files`)
