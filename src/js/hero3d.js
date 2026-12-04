/**
 * Original laptop geometry for the Corner Digital hero.
 * No third-party model. Three.js draws the machine; a canvas texture
 * builds a Corner Digital-style page on the screen, once, then idles.
 */
import * as THREE from "three";

const W = 1024;
const H = 640;

function clamp01(v) {
  return Math.min(1, Math.max(0, v));
}

function ease(v) {
  const t = clamp01(v);
  return 1 - (1 - t) ** 3;
}

function segment(progress, start, end) {
  return ease((progress - start) / (end - start));
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawSite(ctx, progress) {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#0A1530";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#1a305c";
  for (let y = 18; y < H; y += 24) {
    for (let x = 18; x < W; x += 24) ctx.fillRect(x, y, 1.5, 1.5);
  }

  const bar = segment(progress, 0.02, 0.2);
  ctx.save();
  ctx.globalAlpha = bar;
  ctx.translate(0, (1 - bar) * -18);
  ctx.strokeStyle = "#F4F3EF";
  ctx.lineWidth = 7;
  ctx.lineCap = "square";
  ctx.beginPath();
  ctx.moveTo(56, 86);
  ctx.lineTo(56, 36);
  ctx.lineTo(106, 36);
  ctx.stroke();
  ctx.fillStyle = "#FF5A1F";
  ctx.beginPath();
  ctx.moveTo(70, 50);
  ctx.lineTo(104, 66);
  ctx.lineTo(88, 71);
  ctx.lineTo(96, 90);
  ctx.lineTo(88, 94);
  ctx.lineTo(80, 76);
  ctx.lineTo(70, 86);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#F4F3EF";
  ctx.font = "700 30px 'Space Grotesk', sans-serif";
  ctx.fillText("CORNER", 124, 66);
  ctx.fillStyle = "#C5D2EA";
  ctx.font = "600 13px 'Space Grotesk', sans-serif";
  ctx.fillText("DIGITAL", 126, 88);
  ctx.restore();

  const title = segment(progress, 0.18, 0.4);
  ctx.save();
  ctx.globalAlpha = title;
  ctx.translate(0, (1 - title) * 20);
  ctx.fillStyle = "#F4F3EF";
  ctx.font = "700 62px 'Space Grotesk', sans-serif";
  ctx.fillText("Websites for", 56, 210);
  ctx.fillStyle = "#FF8A5C";
  ctx.fillText("Edinburgh shops.", 56, 282);
  ctx.restore();

  const sub = segment(progress, 0.36, 0.52);
  ctx.save();
  ctx.globalAlpha = sub;
  ctx.fillStyle = "#C5D2EA";
  ctx.font = "500 24px Inter, sans-serif";
  ctx.fillText("A free mock-up in 48 hours. Love it or walk away.", 56, 340);
  ctx.restore();

  const buttons = segment(progress, 0.48, 0.64);
  ctx.save();
  ctx.globalAlpha = buttons;
  ctx.translate(0, (1 - buttons) * 12);
  roundRect(ctx, 56, 378, 250, 64, 12);
  ctx.fillStyle = "#FF5A1F";
  ctx.fill();
  ctx.fillStyle = "#1A0D06";
  ctx.font = "600 22px Inter, sans-serif";
  ctx.fillText("Free mock-up", 90, 418);
  roundRect(ctx, 324, 378, 150, 64, 12);
  ctx.strokeStyle = "#F4F3EF";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#F4F3EF";
  ctx.fillText("Call", 372, 418);
  ctx.restore();

  const cards = [
    ["Phones first", "Call, hours, directions"],
    ["You own it", "No lock-in"],
    ["One person", "Daryl, start to finish"],
  ];
  cards.forEach((card, index) => {
    const shown = segment(progress, 0.62 + index * 0.08, 0.76 + index * 0.08);
    const x = 56 + index * 312;
    ctx.save();
    ctx.globalAlpha = shown;
    ctx.translate(0, (1 - shown) * 18);
    roundRect(ctx, x, 478, 292, 112, 14);
    ctx.fillStyle = "#112045";
    ctx.fill();
    ctx.fillStyle = "#FF5A1F";
    ctx.fillRect(x + 22, 500, 28, 4);
    ctx.fillStyle = "#F4F3EF";
    ctx.font = "700 24px 'Space Grotesk', sans-serif";
    ctx.fillText(card[0], x + 22, 540);
    ctx.fillStyle = "#C5D2EA";
    ctx.font = "500 16px Inter, sans-serif";
    ctx.fillText(card[1], x + 22, 568);
    ctx.restore();
  });
}

function makeLaptop(texture) {
  const laptop = new THREE.Group();
  const body = new THREE.MeshStandardMaterial({ color: 0x152038, metalness: 0.42, roughness: 0.42 });
  const deckMat = new THREE.MeshStandardMaterial({ color: 0x10192e, metalness: 0.28, roughness: 0.55 });
  const keyMat = new THREE.MeshStandardMaterial({ color: 0x0c1426, metalness: 0.15, roughness: 0.7 });
  const bezelMat = new THREE.MeshStandardMaterial({ color: 0x0d1528, metalness: 0.55, roughness: 0.32 });

  const base = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.075, 1.18), body);
  base.position.y = 0.038;
  const deck = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.02, 1.06), deckMat);
  deck.position.set(0, 0.084, 0.02);

  const keyGeo = new THREE.BoxGeometry(0.1, 0.012, 0.072);
  const keys = new THREE.InstancedMesh(keyGeo, keyMat, 44);
  const dummy = new THREE.Object3D();
  let count = 0;
  for (let row = 0; row < 4; row += 1) {
    for (let col = 0; col < 11; col += 1) {
      dummy.position.set(-0.6 + col * 0.12, 0.1, -0.32 + row * 0.11);
      dummy.updateMatrix();
      keys.setMatrixAt(count, dummy.matrix);
      count += 1;
    }
  }
  keys.count = count;
  const pad = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.012, 0.24), keyMat);
  pad.position.set(0, 0.098, 0.34);

  const hinge = new THREE.Group();
  hinge.position.set(0, 0.07, -0.56);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.78, 1.12, 0.05), bezelMat);
  lid.position.set(0, 0.56, 0);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.6, 1.0),
    new THREE.MeshBasicMaterial({ map: texture }),
  );
  screen.position.set(0, 0.56, 0.028);
  hinge.add(lid, screen);

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.95, 40),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.32 }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.001;

  laptop.add(shadow, base, deck, keys, pad, hinge);
  return { laptop, hinge };
}

