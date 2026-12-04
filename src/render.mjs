const SITE = "https://cornerdigital.xyz";
const HOME_TITLE = "Edinburgh Web Designer for Independent Shops";
const HOME_DESC =
  "Corner Digital builds clean, mobile-friendly websites for independent shops in Edinburgh. See a free mock-up of your new site before you pay a penny.";
const PHONE_DISPLAY = "+44 7544 762913";
const PHONE_TEL = "+447544762913";
const WA = "https://wa.me/447544762913?text=Hi%20Daryl%2C%20I%27d%20like%20a%20free%20website%20mock-up";

export const pricing = {
  confirmedMin: 250,
  confirmedMax: 1000,
  tiers: [
    {
      id: "tier-1",
      name: "Essentials",
      summary: "A draft name for the first tier. The price and every line below still need confirming.",
      includes: [
        { text: "A one-page mobile-friendly website", status: "placeholder" },
        { text: "Services, hours and how to get in touch", status: "placeholder" },
        { text: "Tap to call and directions", status: "placeholder" },
      ],
    },
    {
      id: "tier-2",
      name: "Shopfront",
      summary: "A draft name for the middle tier. The price and every line below still need confirming.",
      includes: [
        { text: "Extra pages for services, gallery and contact", status: "placeholder" },
        { text: "Space for your Google reviews", status: "placeholder" },
        { text: "A simple quote form", status: "placeholder" },
      ],
    },
    {
      id: "tier-3",
      name: "Studio",
      summary: "The top of the range. Online bookings and 3D imaging are confirmed. The price, the name and any other line are not.",
      includes: [
        { text: "Online bookings", status: "confirmed" },
        { text: "3D imaging", status: "confirmed" },
        { text: "The wider page set from the other tiers", status: "placeholder" },
      ],
    },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Corner Digital",
  url: `${SITE}/`,
  telephone: PHONE_DISPLAY,
  description: HOME_DESC,
  areaServed: { "@type": "City", name: "Edinburgh" },
  founder: { "@type": "Person", name: "Daryl Lawrie" },
  serviceType: "Web design",
  image: `${SITE}/img/og-image.jpg`,
};

export const jsonLdText = JSON.stringify(jsonLd);

const NAV = [
  ["Work", "/work/"],
  ["Services", "/services/"],
  ["Pricing", "/pricing/"],
  ["How it works", "/how-it-works/"],
  ["About", "/about/"],
  ["Contact", "/contact/"],
];

const esc = (value) =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[char]));

function mark() {
  return `<svg class="mark" viewBox="0 0 68 68" aria-hidden="true"><path d="M6 62 V6 H62" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="square"/><path d="M22 20 L50 34 L37 38 L44 52 L38 55 L31 41 L22 50 Z" fill="#FF5A1F" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>`;
}

function waIcon() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.2-.4.7-1.3a.4.4 0 000-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.1.6a2.7 2.7 0 001.8-1.2 2.2 2.2 0 00.1-1.2c-.1-.1-.2-.2-.4-.3z"/></svg>`;
}

const shots = [
  { file: "desktop-hero", w: 1440, h: 1180, wide: true, alt: "Concept homepage hero. The logo and phone button are covered.", caption: "Hero, desktop. The logo and the phone button are covered." },
  { file: "mobile-hero", w: 390, h: 1280, wide: false, alt: "Concept homepage on a phone. The logo, phone button and location line are covered.", caption: "Hero, mobile. The logo, phone button and location line are covered." },
  { file: "desktop-jobs", w: 1440, h: 947, wide: true, alt: "Recent jobs shown as a row of flip cards on the concept site.", caption: "Recent jobs, as flip cards." },
  { file: "desktop-finish", w: 1440, h: 986, wide: true, alt: "Finish lab on the concept site, with a painted door and sheen options.", caption: "Finish lab: matt, eggshell, satin and gloss on a painted door." },
  { file: "desktop-quote", w: 1440, h: 919, wide: true, alt: "Quote wizard on the concept site. The phone number and postcode field are covered.", caption: "Quote wizard. The phone number and the postcode field are covered." },
  { file: "mobile-quote", w: 390, h: 1056, wide: false, alt: "Quote wizard on a phone. The phone number and postcode field are covered.", caption: "Quote wizard on a phone, with the same details covered." },
  { file: "desktop-footer", w: 1440, h: 423, wide: true, alt: "Concept site footer. The logo, phone number and location line are covered.", caption: "Footer. The logo, phone number and location line are covered." },
];

