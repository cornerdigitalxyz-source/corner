import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../dist");
const port = Number(process.env.PORT || 4321);
const headerText = await readFile(path.join(root, "_headers"), "utf8");

function parseHeaders(text) {
  const rules = [];
  let current = null;
  for (const line of text.split("\n")) {
    if (!line.trim()) continue;
    if (!line.startsWith(" ") && !line.startsWith("\t")) {
      current = { pattern: line.trim(), headers: {} };
      rules.push(current);
    } else if (current) {
      const split = line.trim().split(/:\s(.+)/);
      if (split[0] && split[1]) current.headers[split[0]] = split[1];
    }
  }
  return rules;
}

const rules = parseHeaders(headerText);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

function matchRule(urlPath, pattern) {
  if (pattern.endsWith("*")) return urlPath.startsWith(pattern.slice(0, -1));
  return urlPath === pattern;
}

createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", "http://127.0.0.1");
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.endsWith("/")) pathname += "index.html";
    const file = path.join(root, pathname);
    if (!file.startsWith(root)) {
      res.writeHead(403);
      res.end("Forbidden");
      return;
    }
    const body = await readFile(file);
    const ext = path.extname(file);
    const headers = { "Content-Type": types[ext] || "application/octet-stream" };
    for (const rule of rules) {
      if (matchRule(url.pathname, rule.pattern)) Object.assign(headers, rule.headers);
    }
    // This preview is HTTP. Drop the production upgrade so CSS and JS still load.
    if (headers["Content-Security-Policy"]) {
      headers["Content-Security-Policy"] = headers["Content-Security-Policy"]
        .replace(/;\s*upgrade-insecure-requests/, "");
    }
    res.writeHead(200, headers);
    res.end(body);
  } catch {
    try {
      const body = await readFile(path.join(root, "404.html"));
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      res.end(body);
    } catch {
      res.writeHead(404);
      res.end("Not found");
    }
  }
}).listen(port, "127.0.0.1", () => {
  console.log(`http://127.0.0.1:${port}`);
});
