document.documentElement.classList.add("js");

const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");
if (toggle && nav) {
  const close = () => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "Menu";
    nav.dataset.open = "false";
  };
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    toggle.textContent = open ? "Menu" : "Close";
    nav.dataset.open = String(!open);
    if (!open) nav.querySelector("a")?.focus();
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
}

const header = document.querySelector(".site-header");
if (header) {
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduce) {
  const reveal = document.querySelectorAll(".reveal");
  if (reveal.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.14 },
    );
    reveal.forEach((el) => io.observe(el));
  }
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in"));
}

document.querySelectorAll("[data-calculator]").forEach((root) => {
  const visits = root.querySelector("[data-visits]");
  const look = root.querySelector("[data-look]");
  const spend = root.querySelector("[data-spend]");
  const outVisits = root.querySelector("[data-out-visits]");
  const outLook = root.querySelector("[data-out-look]");
  const outSpend = root.querySelector("[data-out-spend]");
  const count = root.querySelector("[data-count]");
  const value = root.querySelector("[data-value]");
  const update = () => {
    const people = Number(visits.value);
    const percent = Number(look.value);
    const average = Number(spend.value);
    outVisits.textContent = people.toLocaleString("en-GB");
    outLook.textContent = `${percent}%`;
    outSpend.textContent = `£${average}`;
    const enquiries = Math.round(people * (percent / 100) * 0.2);
    count.textContent = String(enquiries);
    const noun = enquiries === 1 ? "enquiry" : "enquiries";
    root.querySelector("[data-noun]").textContent = `${noun} a month`;
    value.textContent = `≈ £${(enquiries * average).toLocaleString("en-GB")} a month`;
  };
  [visits, look, spend].forEach((input) => input.addEventListener("input", update));
  update();
});

document.querySelectorAll("[data-copy-phone]").forEach((button) => {
  button.addEventListener("click", async () => {
    const note = document.querySelector("[data-copy-note]");
    const number = button.dataset.copyPhone;
    try {
      await navigator.clipboard.writeText(number);
      if (note) note.textContent = "Number copied.";
    } catch {
      if (note) note.textContent = "Select the number above and copy it from your device.";
    }
  });
});

function hasWebGL() {
  try {
    const test = document.createElement("canvas");
    return Boolean(test.getContext("webgl2") || test.getContext("webgl"));
  } catch {
    return false;
  }
}

function heroMode() {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = navigator.connection && navigator.connection.saveData;
  const lowMemory = navigator.deviceMemory && navigator.deviceMemory <= 2;
  const small = window.matchMedia("(max-width: 760px)").matches;
  if (motion || saveData || lowMemory) return "still";
  if (small || !hasWebGL()) return "css";
  return "webgl";
}

const stage = document.querySelector("[data-hero]");
if (stage) {
  const mode = heroMode();
  stage.dataset.mode = mode;
  if (mode === "webgl" && stage.dataset.module) {
    const launch = () => {
      import(stage.dataset.module)
        .then((mod) => mod.start(stage))
        .catch(() => {
          stage.dataset.mode = "css";
        });
    };
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(launch, { timeout: 2800 });
    } else {
      window.addEventListener("load", () => window.setTimeout(launch, 1400), { once: true });
    }
  }
}
