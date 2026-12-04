/**
 * Screenshot the Decorator Edinburgh concept and bake solid redaction
 * over the phone number, EH7 text, logo and floating call button.
 * Unredacted frames are written only under /tmp and never into the repo.
 */
import puppeteer from "puppeteer-core";
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const URL = "https://decorator-edinburgh-concept.netlify.app/";
const OUT = path.resolve("public/img/work");
const TMP = "/tmp/decorator-shots";
const CHROME = "/usr/local/bin/google-chrome";

const COLLECT = () => {
  const rects = [];
  const seen = new Set();
  const add = (el, pad = 10) => {
    if (!el || seen.has(el)) return;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return;
    const style = getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) return;
    seen.add(el);
    const sx = window.scrollX;
    const sy = window.scrollY;
    rects.push({
      x: r.x + sx - pad,
      y: r.y + sy - pad,
      w: r.width + pad * 2,
      h: r.height + pad * 2,
      why: (el.innerText || el.getAttribute("aria-label") || el.tagName || "").slice(0, 40),
    });
  };

  const sensitive = (el) => {
    const text = (el.innerText || "").replace(/\s+/g, " ").trim();
    if (!text || text.length > 80) return false;
    return /^EH\s*7$/i.test(text) || /07546|673910/.test(text);
  };
  document.querySelectorAll("img").forEach((img) => {
    const key = `${img.alt || ""} ${img.getAttribute("src") || ""}`;
    if (/logo/i.test(key)) add(img, 14);
  });
  document.querySelectorAll(".brand span, .fab, a[href^='tel:']").forEach((el) => add(el, 12));
  document.querySelectorAll("b, a, span, em").forEach((el) => {
    if (!sensitive(el)) return;
    if ([...el.children].some((child) => sensitive(child))) return;
    add(el, 8);
  });
  document.querySelectorAll("input, textarea").forEach((el) => {
    const ph = `${el.placeholder || ""} ${el.getAttribute("aria-label") || ""}`;
    if (/EH7|07546|673910/i.test(ph)) add(el, 8);
  });
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const sx = window.scrollX;
  const sy = window.scrollY;
  let node;
  while ((node = walker.nextNode())) {
    const value = node.nodeValue || "";
    const re = /EH\s*7/gi;
    let match;
    while ((match = re.exec(value))) {
      const range = document.createRange();
      range.setStart(node, match.index);
      range.setEnd(node, match.index + match[0].length);
      for (const r of range.getClientRects()) {
        if (r.width < 1 || r.height < 1) continue;
        rects.push({
          x: r.x + sx - 8,
          y: r.y + sy - 5,
          w: r.width + 16,
          h: r.height + 10,
          why: "EH7-text",
        });
      }
    }
  }
  return rects;
};

async function redact(pngBuffer, rects, scale) {
  if (!rects.length) return pngBuffer;
  const meta = await sharp(pngBuffer).metadata();
  const overlays = rects.map((r) => {
    const left = Math.max(0, Math.floor(r.x * scale));
    const top = Math.max(0, Math.floor(r.y * scale));
    const width = Math.max(1, Math.ceil(r.w * scale));
    const height = Math.max(1, Math.ceil(r.h * scale));
    const w = Math.min(width, meta.width - left);
    const h = Math.min(height, meta.height - top);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" rx="4" fill="#141318"/></svg>`;
    return { input: Buffer.from(svg), left, top };
  }).filter((o) => o.left < meta.width && o.top < meta.height);
  return sharp(pngBuffer).composite(overlays).png().toBuffer();
}

async function shoot(page, name, { clip, fullPage = false } = {}) {
  const scale = await page.evaluate(() => window.devicePixelRatio || 1);
  const rects = await page.evaluate(COLLECT);
  const raw = await page.screenshot({
    type: "png",
    fullPage,
    clip,
    captureBeyondViewport: true,
  });
  const localRects = clip
    ? rects
        .map((r) => ({ ...r, x: r.x - clip.x, y: r.y - clip.y }))
        .filter((r) => r.x + r.w > 0 && r.y + r.h > 0 && r.x < clip.width && r.y < clip.height)
    : rects;
  const redacted = await redact(raw, localRects, scale);
  await writeFile(path.join(TMP, `${name}.png`), redacted);
  return { redacted, rects: localRects.length, scale, labels: localRects.map((r) => r.why).filter(Boolean) };
}

