// Kleiner Dateiserver für einen Depot-Klon (nur lesen).
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, resolve } from "node:path";
const TYP = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".wasm": "application/wasm", ".woff2": "font/woff2", ".mp4": "video/mp4", ".gz": "application/gzip", ".ico": "image/x-icon" };
export async function serve(root) {
  root = resolve(root);
  const s = createServer((q, a) => { let p = decodeURIComponent(new URL(q.url, "http://x").pathname); if (p.endsWith("/")) p += "index.html"; const f = join(root, p);
    if (!f.startsWith(root) || !existsSync(f) || statSync(f).isDirectory() || /node_modules|\.git\//.test(f)) { a.writeHead(404); return a.end(); }
    a.writeHead(200, { "content-type": TYP[extname(f)] || "application/octet-stream", "cache-control": "no-store" }); a.end(readFileSync(f)); });
  await new Promise((r) => s.listen(0, "127.0.0.1", r)); return { basis: `http://127.0.0.1:${s.address().port}/`, ende: () => s.close() };
}