export async function start(root) {
  if (root.dataset.webgl === "on") return;
  root.dataset.webgl = "on";

  try {
    await Promise.race([
      document.fonts.load("700 62px 'Space Grotesk'"),
      document.fonts.load("500 24px Inter"),
      new Promise((resolve) => setTimeout(resolve, 800)),
    ]);
  } catch {
    /* System fonts still draw a readable screen. */
  }

  const canvas2d = document.createElement("canvas");
  canvas2d.width = W;
  canvas2d.height = H;
  const ctx = canvas2d.getContext("2d", { alpha: false });
  drawSite(ctx, 0);
  const texture = new THREE.CanvasTexture(canvas2d);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const canvas = document.createElement("canvas");
  canvas.className = "webgl";
  canvas.setAttribute("aria-hidden", "true");
  root.appendChild(canvas);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 20);
  scene.add(new THREE.AmbientLight(0xffffff, 0.72));
  const key = new THREE.DirectionalLight(0xfff4ec, 2.1);
  key.position.set(2.4, 3.2, 2.2);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0x8eb0ff, 0.55);
  fill.position.set(-2.2, 1.2, -1.4);
  scene.add(fill);

  const { laptop, hinge } = makeLaptop(texture);
  scene.add(laptop);

  const clock = { last: performance.now(), elapsed: 0, idle: 0, mode: "play" };
  const PLAY_FOR = 7.4;
  let visible = true;
  let raf = 0;
  let looping = false;

  function resize() {
    const width = root.clientWidth || 640;
    const height = root.clientHeight || 520;
    camera.aspect = width / Math.max(height, 1);
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }

  function pose(progress, idleTime) {
    const intro = segment(progress, 0, 0.28);
    const zoom = segment(progress, 0.22, 0.5);
    const settle = segment(progress, 0.72, 1);
    hinge.rotation.x = 1.15 - intro * 1.02;
    laptop.rotation.y = 0.7 - intro * 0.38;
    const look = new THREE.Vector3(0, 0.48, -0.15);
    const far = new THREE.Vector3(1.85, 1.15, 2.55);
    const close = new THREE.Vector3(0.18, 0.62, 1.28);
    const rest = new THREE.Vector3(1.25, 0.78, 2.05);
    const zoomed = far.clone().lerp(close, zoom);
    camera.position.copy(zoomed.lerp(rest, settle));
    if (clock.mode === "idle") {
      camera.position.x += Math.sin(idleTime * 0.35) * 0.05;
      laptop.rotation.y = 0.32 + Math.sin(idleTime * 0.45) * 0.06;
      laptop.position.y = Math.sin(idleTime * 0.8) * 0.012;
    } else {
      laptop.position.y = 0;
    }
    camera.lookAt(look);
    const screenProgress = segment(progress, 0.34, 0.86);
    drawSite(ctx, screenProgress);
    texture.needsUpdate = true;
  }

  function frame(now) {
    if (!looping) return;
    raf = requestAnimationFrame(frame);
    const delta = Math.min(0.05, (now - clock.last) / 1000);
    clock.last = now;
    if (!visible || document.hidden) return;
    if (clock.mode === "play") {
      clock.elapsed += delta;
      const progress = Math.min(clock.elapsed / PLAY_FOR, 1);
      pose(progress, 0);
      if (progress >= 1) clock.mode = "idle";
    } else {
      clock.idle += delta;
      pose(1, clock.idle);
    }
    renderer.render(scene, camera);
  }

  function startLoop() {
    if (looping) return;
    looping = true;
    clock.last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  function stopLoop() {
    looping = false;
    cancelAnimationFrame(raf);
  }

  resize();
  pose(0, 0);
  renderer.render(scene, camera);
  root.classList.add("is-live");
  startLoop();

  const observer = new IntersectionObserver(
    (entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible && !document.hidden) startLoop();
      else stopLoop();
    },
    { threshold: 0.08 },
  );
  observer.observe(root);

  const onHide = () => {
    if (document.hidden) stopLoop();
    else if (visible) startLoop();
  };
  document.addEventListener("visibilitychange", onHide);
  window.addEventListener("resize", resize);

  root.addEventListener(
    "dispose-hero",
    () => {
      stopLoop();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("resize", resize);
      renderer.dispose();
      texture.dispose();
    },
    { once: true },
  );
}
