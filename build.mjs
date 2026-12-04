import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import * as esbuild from "esbuild";
import { jsonLdText, renderAll } from "./src/render.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, "dist");
const fontPkg = path.join(root, "node_modules/@fontsource");

const fonts = [
  ["inter/files/inter-latin-400-normal.woff2", "inter-latin-400.woff2"],
  ["inter/files/inter-latin-500-normal.woff2", "inter-latin-500.woff2"],
  ["inter/files/inter-latin-600-normal.woff2", "inter-latin-600.woff2"],
  ["space-grotesk/files/space-grotesk-latin-500-normal.woff2", "space-grotesk-latin-500.woff2"],
  ["space-grotesk/files/space-grotesk-latin-600-normal.woff2", "space-grotesk-latin-600.woff2"],
  ["space-grotesk/files/space-grotesk-latin-700-normal.woff2", "space-grotesk-latin-700.woff2"],
];

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(path.join(root, "public"), dist, { recursive: true });

await mkdir(path.join(dist, "fonts"), { recursive: true });
await Promise.all(
  fonts.map(([from, to]) => cp(path.join(fontPkg, from), path.join(dist, "fonts", to))),
);

const armySrc = path.join(root, "img/daryl-army.jpg");
const armyMeta = await sharp(armySrc).metadata();
const armyWidth = Math.min(armyMeta.width || 880, 880);
const army = sharp(armySrc).rotate().resize({ width: armyWidth, withoutEnlargement: true });
await army.clone().avif({ quality: 48 }).toFile(path.join(dist, "img/daryl-army.avif"));
await army.clone().webp({ quality: 76 }).toFile(path.join(dist, "img/daryl-army.webp"));
await army.clone().jpeg({ quality: 78, mozjpeg: true }).toFile(path.join(dist, "img/daryl-army.jpg"));
const armyOut = await sharp(path.join(dist, "img/daryl-army.jpg")).metadata();

const og = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#08112A"/>
  <g fill="#243864">
    ${Array.from({ length: 18 }, (_, y) =>
      Array.from({ length: 36 }, (_, x) => `<circle cx="${40 + x * 34}" cy="${36 + y * 34}" r="1.3"/>`).join(""),
    ).join("")}
  </g>
  <path d="M78 168 V78 H168" fill="none" stroke="#F4F3EF" stroke-width="10"/>
  <path d="M118 112 L176 140 L152 148 L166 176 L154 182 L140 154 L118 172 Z" fill="#FF5A1F" stroke="#F4F3EF" stroke-width="3"/>
  <text x="210" y="128" fill="#F4F3EF" font-family="Arial, sans-serif" font-size="42" font-weight="700" letter-spacing="6">CORNER</text>
  <text x="210" y="162" fill="#C5D2EA" font-family="Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="8">DIGITAL</text>
  <text x="78" y="300" fill="#F4F3EF" font-family="Arial, sans-serif" font-size="68" font-weight="700">Websites for independent</text>
  <text x="78" y="382" fill="#FF8A5C" font-family="Arial, sans-serif" font-size="68" font-weight="700">shops in Edinburgh.</text>
  <text x="78" y="470" fill="#C5D2EA" font-family="Arial, sans-serif" font-size="30">A free mock-up before you pay a penny.</text>
  <rect x="78" y="510" width="86" height="8" fill="#FF5A1F"/>
</svg>`;
await sharp(Buffer.from(og)).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(dist, "img/og-image.jpg"));

const touch = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 68 68">
  <rect width="68" height="68" fill="#08112A"/>
  <path d="M12 54 V14 H54" fill="none" stroke="#F4F3EF" stroke-width="6"/>
  <path d="M24 22 L46 33 L36 36 L42 47 L37 49 L32 39 L24 46 Z" fill="#FF5A1F"/>
</svg>`;
await sharp(Buffer.from(touch)).png().toFile(path.join(dist, "img/apple-touch.png"));

const css = await readFile(path.join(root, "src/css/site.css"), "utf8");
const cssOut = await esbuild.transform(css, { loader: "css", minify: true });
await mkdir(path.join(dist, "assets"), { recursive: true });
await writeFile(path.join(dist, "assets/site.css"), cssOut.code);

await esbuild.build({
  entryPoints: [path.join(root, "src/js/main.js")],
  bundle: true,
  format: "esm",
  minify: true,
  target: "es2020",
  outfile: path.join(dist, "assets/main.js"),
});
await esbuild.build({
  entryPoints: [path.join(root, "src/js/hero3d.js")],
  bundle: true,
  format: "esm",
  minify: true,
  target: "es2020",
  outfile: path.join(dist, "assets/hero3d.js"),
});

const assets = {
  mainJs: "/assets/main.js",
  heroJs: "/assets/hero3d.js",
  army: { width: armyOut.width, height: armyOut.height },
};
const rendered = renderAll(assets);
await Promise.all(
  rendered.map(async (page) => {
    const file = path.join(dist, page.file);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, page.html);
  }),
);

const hash = createHash("sha256").update(jsonLdText, "utf8").digest("base64");
const csp = [
  "default-src 'self'",
  `script-src 'self' 'sha256-${hash}'`,
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "worker-src 'self' blob:",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const headers = `/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: accelerometer=(), camera=(), geolocation=(), gyroscope=(), microphone=(), payment=(), usb=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  Content-Security-Policy: ${csp}
  Cross-Origin-Opener-Policy: same-origin
  X-XSS-Protection: 0

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/fonts/*
  Cache-Control: public, max-age=31536000, immutable

/img/*
  Cache-Control: public, max-age=2592000

/thank-you
  X-Robots-Tag: noindex

/thank-you/
  X-Robots-Tag: noindex

/thank-you/index.html
  X-Robots-Tag: noindex
`;
await writeFile(path.join(dist, "_headers"), headers);

const urls = rendered.filter((page) => page.index !== false);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (page) => `  <url>
    <loc>https://cornerdigital.xyz${page.path}</loc>
    <lastmod>2026-12-04</lastmod>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
await writeFile(path.join(dist, "sitemap.xml"), sitemap);

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (entry.name.endsWith(".html")) files.push(full);
  }
  return files;
}
const htmlFiles = await walk(dist);
const banned = /worldwide|further afield/i;
for (const file of htmlFiles) {
  const text = await readFile(file, "utf8");
  if (banned.test(text)) throw new Error(`Banned phrase in ${file}`);
  if (!text.includes('data-netlify="true"') && file.endsWith(`${path.sep}contact${path.sep}index.html`)) {
    throw new Error("Contact form is missing data-netlify");
  }
}
const contact = await readFile(path.join(dist, "contact/index.html"), "utf8");
for (const needle of [
  'name="enquiry"',
  'data-netlify="true"',
  'data-netlify-honeypot="bot-field"',
  'name="form-name"',
  'action="/thank-you/"',
  'href="/privacy/"',
]) {
  if (!contact.includes(needle)) throw new Error(`Enquiry form missing ${needle}`);
}

console.log(`Built ${htmlFiles.length} pages. JSON-LD sha256 ${hash.slice(0, 12)}…`);
