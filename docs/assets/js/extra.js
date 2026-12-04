function lectronInitSectionReveal() {
  const sections = document.querySelectorAll(".section:not(.section--hero)");
  if (!sections.length || !("IntersectionObserver" in window)) return;

  sections.forEach((section) => section.classList.add("will-reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

// Tab dropdowns open on :hover/:focus-within. After a link is chosen the
// pointer is still over the tab when the new page loads, so the panel would
// open again; remember the tab for that one load and keep it closed until
// the pointer leaves it.
const LECTRON_CLOSED_TAB = "lectron-closed-tab";

function lectronCloseTab(item) {
  item.classList.add("is-closed");

  // mousemove rather than mouseleave: on a fresh page the pointer may never
  // have entered the tab, and mouseleave would then never fire
  const onMove = (event) => {
    if (item.contains(event.target)) return;
    item.classList.remove("is-closed");
    document.removeEventListener("mousemove", onMove);
  };
  document.addEventListener("mousemove", onMove);
}

document.addEventListener("click", (event) => {
  const link = event.target.closest(".lc-dropdown a");
  if (!link) return;

  const item = link.closest(".md-tabs__item--dropdown");
  const index = [...document.querySelectorAll(".md-tabs__item")].indexOf(item);
  try {
    sessionStorage.setItem(LECTRON_CLOSED_TAB, String(index));
  } catch (e) {
    // Storage blocked: the panel may reopen on the next page, nothing else
  }
  link.blur();
  lectronCloseTab(item);
});

function lectronRestoreClosedTab() {
  let index = null;
  try {
    index = sessionStorage.getItem(LECTRON_CLOSED_TAB);
    sessionStorage.removeItem(LECTRON_CLOSED_TAB);
  } catch (e) {
    return;
  }
  if (index === null) return;

  const item = document.querySelectorAll(".md-tabs__item")[Number(index)];
  if (item) lectronCloseTab(item);
}

// Left menu (overrides/partials/lc-sidenav.html): mark the heading whose
// section is in view.
let lectronHeadingFrame = 0;

function lectronUpdateCurrentHeading() {
  lectronHeadingFrame = 0;
  const links = [...document.querySelectorAll(".lc-sidenav__heading")];
  if (!links.length) return;

  // Header plus a small margin: a section counts once its heading is under it
  const offset = (document.querySelector(".md-header")?.offsetHeight || 0) + 24;
  let current = links[0];
  for (const link of links) {
    const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (target && target.getBoundingClientRect().top - offset <= 0) current = link;
  }

  links.forEach((link) => link.classList.toggle("lc-sidenav__heading--current", link === current));
}

window.addEventListener("scroll", () => {
  if (!lectronHeadingFrame) lectronHeadingFrame = requestAnimationFrame(lectronUpdateCurrentHeading);
}, { passive: true });

// Block diagram viewer: zoom by rewriting the SVG viewBox (stays vector-sharp),
// drag to pan, Ctrl/⌘ + wheel or double-click to zoom, optional fullscreen.
const LECTRON_MAX_ZOOM = 6;

function lectronInitDiagram(viewer) {
  if (viewer.dataset.ready) return;
  const svg = viewer.querySelector("svg");
  if (!svg) return;
  viewer.dataset.ready = "1";

  const base = svg.viewBox.baseVal;
  const home = { x: base.x, y: base.y, w: base.width, h: base.height };
  let view = { ...home };

  const toolbar = document.createElement("div");
  toolbar.className = "bd-viewer__toolbar";
  toolbar.innerHTML = `
    <span class="bd-viewer__zoom" aria-live="polite">100%</span>
    <button type="button" class="bd-viewer__btn" data-act="out" title="Zoom out" aria-label="Zoom out">−</button>
    <button type="button" class="bd-viewer__btn" data-act="in" title="Zoom in" aria-label="Zoom in">+</button>
    <button type="button" class="bd-viewer__btn" data-act="reset" title="Reset view" aria-label="Reset view">⟲</button>
    <button type="button" class="bd-viewer__btn" data-act="full" title="Fullscreen" aria-label="Fullscreen">⛶</button>`;
  viewer.prepend(toolbar);

  const hint = document.createElement("span");
  hint.className = "bd-viewer__hint";
  hint.textContent = "Ctrl + scroll to zoom · drag to pan";
  viewer.prepend(hint);

  const label = toolbar.querySelector(".bd-viewer__zoom");

  function apply() {
    // Keep the view inside the drawing
    view.w = Math.min(home.w, Math.max(home.w / LECTRON_MAX_ZOOM, view.w));
    view.h = view.w * (home.h / home.w);
    view.x = Math.min(home.x + home.w - view.w, Math.max(home.x, view.x));
    view.y = Math.min(home.y + home.h - view.h, Math.max(home.y, view.y));
    svg.setAttribute("viewBox", `${view.x} ${view.y} ${view.w} ${view.h}`);
    const zoom = home.w / view.w;
    label.textContent = `${Math.round(zoom * 100)}%`;
    viewer.classList.toggle("is-zoomed", zoom > 1.001);
  }

  // Zoom by `factor` around a point given in client coordinates (default: centre)
  function zoomAt(factor, clientX, clientY) {
    const rect = svg.getBoundingClientRect();
    const fx = clientX === undefined ? 0.5 : (clientX - rect.left) / rect.width;
    const fy = clientY === undefined ? 0.5 : (clientY - rect.top) / rect.height;
    const px = view.x + view.w * fx;
    const py = view.y + view.h * fy;
    view.w /= factor;
    view.h = view.w * (home.h / home.w);
    view.x = px - view.w * fx;
    view.y = py - view.h * fy;
    apply();
  }

  toolbar.addEventListener("click", (event) => {
    const act = event.target.closest("button")?.dataset.act;
    if (act === "in") zoomAt(1.4);
    if (act === "out") zoomAt(1 / 1.4);
    if (act === "reset") { view = { ...home }; apply(); }
    if (act === "full") {
      if (document.fullscreenElement) document.exitFullscreen();
      else viewer.requestFullscreen?.();
    }
  });

  svg.addEventListener("wheel", (event) => {
    // Plain wheel scrolls the page; zoom only with a modifier or in fullscreen
    if (!event.ctrlKey && !event.metaKey && document.fullscreenElement !== viewer) return;
    event.preventDefault();
    zoomAt(event.deltaY < 0 ? 1.15 : 1 / 1.15, event.clientX, event.clientY);
  }, { passive: false });

  svg.addEventListener("dblclick", (event) => zoomAt(1.6, event.clientX, event.clientY));

  let drag = null;
  svg.addEventListener("pointerdown", (event) => {
    if (!viewer.classList.contains("is-zoomed")) return;
    drag = { x: event.clientX, y: event.clientY, vx: view.x, vy: view.y };
    svg.setPointerCapture(event.pointerId);
    viewer.classList.add("is-dragging");
  });
  svg.addEventListener("pointermove", (event) => {
    if (!drag) return;
    const scale = view.w / svg.getBoundingClientRect().width;
    view.x = drag.vx - (event.clientX - drag.x) * scale;
    view.y = drag.vy - (event.clientY - drag.y) * scale;
    apply();
  });
  const endDrag = () => { drag = null; viewer.classList.remove("is-dragging"); };
  svg.addEventListener("pointerup", endDrag);
  svg.addEventListener("pointercancel", endDrag);

  apply();
}

// Pinout explorer (raspberry/pinout.md): clicking a numbered port on the
// locator views, or its button, shows that connector's sheet; the others are
// hidden. Hovering a table row highlights the pin in the connector strip and
// the other way round. Without JS every sheet stays visible and the links
// jump to it.
function lectronInitPinout(explorer) {
  if (explorer.dataset.ready) return;
  explorer.dataset.ready = "1";
  const sheets = [...explorer.querySelectorAll(".pin-sheet")];
  if (!sheets.length) return;
  const triggers = ".pin-spot, .pin-conn, .pin-index a";
  const mark = (num, cls, on) =>
    explorer.querySelectorAll(`.pin-spot[data-conn="${num}"], .pin-conn[data-conn="${num}"], .pin-index a[data-conn="${num}"]`)
      .forEach((el) => el.classList.toggle(cls, on));

  function select(num, scroll) {
    const sheet = sheets.find((el) => el.dataset.conn === num);
    if (!sheet) return;
    explorer.querySelectorAll(".is-active").forEach((el) => el.classList.remove("is-active"));
    sheet.classList.add("is-active");
    mark(num, "is-active", true);
    if (scroll) sheet.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  explorer.addEventListener("click", (event) => {
    const trigger = event.target.closest(triggers);
    if (!trigger) return;
    event.preventDefault();
    select(trigger.dataset.conn, true);
    history.replaceState(null, "", `#conn-${trigger.dataset.conn}`);
  });

  // Pins: a table row, its dot in the connector strip and, on drawn board
  // views, the same pin on the board all highlight together
  function pinTargets(el) {
    const pin = el.closest("[data-pin]");
    if (!pin) return [];
    const holder = pin.closest(".pin-sheet, .pin-conn");
    if (!holder) return [];
    const num = holder.dataset.conn;
    return explorer.querySelectorAll(
      `.pin-sheet[data-conn="${num}"] [data-pin="${pin.dataset.pin}"], .pin-conn[data-conn="${num}"] [data-pin="${pin.dataset.pin}"]`);
  }

  explorer.addEventListener("mouseover", (event) => {
    const trigger = event.target.closest(triggers);
    if (trigger) mark(trigger.dataset.conn, "is-hover", true);
    pinTargets(event.target).forEach((el) => el.classList.add("is-hover"));
  });
  explorer.addEventListener("mouseout", (event) => {
    const trigger = event.target.closest(triggers);
    if (trigger) mark(trigger.dataset.conn, "is-hover", false);
    pinTargets(event.target).forEach((el) => el.classList.remove("is-hover"));
  });

  const fromHash = /^#conn-(\d+)$/.exec(location.hash);
  select(fromHash ? fromHash[1] : sheets[0].dataset.conn, false);
  explorer.classList.add("is-ready");
}

/* Home hero: bundles of thin curved streaks drawn on a canvas behind the
   content, with short bright pulses travelling along them. Two bundles of
   elliptical arcs sweep in from the right and cross each other; their shape
   breathes slowly over time. Every frame is a pure function of time, so the
   canvas is cleared and fully redrawn (no residue, frame-rate independent).
   The loop pauses when the hero is off screen or the tab is hidden; users
   who prefer reduced motion get one still frame. */
function lectronInitHeroGlow() {
  const hero = document.querySelector(".section--hero");
  if (!hero || hero.querySelector(".hero__glow")) return;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const canvas = document.createElement("canvas");
  canvas.className = "hero__glow";
  canvas.setAttribute("aria-hidden", "true");
  hero.prepend(canvas);
  const ctx = canvas.getContext("2d");

  const LINES = 58;     // streaks in total, split over two bundles
  const SAMPLES = 64;   // points per streak
  const PULSE_SAMPLES = 18;

  // Deterministic pseudo-random numbers, so the layout is the same each load
  const rand = (n) => {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  };

  const lines = Array.from({ length: LINES }, (_, i) => ({
    bundle: i % 2,
    k: Math.floor(i / 2) / (LINES / 2 - 1),   // position inside the bundle
    red: i % 11 === 5,                        // a few red streaks for contrast
    speed: 0.00005 + rand(i) * 0.00009,       // curve lengths per millisecond
    phase: rand(i + 100),
    pulse: 0.1 + rand(i + 200) * 0.18,        // pulse length along the curve
    width: 0.5 + rand(i + 300) * 0.9,
    bright: 0.4 + rand(i + 400) * 0.6,
  }));

  let width = 0;
  let height = 0;
  let blue = "143, 211, 255";
  let red = "255, 92, 92";
  let additive = true;
  let running = false;
  let frame = 0;

  function readTheme() {
    const dark = document.body.getAttribute("data-md-color-scheme") !== "default";
    blue = dark ? "143, 211, 255" : "0, 143, 198";
    red = dark ? "255, 92, 92" : "220, 38, 38";
    additive = dark;  // "lighter" blending only glows on a dark background
  }

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  // Point at position s (0..1) along a streak at a given time
  function point(line, s, time) {
    const k = line.k;
    const breathe = Math.sin(time * 0.00018 + k * 4 + line.bundle * 2);
    if (line.bundle === 0) {
      // arcs around a centre below the right edge: sweep up and to the right
      const r = height * (0.45 + 0.8 * k) * (1 + 0.06 * Math.sin(s * 5 + k * 7 + time * 0.0003));
      const ang = Math.PI * (0.95 + 0.62 * s) + 0.06 * breathe;
      return [width * 0.9 + 1.7 * r * Math.cos(ang), height * 1.05 + r * Math.sin(ang)];
    }
    // arcs around a centre above the right edge: sweep down, crossing bundle 0
    const r = height * (0.4 + 0.75 * k) * (1 + 0.06 * Math.sin(s * 4 + k * 6 - time * 0.00025));
    const ang = Math.PI * (0.4 + 0.62 * s) + 0.06 * breathe;
    return [width * 1.0 + 1.8 * r * Math.cos(ang), -height * 0.1 + r * Math.sin(ang)];
  }

  function stroke(pts, rgb, alpha, lineWidth) {
    ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
    ctx.lineWidth = lineWidth;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
  }

  function render(time) {
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = additive ? "lighter" : "source-over";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const scale = additive ? 1 : 0.75;

    for (const line of lines) {
      const rgb = line.red ? red : blue;

      // the faint streak itself
      const pts = [];
      for (let i = 0; i <= SAMPLES; i++) pts.push(point(line, i / SAMPLES, time));
      stroke(pts, rgb, 0.1 * line.bright * scale + (line.red ? 0.05 : 0), line.width);

      // a bright pulse running along it, fading towards its tail
      const head = ((time * line.speed + line.phase) % 1) * (1 + line.pulse);
      const tail = head - line.pulse;
      const from = Math.max(0, tail);
      const to = Math.min(1, head);
      if (to <= from) continue;
      const seg = [];
      for (let i = 0; i <= PULSE_SAMPLES; i++) {
        seg.push(point(line, from + ((to - from) * i) / PULSE_SAMPLES, time));
      }
      const steps = 6;
      const per = PULSE_SAMPLES / steps;
      for (let b = 0; b < steps; b++) {
        const part = seg.slice(Math.floor(b * per), Math.ceil((b + 1) * per) + 1);
        const fade = ((b + 1) / steps) ** 2 * line.bright * scale;
        stroke(part, rgb, 0.08 * fade, line.width * 6);
        stroke(part, rgb, 0.85 * fade, line.width * 1.3);
      }
    }
  }

  function draw(time) {
    if (!running) return;
    render(time);
    frame = requestAnimationFrame(draw);
  }

  function setRunning(on) {
    if (on === running) return;
    running = on;
    if (on) {
      frame = requestAnimationFrame(draw);
    } else {
      cancelAnimationFrame(frame);
    }
  }

  readTheme();
  resize();
  new ResizeObserver(() => {
    resize();
    if (still) render(4000);
  }).observe(canvas);
  new MutationObserver(() => {
    readTheme();
    if (still) render(4000);
  }).observe(document.body, {
    attributes: true,
    attributeFilter: ["data-md-color-scheme"],
  });

  if (still) {
    render(4000);
    return;
  }

  let visible = true;
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    setRunning(visible && !document.hidden);
  }).observe(hero);
  document.addEventListener("visibilitychange", () => {
    setRunning(visible && !document.hidden);
  });
}

/* Dark theme only for now (see the palette note in zensical.toml). A visitor
   who picked the light theme earlier still has it saved in localStorage, and
   Material re-applies it on load; switch back to dark and drop the saved
   choice. Remove this function to bring the light theme back. */
function lectronForceDarkTheme() {
  if (document.body.getAttribute("data-md-color-scheme") !== "slate") {
    document.body.setAttribute("data-md-color-scheme", "slate");
  }
  try {
    if (typeof __md_get === "function" && __md_get("__palette")) {
      __md_set("__palette", null);
    }
  } catch (error) {
    // Storage can be blocked (private mode); the attribute above is enough
  }
}

lectronForceDarkTheme();

function lectronInit() {
  lectronInitHeroGlow();
  lectronInitSectionReveal();
  lectronRestoreClosedTab();
  lectronUpdateCurrentHeading();
  document.querySelectorAll(".bd-viewer").forEach(lectronInitDiagram);
  document.querySelectorAll(".pin-explorer").forEach(lectronInitPinout);
}

if (window.document$) {
  // Material emits document$ once its components are mounted
  document$.subscribe(lectronInit);
} else {
  document.addEventListener("DOMContentLoaded", lectronInit);
}