function picture(shot) {
  const src = `/img/work/${shot.file}`;
  const sizes = "(min-width: 800px) 42rem, 100vw";
  const avif = shot.wide
    ? `<source type="image/avif" srcset="${src}-960.avif 960w, ${src}.avif ${shot.w}w" sizes="${sizes}">`
    : `<source type="image/avif" srcset="${src}.avif">`;
  const webp = shot.wide
    ? `<source type="image/webp" srcset="${src}-960.webp 960w, ${src}.webp ${shot.w}w" sizes="${sizes}">`
    : `<source type="image/webp" srcset="${src}.webp">`;
  return `<picture>${avif}${webp}<img class="shot" src="${src}.webp" width="${shot.w}" height="${shot.h}" alt="${esc(shot.alt)}" loading="lazy" decoding="async"></picture>`;
}

function layout({ path, title, description, robots, main, assets }) {
  const canonical = `${SITE}${path}`;
  const ogTitle = path === "/" ? HOME_TITLE : title;
  const ogDesc = path === "/" ? HOME_DESC : description;
  const nav = NAV.map(
    ([label, href]) =>
      `<a href="${href}"${href === path ? ' aria-current="page"' : ""}>${label}</a>`,
  ).join("");
  const footerNav = NAV.map(([label, href]) => `<a href="${href}">${label}</a>`).join("");
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${robots ? `<meta name="robots" content="${robots}">` : ""}
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Corner Digital">
<meta property="og:locale" content="en_GB">
<meta property="og:url" content="${canonical}">
<meta property="og:title" content="${esc(ogTitle)}">
<meta property="og:description" content="${esc(ogDesc)}">
<meta property="og:image" content="${SITE}/img/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Corner Digital — websites for independent shops in Edinburgh">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(ogTitle)}">
<meta name="twitter:description" content="${esc(ogDesc)}">
<meta name="twitter:image" content="${SITE}/img/og-image.jpg">
<meta name="twitter:image:alt" content="Corner Digital — websites for independent shops in Edinburgh">
<meta name="theme-color" content="#08112A">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/img/apple-touch.png">
<link rel="preload" href="/fonts/space-grotesk-latin-600.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/inter-latin-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
<script type="application/ld+json">${jsonLdText}</script>
${
  path === "/"
    ? `<!--
  TODO: add a sameAs URL for the public Google Business Profile / Google Maps
  listing once that URL is confirmed. Do not guess it. When you have it, add
  this property to the JSON object above (comma after "image" first):

  "sameAs": [
    "https://REPLACE-WITH-CONFIRMED-GOOGLE-BUSINESS-PROFILE-OR-MAPS-URL"
  ]
-->`
    : ""
}
</head>
<body>
<a class="skip" href="#content">Skip to content</a>
<header class="site-header">
  <div class="wrap nav-bar">
    <a class="brand" href="/" aria-label="Corner Digital home">${mark()}<span><b>CORNER</b><small>DIGITAL</small></span></a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav id="site-nav" class="site-nav" data-open="false" aria-label="Main">${nav}</nav>
    <a class="btn btn-primary nav-cta" href="/contact/#enquiry">Free mock-up</a>
  </div>
</header>
<main id="content">
${main}
</main>
<footer class="site-footer">
  <div class="wrap">
    <div>
      <a class="brand" href="/">${mark()}<span><b>CORNER</b><small>DIGITAL</small></span></a>
      <p>© 2026 Corner Digital · Daryl Lawrie · Veteran-owned web design for independent shops in Edinburgh · <a href="tel:${PHONE_TEL}">${PHONE_DISPLAY}</a></p>
    </div>
    <nav aria-label="Footer">${footerNav}<a href="/privacy/">Privacy</a></nav>
  </div>