async function advanceQuote(page) {
  await page.evaluate(() => {
    const box = document.querySelector("input[name=job]");
    if (box) box.checked = true;
    for (let i = 0; i < 3; i += 1) {
      document.querySelector(".step:not([hidden]) [data-next]")?.click();
    }
  });
  await new Promise((r) => setTimeout(r, 300));
}

async function runViewport(browser, { name, width, height, shots }) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.setUserAgent(
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  );
  await page.goto(URL, { waitUntil: "networkidle2", timeout: 60000 });
  await page.evaluate(() => document.getElementById("finishWall")?.click());
  await page.evaluate(async () => {
    const height = document.body.scrollHeight;
    for (let y = 0; y < height; y += 700) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 120));
    }
    window.scrollTo(0, 0);
  });
  await new Promise((r) => setTimeout(r, 400));
  for (const shot of shots) {
    if (shot.prepare) await shot.prepare(page);
    await new Promise((r) => setTimeout(r, 250));
    const clip = shot.clip
      ? shot.clip
      : await page.evaluate((sel, maxH, viewW) => {
          const el = document.querySelector(sel);
          const r = el.getBoundingClientRect();
          const y = Math.max(0, Math.floor(r.top + window.scrollY - 8));
          const height = Math.min(maxH, Math.max(420, Math.ceil(r.height + 16)));
          return { x: 0, y, width: viewW, height };
        }, shot.selector, shot.maxH || 1100, width);
    const result = await shoot(page, `${name}-${shot.id}`, { clip });
    console.log(`${name}-${shot.id}: redacted ${result.rects} regions`, result.labels);
  }
  await page.close();
}

await mkdir(OUT, { recursive: true });
await mkdir(TMP, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars"],
});

await runViewport(browser, {
  name: "desktop",
  width: 1440,
  height: 1000,
  shots: [
    { id: "hero", clip: { x: 0, y: 0, width: 1440, height: 1180 } },
    { id: "jobs", selector: "#work" },
    { id: "finish", selector: "#finish" },
    { id: "quote", selector: "#quote", prepare: advanceQuote, maxH: 1200 },
    { id: "footer", selector: "footer", maxH: 900 },
  ],
});

await runViewport(browser, {
  name: "mobile",
  width: 390,
  height: 844,
  shots: [
    { id: "hero", clip: { x: 0, y: 0, width: 390, height: 1280 } },
    { id: "jobs", selector: "#work" },
    { id: "finish", selector: "#finish" },
    { id: "quote", selector: "#quote", prepare: advanceQuote, maxH: 1680 },
    { id: "footer", selector: "footer", maxH: 1100 },
  ],
});

await browser.close();

const files = [
  "desktop-hero",
  "desktop-jobs",
  "desktop-finish",
  "desktop-quote",
  "desktop-footer",
  "mobile-hero",
  "mobile-jobs",
  "mobile-finish",
  "mobile-quote",
  "mobile-footer",
];

for (const name of files) {
  const input = path.join(TMP, `${name}.png`);
  const image = sharp(input);
  const meta = await image.metadata();
  const wide = Math.min(meta.width, 1440);
  await sharp(input)
    .resize({ width: wide, withoutEnlargement: true })
    .webp({ quality: 76 })
    .toFile(path.join(OUT, `${name}.webp`));
  await sharp(input)
    .resize({ width: Math.min(wide, 960), withoutEnlargement: true })
    .webp({ quality: 72 })
    .toFile(path.join(OUT, `${name}-960.webp`));
  await sharp(input)
    .resize({ width: wide, withoutEnlargement: true })
    .avif({ quality: 48 })
    .toFile(path.join(OUT, `${name}.avif`));
  await sharp(input)
    .resize({ width: Math.min(wide, 960), withoutEnlargement: true })
    .avif({ quality: 45 })
    .toFile(path.join(OUT, `${name}-960.avif`));
  console.log("wrote", name, meta.width, meta.height);
}