</footer>
<script type="module" src="${assets.mainJs}"></script>
</body>
</html>`;
}

function steps() {
  return `<ol class="steps">
    <li class="reveal"><b>1</b><h3>Free mock-up</h3><p>I look at how your business shows up online today and design a mock-up of your new site, with your real details, hours and reviews.</p><p class="ex">Ready within 48 hours</p></li>
    <li class="reveal"><b>2</b><h3>Make it yours</h3><p>We go through it together. Tell me what to change, from colours to wording, and send over your photos and price list.</p><p class="ex">As many tweaks as you need</p></li>
    <li class="reveal"><b>3</b><h3>Go live</h3><p>Your site goes live on your own web address. I'll show you how to update prices and hours yourself, or I can do it for you.</p><p class="ex">Linked to your Google listing</p></li>
  </ol>`;
}

function calculator() {
  return `<div class="panel" data-calculator>
    <div class="slider"><label for="c-visits">People who find you on Google each month <output data-out-visits for="c-visits">300</output></label><input id="c-visits" data-visits type="range" min="50" max="3000" step="50" value="300"></div>
    <div class="slider"><label for="c-look">How many look for a website first <output data-out-look for="c-look">30%</output></label><input id="c-look" data-look type="range" min="5" max="70" step="5" value="30"></div>
    <div class="slider"><label for="c-spend">What an average customer spends <output data-out-spend for="c-spend">£30</output></label><input id="c-spend" data-spend type="range" min="10" max="500" step="10" value="30"></div>
    <div class="result" aria-live="polite"><p class="result-count"><strong data-count>18</strong><span data-noun>enquiries a month</span></p><p>could be slipping away because there's no website to convince them.</p><p class="worth" data-value>≈ £540 a month</p><p class="fine">A rough estimate, not a promise: it assumes 1 in 5 of the people who look for a website would get in touch if they found a good one.</p></div>
  </div>`;
}

function tiers() {
  const cards = pricing.tiers
    .map(
      (tier) => `<article class="tier" id="${tier.id}">
        <p class="tag">Placeholder</p>
        <h3>${esc(tier.name)}</h3>
        <p class="price">To confirm</p>
        <p>${esc(tier.summary)}</p>
        <ul>${tier.includes
          .map(
            (item) =>
              `<li><span class="tag ${item.status === "confirmed" ? "ok" : ""}">${item.status === "confirmed" ? "Confirmed" : "To confirm"}</span><span>${esc(item.text)}</span></li>`,
          )
          .join("")}</ul>
      </article>`,
    )
    .join("");
  return `<div class="range-note">
      <p class="eyebrow"><i></i>Confirmed range</p>
      <strong>£${pricing.confirmedMin} to £${pricing.confirmedMax.toLocaleString("en-GB")}</strong>
      <p>Packages run from £250 to £1,000. Online bookings and 3D imaging sit at the top end. The three tiers are a layout to confirm: each name, each price, and every line marked “To confirm” is a placeholder.</p>
    </div>
    <div class="tier-grid">${cards}</div>`;
}

function offer() {
  return `<div class="offer-grid">
    <article class="offer hot reveal">
      <h3>Your mock-up in 48 hours. Free.</h3>
      <p>Send me your business name. Within 48 hours you'll have a link to a mock-up of your new site, built with your real details, reviews and photos.</p>
      <ul><li>No cost and no contract to see it</li><li>No hard sell: love it or walk away</li><li>Tweaks until it feels like yours</li></ul>
      <p class="cta-row"><a class="btn btn-dark" href="/contact/#enquiry">Claim my free mock-up</a></p>
    </article>
    <article class="offer plain reveal">
      <p class="eyebrow"><i></i>Founding clients</p>
      <h3>5 founding client spots</h3>
      <p>I'm building my portfolio, so my first five clients get extra help to make their launch a success.</p>
      <div class="slots" aria-hidden="true"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span></div>
      <ul class="perks"><li>A simple logo, if you need one</li><li>3 months of free updates after launch</li><li>Help setting up your Google listing</li></ul>
      <a class="btn btn-primary" href="/contact/#enquiry">Grab a founding spot</a>
      <p class="vetline"><b>Veteran-owned.</b> Ex-forces yourself? You get 10% off, from one veteran to another.</p>
    </article>
  </div>`;
}

function enquiryForm() {
  return `<form class="panel" id="enquiry" method="POST" action="/thank-you/" name="enquiry" data-netlify="true" data-netlify-honeypot="bot-field">
    <input type="hidden" name="form-name" value="enquiry">
    <p class="hp" hidden><label>Leave this empty <input name="bot-field"></label></p>
    <h2>Ask for a free mock-up</h2>
    <div class="field"><label for="f-name">Your name</label><input id="f-name" name="name" autocomplete="name" required></div>
    <div class="field"><label for="f-biz">Business name</label><input id="f-biz" name="business" autocomplete="organization" required></div>
    <div class="field"><label for="f-contact">Phone or email</label><input id="f-contact" name="contact" autocomplete="on" required></div>
    <div class="field"><label for="f-ref">Referred by someone? (optional)</label><input id="f-ref" name="referred_by" autocomplete="off"></div>
    <div class="field"><label for="f-msg">Anything else? (optional)</label><textarea id="f-msg" name="message" rows="4"></textarea></div>
    <div class="field consent"><input id="f-privacy" name="privacy" type="checkbox" value="agreed" required><label for="f-privacy">I agree to Corner Digital storing this enquiry so you can reply. See the <a href="/privacy/">privacy policy</a>.</label></div>
    <button class="btn btn-primary" type="submit">Send enquiry</button>
  </form>`;
}

function phonePanel() {
  return `<div class="panel">
    <h2>Call or text Daryl</h2>
    <a class="phone" href="tel:${PHONE_TEL}">${PHONE_DISPLAY}</a>
    <div class="actions">
      <a class="btn btn-wa" href="${WA}" target="_blank" rel="noopener">${waIcon()}WhatsApp</a>
      <a class="btn btn-primary" href="tel:${PHONE_TEL}">Call now</a>
      <a class="btn btn-line" href="sms:${PHONE_TEL}">Text me</a>
      <button class="btn btn-line" type="button" data-copy-phone="${PHONE_DISPLAY}">Copy number</button>
    </div>
    <p class="quiet" data-copy-note aria-live="polite"></p>
    <ul class="ticks"><li>Free mock-up, no obligation</li><li>Based in Edinburgh, working with independent shops</li><li>Barbers, cafés, groomers, salons &amp; trades</li></ul>
    <p class="fine">I usually reply the same day.</p>
  </div>`;
}

function laptopPoster(modulePath) {
  return `<div class="hero-visual" data-hero data-module="${modulePath}">
    <p class="visually-hidden">Illustration of a laptop. On a larger screen, a short animation builds an example website on the display, then rests. If motion is reduced, or on a small screen, a still is shown instead.</p>
    <div class="laptop" aria-hidden="true">
      <div class="lid"><div class="screen">
        <div class="bar">${mark()}<span>CORNER</span></div>
        <p class="title">Websites for Edinburgh shops.</p>
        <p class="sub">Free mock-up in 48 hours.</p>
        <div class="actions"><span>Free mock-up</span><span>Call</span></div>
        <div class="cards"><span>Phones first</span><span>You own it</span><span>One person</span></div>
      </div></div>
      <div class="deck"></div>
    </div>
  </div>`;
}

function home(assets) {
  return `<section class="hero" id="top">
    <div class="wrap hero-grid">
      <div>
        <p class="eyebrow"><i></i>Web design for independent shops · Edinburgh</p>
        <h1>Websites for Edinburgh shops on <span class="corner">your corner.</span></h1>
        <p class="lede">I build clean, mobile-friendly websites for independent barbers, cafés, groomers, salons and trades in Edinburgh. Before you pay a penny, I'll show you a free mock-up of what your new site could look like.</p>
        <div class="cta-row">
          <a class="btn btn-primary" href="/contact/#enquiry">Get your free mock-up in 48 hours</a>
          <a class="btn btn-line" href="#missed">How many customers am I missing?</a>
        </div>
        <div class="pills">
          <span class="pill"><b>●</b> Free mock-up in 48 hours</span>
          <span class="pill"><b>✓</b> Love it or walk away</span>
          <span class="pill vet"><b>★</b> Veteran-owned</span>
        </div>
      </div>
      ${laptopPoster(assets.heroJs)}
    </div>
  </section>
  <div class="band"><div class="wrap"><small>BUILT FOR</small><ul><li>Barbers</li><li>Cafés</li><li>Groomers</li><li>Salons</li><li>Trades</li><li>Local shops</li></ul></div></div>
  <section id="missed"><div class="wrap split">
    <div class="copy">
      <p class="eyebrow"><i></i>Missed customers calculator</p>
      <h2>How many customers are you <em>missing?</em></h2>
      <p>Plenty of people find a business on Google, look for a website to check prices, photos or opening hours, and move on when there isn't one. Move the sliders to see what that could mean for you.</p>
      <p class="cta-row"><a class="btn btn-primary" href="/contact/#enquiry">Stop losing them: get a free mock-up</a></p>
    </div>
    ${calculator()}
  </div></section>
  <section id="how"><div class="wrap">
    <div class="section-head"><p class="eyebrow"><i></i>How it works</p><h2>From first chat to <em>live website.</em></h2><p>No jargon and no big upfront bill. You see your site before you decide anything.</p></div>
    ${steps()}
    <p class="cta-row"><a class="btn btn-line" href="/how-it-works/">The full walk-through</a></p>
  </div></section>
  <section id="offer"><div class="wrap">
    <div class="section-head"><p class="eyebrow"><i></i>The offer</p><h2>All the risk is <em>mine.</em></h2><p>You see your new website before you spend a penny. If you don't love it, you walk away. Simple as that.</p></div>
    ${offer()}
  </div></section>
  <section><div class="wrap split">
    <article class="work-card">
      <p class="tag">Concept build</p>
      <h3>Decorator Edinburgh</h3>
      <p>A concept site for a painter and decorator with more than 17 years' experience: a paint-the-wall hero, recent-jobs flip cards, a finish lab and a quote wizard. Phone number, logo and location details are covered in the screenshots.</p>
      <p class="cta-row"><a class="btn btn-primary" href="/work/decorator-edinburgh/">View the concept</a></p>
    </article>
    <div class="copy">
      <p class="eyebrow"><i></i>Work</p>
      <h2>The first piece in the <em>portfolio.</em></h2>
      <p>It's a concept build, not a launched client site, and not a set of results. There are no invented testimonials here.</p>
      <p class="cta-row"><a class="btn btn-line" href="/work/">All work</a></p>
    </div>
  </div></section>
  <section><div class="wrap">
    <div class="section-head"><p class="eyebrow"><i></i>Why work with me</p><h2>A website that brings customers <em>through the door.</em></h2><p>Most people find local businesses on their phone. Your site should make it easy to call, book or find you in seconds.</p></div>
    <div class="cards four">
      <article class="reveal"><h3>Built for phones first</h3><p>Big tap-to-call buttons, directions and opening hours right where customers look for them.</p></article>
      <article class="reveal"><h3>You own it</h3><p>Your web address and your site belong to you. No being locked in or paying every time you want a small change.</p></article>
      <article class="reveal"><h3>Show off your reviews</h3><p>Your best Google reviews front and centre, so new customers trust you before they walk in.</p></article>
      <article class="reveal"><h3>One person to deal with</h3><p>You talk to me from start to finish. No account managers and no waiting on a ticket system.</p></article>
    </div>
  </div></section>
  <section id="about"><div class="wrap about-grid">
    <figure class="photo">
      <picture>
        <source type="image/avif" srcset="/img/daryl-army.avif">
        <source type="image/webp" srcset="/img/daryl-army.webp">
        <img src="/img/daryl-army.jpg" width="${assets.army.width}" height="${assets.army.height}" alt="Daryl Lawrie in uniform with the Royal Regiment of Scotland" loading="lazy" decoding="async">
      </picture>
      <figcaption>EX-FORCES · FOUNDER</figcaption>
    </figure>
    <div>
      <p class="eyebrow"><i></i>About</p>
      <h2>Hi, I'm <em>Daryl.</em></h2>
      <p class="lede">I started Corner Digital because so many great local businesses in Edinburgh are hidden online. They have loyal customers and five-star reviews, but no proper website, so new customers struggle to find them.</p>
      <p class="cta-row"><a class="btn btn-line" href="/about/">More about Daryl</a></p>
    </div>
  </div></section>
  <section id="contact"><div class="wrap contact-grid">
    ${phonePanel()}
    <div class="panel">
      <p class="eyebrow"><i></i>Enquiry</p>
      <h2>Let's get your business <em>online.</em></h2>
      <p>Call, text or send the form. I usually reply the same day.</p>
      <p class="cta-row"><a class="btn btn-primary" href="/contact/#enquiry">Send an enquiry</a></p>
    </div>
  </div></section>`;
}

function workPage() {
  return `<section><div class="wrap">
    <div class="section-head"><p class="eyebrow"><i></i>Work</p><h1>Selected work.</h1><p>One concept build so far. No invented clients, quotes or results.</p></div>
    <article class="work-card">
      <p class="tag">Concept build</p>
      <h2>Decorator Edinburgh</h2>
      <p>A painter and decorator with more than 17 years' experience. The concept includes an interactive paint-the-wall hero, recent-jobs flip cards, a finish lab and a quote wizard.</p>
      <p class="cta-row"><a class="btn btn-primary" href="/work/decorator-edinburgh/">Open the case study</a></p>
    </article>
  </div></section>`;
}

function caseStudy() {
  const figures = shots
    .map(
      (shot) =>
        `<figure class="figure">${picture(shot)}<figcaption>${esc(shot.caption)}</figcaption></figure>`,
    )
    .join("");
  return `<section><div class="wrap prose">
    <p class="tag">Concept build</p>
    <h1>Decorator Edinburgh</h1>
    <p class="lede">A concept website built by Corner Digital for a painter and decorator with more than 17 years' experience. It is not a live client site, and these screenshots are not a promise of rankings or enquiries.</p>
    <p>The pieces in the concept:</p>
    <ul>
      <li>An interactive paint-the-wall hero</li>
      <li>Recent jobs as flip cards</li>
      <li>A finish lab for comparing sheen</li>
      <li>A quote wizard</li>
    </ul>
    <p>The phone number, the floating call button, the location line and the Decorator Edinburgh logo are covered in every screenshot. This page does not link to the concept or to a Google listing.</p>
  </div>
  <div class="wrap case-grid">${figures}</div>
  <div class="wrap"><p class="cta-row"><a class="btn btn-primary" href="/contact/#enquiry">Ask for your own mock-up</a></p></div>
  </section>`;
}

function servicesPage() {
  return `<section><div class="wrap">
    <div class="section-head"><p class="eyebrow"><i></i>Services</p><h1>Websites for independent shops in Edinburgh.</h1><p>Clean, mobile-friendly sites for barbers, cafés, groomers, salons and trades. You see a free mock-up, with your real details, before you pay a penny.</p></div>
    <div class="cards">
      <article><h2>The website</h2><p>Built for phones first: tap to call, directions and opening hours where customers look for them. You own the site and the web address. No lock-in.</p></article>
      <article><h2>Free mock-up</h2><p>Within 48 hours you'll have a link to a mock-up using your real details, reviews and photos. Love it or walk away. Tweaks until it feels like yours.</p></article>
      <article><h2>One person</h2><p>You talk to Daryl from start to finish. No account managers and no ticket queue. I usually reply the same day.</p></article>
    </div>
  </div></section>
  <section><div class="wrap split">
    <div>
      <p class="eyebrow"><i></i>Top of the range</p>
      <h2>Online bookings and <em>3D imaging.</em></h2>
      <p>Both sit at the top end of the £250 to £1,000 range. They are confirmed as part of that top end. What else is bundled with them is still marked as a placeholder on the pricing page.</p>
    </div>
    <div class="cards">
      <article><h3>Online bookings</h3><p>A way for customers to book from the site, rather than only calling. The exact booking setup is part of the top tier, and the surrounding inclusions are still to confirm.</p></article>
      <article><h3>3D imaging</h3><p>A simple three-dimensional view on the site, for a shop that wants more than flat photos. There is no second 3D scene on this page. The scope of a client 3D piece is still to confirm with Daryl.</p></article>
    </div>
  </div></section>`;
}

function pricingPage() {
  return `<section><div class="wrap">
    <div class="section-head"><p class="eyebrow"><i></i>Pricing</p><h1>Packages from £250 to £1,000.</h1><p>For independent shops in Edinburgh. You still see the mock-up before you spend anything.</p></div>
    ${tiers()}
    <div class="note aside"><p><strong>Ex-forces:</strong> 10% off, from one veteran to another. <strong>Referral:</strong> if you send a business that goes ahead, you get 10% of their website fee once the site is live.</p></div>
  </div></section>
  <section><div class="wrap">
    <div class="section-head"><p class="eyebrow"><i></i>Founding clients</p><h2>5 founding client spots</h2></div>
    ${offer()}
  </div></section>`;
}

function howPage() {
  return `<section><div class="wrap">
    <div class="section-head"><p class="eyebrow"><i></i>How it works</p><h1>From first chat to live website.</h1><p>No jargon and no big upfront bill. You see your site before you decide anything.</p></div>
    ${steps()}
  </div></section>
  <section><div class="wrap split">
    <div class="copy">
      <p class="eyebrow"><i></i>A rough sense of the gap</p>
      <h2>How many customers are you <em>missing?</em></h2>
      <p>Plenty of people find a business on Google, look for a website to check prices, photos or opening hours, and move on when there isn't one.</p>
    </div>
    ${calculator()}
  </div></section>
  <section><div class="wrap"><p><a class="btn btn-primary" href="/contact/#enquiry">Get your free mock-up in 48 hours</a></p></div></section>`;
}

function aboutPage(assets) {
  return `<section><div class="wrap about-grid">
    <figure class="photo">
      <picture>
        <source type="image/avif" srcset="/img/daryl-army.avif">
        <source type="image/webp" srcset="/img/daryl-army.webp">
        <img src="/img/daryl-army.jpg" width="${assets.army.width}" height="${assets.army.height}" alt="Daryl Lawrie in uniform with the Royal Regiment of Scotland">
      </picture>
      <figcaption>EX-FORCES · FOUNDER</figcaption>
    </figure>
    <div class="prose">
      <p class="eyebrow"><i></i>About</p>
      <h1>Hi, I'm Daryl.</h1>
      <p>I started Corner Digital because so many great local businesses in Edinburgh are hidden online. They have loyal customers and five-star reviews, but no proper website, so new customers struggle to find them.</p>
      <p>Before Corner Digital, I served with the Royal Regiment of Scotland. The Army taught me to turn up on time, keep my word and get the details right, and that's exactly how I build websites. You'll always know what's happening, when it'll be done and who to call.</p>
      <p>I make simple, good-looking websites that do the basics brilliantly: show what you do, how much it costs, when you're open and how to get in touch. If you'd like to see what yours could look like, get in touch for a free mock-up.</p>
      <div class="stats"><div><strong>1</strong><span>person to deal with</span></div><div><strong>Ex</strong><span>forces, veteran-owned</span></div><div><strong>Free</strong><span>to see your mock-up</span></div></div>
      <p class="cta-row"><a class="btn btn-primary" href="/contact/#enquiry">Get your free mock-up</a></p>
    </div>
  </div></section>`;
}

function contactPage() {
  return `<section><div class="wrap">
    <div class="section-head"><p class="eyebrow"><i></i>Contact</p><h1>Let's get your business online.</h1><p>Call, text or fill in the form. I usually reply the same day.</p></div>
    <div class="contact-grid">
      ${phonePanel()}
      ${enquiryForm()}
    </div>
    <div class="refer">
      <div>
        <p class="eyebrow"><i></i>Refer and earn</p>
        <h2>Know a business with no website? Earn 10%.</h2>
        <p>Send them my way. If they go ahead, you get 10% of their website fee as a thank-you, paid once their site goes live.</p>
      </div>
      <a class="btn btn-line" href="https://wa.me/?text=Have%20a%20look%20at%20Corner%20Digital.%20They%20build%20you%20a%20free%20website%20mock-up%20before%20you%20pay%20anything%3A%20https%3A%2F%2Fcornerdigital.xyz" target="_blank" rel="noopener">Share and earn 10%</a>
    </div>
  </div></section>`;
}

function privacyPage() {
  return `<section><div class="wrap prose">
    <p class="eyebrow"><i></i>Privacy</p>
    <h1>Privacy notice</h1>
    <p>This notice explains how Corner Digital handles personal information from this website. It was written on 4 December 2026 for cornerdigital.xyz.</p>
    <h2>Who I am</h2>
    <p>I am Daryl Lawrie, trading as Corner Digital, based in Edinburgh. For the enquiry form and this website, I am the data controller. You can reach me on <a href="tel:${PHONE_TEL}">${PHONE_DISPLAY}</a>, or by sending another message through the enquiry form.</p>
    <h2>What this notice covers</h2>
    <p>It covers the enquiry form and the hosting of this site. It does not cover WhatsApp, your phone network, or any other service you choose to contact me through. Those companies have their own notices.</p>
    <h2>What I collect</h2>
    <ul>
      <li>Your name, business name, and a phone number or email address</li>
      <li>An optional note of who referred you, and an optional message</li>
      <li>Your confirmation that I may store the enquiry so I can reply</li>
      <li>Technical information the host records, such as an IP address and browser details, in ordinary server logs</li>
    </ul>
    <h2>Why I use it</h2>
    <p>I use the enquiry to reply to you and, if you want one, to prepare a free mock-up. The legal basis is taking steps at your request before a contract (UK GDPR Article 6(1)(b)). The tick box is there so you can see, and agree, that the details will be stored for that reply.</p>
    <p>I do not sell personal information, and I do not use it for advertising lists.</p>
    <h2>Netlify hosting and forms</h2>
    <p>The site is hosted by Netlify, and the enquiry form is a Netlify Form named “enquiry”. When you send the form, Netlify stores the submission so I can read it. Netlify may process that information in the United States. Their privacy notice is at <a href="https://www.netlify.com/privacy/">netlify.com/privacy</a>.</p>
    <p>The form includes a hidden field that people are asked to leave empty. Automated submissions that fill it in are rejected. I do not use that field for anything else.</p>
    <h2>How long I keep it</h2>
    <p>I keep enquiry details for up to 24 months after the last message, then delete them, unless we are working together. If we do work together, I keep what I need for the project and for any records UK tax rules require. That 24-month period is the retention I have set for enquiries. Say if you would like yours deleted sooner.</p>
    <h2>Your rights</h2>
    <p>You can ask for a copy of your information, a correction, deletion, restriction, or to object. Where the basis is a contract step, you can also ask for portability of what you sent. To use a right, call or text ${PHONE_DISPLAY}.</p>
    <p>You can complain to the Information Commissioner's Office at <a href="https://ico.org.uk/make-a-complaint/">ico.org.uk/make-a-complaint</a>.</p>
    <h2>Cookies</h2>
    <p>This site does not use analytics or advertising cookies. It does not set a cookie to remember you. The pages are static files served by Netlify.</p>
    <h2>Changes</h2>
    <p>If I change this notice, I will update the date at the top and the copy on this page.</p>
  </div></section>`;
}

function thanksPage() {
  return `<section><div class="wrap prose">
    ${mark()}
    <h1>Thanks, your enquiry is on its way.</h1>
    <p>I'll be in touch soon, usually the same day, to talk about your free mock-up. If it's urgent, call or text me on <a href="tel:${PHONE_TEL}">${PHONE_DISPLAY}</a>.</p>
    <p class="cta-row"><a class="btn btn-primary" href="/">Back to Corner Digital</a><a class="btn btn-line" href="tel:${PHONE_TEL}">Call now</a></p>
  </div></section>`;
}

function missingPage() {
  return `<section><div class="wrap prose">
    <p class="eyebrow"><i></i>404</p>
    <h1>That page isn't on this site.</h1>
    <p>The link may be old, or the address may be mistyped. The pages that are here are below.</p>
    <p class="cta-row"><a class="btn btn-primary" href="/">Home</a><a class="btn btn-line" href="/work/">Work</a><a class="btn btn-line" href="/contact/">Contact</a></p>
  </div></section>`;
}

const pages = [
  { path: "/", file: "index.html", title: HOME_TITLE, description: HOME_DESC, render: home },
  { path: "/work/", file: "work/index.html", title: "Work · Corner Digital", description: "A concept build by Corner Digital for a painter and decorator in Edinburgh. Screenshots, with contact details covered.", render: workPage },
  { path: "/work/decorator-edinburgh/", file: "work/decorator-edinburgh/index.html", title: "Decorator Edinburgh concept · Corner Digital", description: "Concept build for a painter and decorator: paint-the-wall hero, job cards, finish lab and quote wizard. Details covered.", render: caseStudy },
  { path: "/services/", file: "services/index.html", title: "Services · Corner Digital", description: "Websites for independent shops in Edinburgh, with online bookings and 3D imaging at the top of the range.", render: servicesPage },
  { path: "/pricing/", file: "pricing/index.html", title: "Pricing · Corner Digital", description: "Corner Digital packages run from £250 to £1,000. Exact tier prices inside that range are still to confirm.", render: pricingPage },
  { path: "/how-it-works/", file: "how-it-works/index.html", title: "How it works · Corner Digital", description: "A free mock-up in 48 hours, then tweaks, then a site you own. How Corner Digital works with Edinburgh shops.", render: howPage },
  { path: "/about/", file: "about/index.html", title: "About Daryl Lawrie · Corner Digital", description: "Daryl Lawrie builds websites for independent shops in Edinburgh. Veteran-owned, and one person from start to finish.", render: aboutPage },
  { path: "/contact/", file: "contact/index.html", title: "Contact · Corner Digital", description: "Call, text or WhatsApp Daryl on +44 7544 762913, or send an enquiry. He usually replies the same day.", render: contactPage },
  { path: "/privacy/", file: "privacy/index.html", title: "Privacy notice · Corner Digital", description: "How Corner Digital uses the enquiry form, and how the site is hosted on Netlify. A UK GDPR notice.", render: privacyPage },
  { path: "/thank-you/", file: "thank-you/index.html", title: "Thanks · Corner Digital", description: "Your enquiry is on its way. Daryl usually replies the same day.", robots: "noindex", index: false, render: thanksPage },
  { path: "/404.html", file: "404.html", title: "Page not found · Corner Digital", description: "That page isn't on the Corner Digital site.", robots: "noindex", index: false, render: missingPage },
];

export function renderAll(assets) {
  return pages.map((page) => ({
    ...page,
    html: layout({
      ...page,
      assets,
      main: page.render(assets),
    }),
  }));
}
