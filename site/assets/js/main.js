/* JR Events · site script */
/* ===== Replace these with the real business details ===== */
const CONFIG = {
  whatsapp: "910000000000",          // country code + number, digits only
  phone: "+91 00000 00000",
  email: "hello@example.com",
  hours: "Mon–Sat, 9am–8pm"          // shown in every footer and on the contact page
};
/* Also update before launch: the placeholder domain (www.jrevents.example) in every
   page's <head>, robots.txt and sitemap.xml, and the JSON-LD block in index.html.
   See README, "Before launch". */
/* ========================================================= */

const root = document.documentElement;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const waLink = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

/* ---------- analytics hook ----------
   Sends nothing on its own: no tracker is installed. If an analytics script is added
   later (Plausible, or Google Tag Manager via dataLayer), these events reach it:
   "Booking form sent", "WhatsApp tap", "Call tap", "Email tap". Never pass names,
   phone numbers or other personal details in props. */
function track(event, props = {}) {
  try {
    if (typeof window.plausible === "function") window.plausible(event, { props });
    else if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event, ...props });
  } catch (err) { /* analytics must never break the page */ }
}
document.addEventListener("click", e => {
  const a = e.target.closest && e.target.closest("a[href]");
  if (!a) return;
  const page = location.pathname.split("/").pop() || "index.html";
  if (a.href.startsWith("https://wa.me/")) track("WhatsApp tap", { page });
  else if (a.href.startsWith("tel:")) track("Call tap", { page });
  else if (a.href.startsWith("mailto:")) track("Email tap", { page });
});

/* ---------- contact details everywhere ---------- */
$$("[data-phone]").forEach(el => { el.href = "tel:" + CONFIG.phone.replace(/\s/g, ""); if (!el.children.length) el.textContent = CONFIG.phone; });
$$("[data-email]").forEach(el => { el.href = "mailto:" + CONFIG.email; if (!el.children.length) el.textContent = CONFIG.email; });
$$("[data-wa]").forEach(el => { el.href = waLink(el.dataset.wa || "Hi JR Events, I'd like to plan an event."); el.target = "_blank"; el.rel = "noopener"; });
$$("[data-phone-text]").forEach(el => el.textContent = CONFIG.phone);
$$("[data-email-text]").forEach(el => el.textContent = CONFIG.email);
$$("[data-hours]").forEach(el => el.textContent = CONFIG.hours);
$$("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

/* ---------- header + mobile menu ---------- */
const header = $(".site-header");
function headerState() {
  const solid = scrollY > 40;
  header && header.classList.toggle("solid", solid);
}
addEventListener("scroll", headerState, { passive: true }); headerState();
const toggle = $(".menu-toggle");
if (toggle) {
  toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("menu-open")) toggle.click(); });
}

/* ---------- spotlight follows the pointer ---------- */
$$(".stage-bg").forEach(el => el.addEventListener("pointermove", e => {
  const r = el.getBoundingClientRect();
  el.style.setProperty("--sx", (40 + (e.clientX - r.left) / r.width * 20).toFixed(1) + "%");
}));

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
$$(".reveal").forEach(el => io.observe(el));

/* ---------- productions (sample entries: replace with real events) ---------- */
const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const PRODUCTIONS = [
  { cat: "wedding", kind: "Wedding", t: "A garden of marigolds", bot: ["Floral arch", "Live band"], bg: "#E9A23B", fg: "#3B0812",
    d: { Backdrop: "Marigold and jasmine arch, 24 ft", Sound: "Ceremony mics and 6 speakers", Lighting: "Warm wash, fairy-light canopy", Guests: "About 600" },
    art: () => { const r = rnd(3); return Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 37) % 340}" cy="${380 + Math.sin(i) * 60}" r="${18 + (i % 4) * 6}" fill="${i % 3 ? "#C2410C" : "#FFF1D0"}" opacity="${.7 + r() * .3}"/>`).join(""); } },
  { cat: "reception", kind: "Reception", t: "Midnight emerald", bot: ["Drapes", "DJ & dance floor"], bg: "#0F3B2E", fg: "#F1E2B8",
    d: { Backdrop: "Emerald drapes with champagne swags", Sound: "DJ console, 4 speakers and 2 subwoofers", Lighting: "Moving heads, warm uplights", Guests: "About 450" },
    art: () => Array.from({ length: 9 }, (_, i) => `<path d="M${i * 40} 0Q${i * 40 + 20} 120 ${i * 40 + 40} 0" fill="#F1E2B8" opacity="${.08 + i % 2 * .08}"/>`).join("") + `<circle cx="170" cy="260" r="90" fill="none" stroke="#C9A05B" stroke-width="2"/>` },
  { cat: "corporate", kind: "Corporate", t: "Annual awards night", bot: ["LED wall", "Line array"], bg: "#141428", fg: "#FFF1D0",
    d: { Backdrop: "LED wall with side screens", Sound: "Line array, podium and handheld mics", Lighting: "Beams on each winner, camera light", Guests: "About 800" },
    art: () => Array.from({ length: 60 }, (_, i) => `<rect x="${(i % 10) * 34 + 2}" y="${Math.floor(i / 10) * 34 + 120}" width="30" height="30" fill="${["#5B8CFF", "#C9A05B", "#FFF1D0"][i % 3]}" opacity="${.15 + (i % 5) * .12}"/>`).join("") },
  { cat: "wedding", kind: "Sangeet", t: "Neon & dhol", bot: ["Neon panels", "Moving heads"], bg: "#2A0A3A", fg: "#FFD6F2",
    d: { Backdrop: "Neon sign on arched panels", Sound: "DJ setup, live dhol miked", Lighting: "Moving heads and haze", Guests: "About 300" },
    art: () => [0, 1, 2, 3, 4].map(i => `<polygon points="${60 + i * 55},0 ${68 + i * 55},0 ${110 + i * 55},520 ${20 + i * 55},520" fill="${i % 2 ? "#FF4FB8" : "#7C5CFF"}" opacity=".35"/>`).join("") },
  { cat: "corporate", kind: "Launch", t: "The reveal", bot: ["Kinetic stage", "Countdown audio"], bg: "#FFF1D0", fg: "#1A0509",
    d: { Backdrop: "Circular reveal wall", Sound: "Countdown cue and launch soundtrack", Lighting: "Blackout to full flash on reveal", Guests: "About 250" },
    art: () => `<circle cx="170" cy="300" r="140" fill="#6B0F22"/><circle cx="170" cy="300" r="90" fill="#C9A05B"/><circle cx="170" cy="300" r="40" fill="#1A0509"/>` },
  { cat: "celebration", kind: "Anniversary", t: "Twenty-five years", bot: ["Silver drapes", "Acoustic duo"], bg: "#3A3F4A", fg: "#F2F2F2",
    d: { Backdrop: "Silver drapes and a name panel", Sound: "Acoustic duo, 2 speakers", Lighting: "Cool wash, starry ceiling", Guests: "About 150" },
    art: () => Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 53) % 340}" cy="${(i * 97) % 520}" r="2.5" fill="#fff" opacity=".8"/>`).join("") + `<path d="M0 420Q170 340 340 420V520H0z" fill="#C9CED6" opacity=".25"/>` },
  { cat: "wedding", kind: "Muhurtham", t: "Temple pillars at dawn", bot: ["Mandap", "Priest mics"], bg: "#1F4A2C", fg: "#F7F3E8",
    d: { Backdrop: "Temple-style mandap with brass bells", Sound: "Clip-on mic for the priest, delay speakers", Lighting: "Soft front light for photographs", Guests: "About 900" },
    art: () => `<rect x="70" y="200" width="24" height="320" fill="#E9A825"/><rect x="246" y="200" width="24" height="320" fill="#E9A825"/><path d="M40 200h260l-36-60H76z" fill="#C8321E"/><path d="M110 140 170 90l60 50z" fill="#E9A825"/>` + Array.from({ length: 8 }, (_, i) => `<path d="M${105 + i * 18} 200v${60 + Math.abs(3.5 - i) * -8 + 40}" stroke="#F7F3E8" stroke-width="2" stroke-dasharray="2 6"/>`).join("") },
  { cat: "reception", kind: "Reception", t: "Blush & gold", bot: ["Flower wall", "Couple sofa"], bg: "#F3D5D0", fg: "#6B0F22",
    d: { Backdrop: "Rose wall, 30 ft wide", Sound: "Dinner music and toasts, 6 speakers", Lighting: "Gold uplights and chandeliers", Guests: "About 700" },
    art: () => Array.from({ length: 70 }, (_, i) => `<circle cx="${(i % 10) * 36 + 10}" cy="${Math.floor(i / 10) * 36 + 250}" r="16" fill="${["#E8A0A8", "#fff", "#D4AF37"][i % 3]}" opacity=".85"/>`).join("") },
  { cat: "corporate", kind: "Dealer meet", t: "Stage for a hundred dealers", bot: ["Branded set", "Wireless mics"], bg: "#0E1630", fg: "#F5F1E8",
    d: { Backdrop: "Branded stage set with logo light box", Sound: "Lapel and handheld mics, playback", Lighting: "Brand-colour washes", Guests: "About 120" },
    art: () => Array.from({ length: 6 }, (_, i) => `<rect x="20" y="${160 + i * 50}" width="300" height="20" rx="10" fill="#5B8CFF" opacity="${.15 + i * .1}"/>`).join("") },
  { cat: "celebration", kind: "First birthday", t: "Balloons for Aadhya", bot: ["Balloon garland", "Party speakers"], bg: "#FFE07A", fg: "#3B0812",
    d: { Backdrop: "Balloon garland and name sign", Sound: "Party speakers and a mic for games", Lighting: "Bright, even daylight look", Guests: "About 120" },
    art: () => { const r = rnd(9); return Array.from({ length: 22 }, (_, i) => `<ellipse cx="${(r() * 340).toFixed(0)}" cy="${(200 + r() * 320).toFixed(0)}" rx="26" ry="32" fill="${["#FF5B3A", "#6B0F22", "#fff", "#7C5CFF"][i % 4]}" opacity=".85"/>`).join(""); } },
  { cat: "corporate", kind: "Conference", t: "Two days, three halls", bot: ["Three stages", "Live stream"], bg: "#2A2F3A", fg: "#FFFFFF",
    d: { Backdrop: "Matching stage sets in three halls", Sound: "Separate sound systems per hall", Lighting: "Even stage light for cameras", Guests: "About 1,500 over two days" },
    art: () => Array.from({ length: 80 }, (_, i) => `<rect x="${(i % 10) * 33 + 8}" y="${Math.floor(i / 10) * 26 + 260}" width="24" height="18" rx="4" fill="#C9A05B" opacity="${.25 + (i % 3) * .2}"/>`).join("") },
  { cat: "wedding", kind: "Engagement", t: "Ivory & initials", bot: ["Arch frame", "Two speakers"], bg: "#F6F1E4", fg: "#6B0F22",
    d: { Backdrop: "Ivory arch with the couple's initials", Sound: "Two speakers and a handheld mic", Lighting: "Warm wash and candles", Guests: "About 100" },
    art: () => `<path d="M70 520V250a100 100 0 0 1 200 0v270" fill="none" stroke="#C9A05B" stroke-width="4"/><path d="M95 520V255a75 75 0 0 1 150 0v265" fill="none" stroke="#6B0F22" stroke-width="2" opacity=".5"/>` }
];
function posterHTML(p, i, tag = "button") {
  /* The visible text is the button's name (title first), so voice-control users can say what they see. */
  return `<${tag} class="poster" ${tag === "button" ? `type="button" data-i="${i}"` : ""} data-cat="${p.cat}" style="background:${p.bg};color:${p.fg}">
    <svg viewBox="0 0 340 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${p.art()}</svg>
    <span class="kind">${p.kind}</span><span class="p-title">${p.t}</span><span class="bot"><span>${p.bot[0]}</span><span>${p.bot[1]}</span></span>${tag === "button" ? `<span class="sr-only">, view details</span>` : ""}</${tag}>`;
}
$$("[data-posters]").forEach(el => {
  const list = el.dataset.posters === "featured" ? PRODUCTIONS.slice(0, 6) : PRODUCTIONS;
  el.innerHTML = list.map(p => posterHTML(p, PRODUCTIONS.indexOf(p))).join("");
});
$$("[data-rail]").forEach(btn => btn.addEventListener("click", () => {
  const rail = $(btn.dataset.rail); rail.scrollBy({ left: (btn.dataset.dir === "next" ? 1 : -1) * 360, behavior: "smooth" });
}));
const filters = $("[data-filters]");
if (filters) filters.addEventListener("click", e => {
  const b = e.target.closest(".chip"); if (!b) return;
  $$(".chip", filters).forEach(c => c.setAttribute("aria-pressed", String(c === b)));
  $$("[data-posters] .poster").forEach(p => p.hidden = b.dataset.f !== "all" && p.dataset.cat !== b.dataset.f);
});

/* lightbox */
const lb = $("dialog.lightbox");
document.addEventListener("click", e => {
  const p = e.target.closest("button.poster[data-i]"); if (!p || !lb) return;
  const d = PRODUCTIONS[+p.dataset.i];
  $(".lb-poster", lb).innerHTML = posterHTML(d, 0, "div");
  $(".lb-kind", lb).textContent = d.kind;
  $(".lb-title", lb).textContent = d.t;
  $(".lb-list", lb).innerHTML = Object.entries(d.d).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");
  $(".lb-cta", lb).href = waLink(`Hi JR Events, I saw "${d.t}" on your site. Could you do something like it for us?`);
  lb.showModal();
});
if (lb) {
  $(".close", lb).addEventListener("click", () => lb.close());
  lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
}

/* ---------- tabs ---------- */
$$("[role=tablist]").forEach(list => {
  const tabs = $$("[role=tab]", list);
  const select = t => {
    tabs.forEach(x => { const on = x === t; x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1; $("#" + x.getAttribute("aria-controls")).hidden = !on; });
    history.replaceState(null, "", "#" + t.dataset.hash);
  };
  tabs.forEach(t => t.addEventListener("click", () => select(t)));
  list.addEventListener("keydown", e => {
    const i = tabs.indexOf(document.activeElement); if (i < 0) return;
    const n = e.key === "ArrowRight" ? (i + 1) % tabs.length : e.key === "ArrowLeft" ? (i - 1 + tabs.length) % tabs.length : -1;
    if (n >= 0) { e.preventDefault(); tabs[n].focus(); select(tabs[n]); }
  });
  const fromHash = () => { const t = tabs.find(t => "#" + t.dataset.hash === location.hash); if (t) { select(t); list.scrollIntoView({ block: "start" }); scrollBy(0, -110); } };
  if (location.hash) fromHash();
  addEventListener("hashchange", fromHash);
});

/* ---------- backdrop wardrobe (services page) ---------- */
const W = $("[data-wardrobe]");
if (W) {
  const LOOKS = {
    floral: { t: "Floral wall", p: "Fresh or premium artificial flowers on a frame built to your stage width. Works for weddings, receptions and engagements.",
      art: () => `<rect width="640" height="440" fill="#2a080e"/><rect x="120" y="60" width="400" height="300" fill="#F3D5D0"/>` + Array.from({ length: 96 }, (_, i) => `<circle cx="${132 + (i % 16) * 25}" cy="${72 + Math.floor(i / 16) * 48}" r="15" fill="${["#E8A0A8", "#fff", "#D4AF37", "#C2410C"][i % 4]}" opacity=".9"/>`).join("") },
    drapes: { t: "Drapes & swags", p: "Layered fabric in your colours with swags, pillars and flower urns. Quick to build, and it fills tall halls well.",
      art: () => `<rect width="640" height="440" fill="#2a080e"/>` + Array.from({ length: 10 }, (_, i) => `<rect x="${120 + i * 40}" y="60" width="40" height="300" fill="${i % 2 ? "#7A1A30" : "#5A0F22"}"/>`).join("") + Array.from({ length: 5 }, (_, i) => `<path d="M${120 + i * 80} 60Q${160 + i * 80} 130 ${200 + i * 80} 60" fill="#E9D7A8"/>`).join("") },
    led: { t: "LED wall", p: "Screens that show names, logos, video or slides. The first choice for corporate stages and sangeet nights.",
      art: () => `<rect width="640" height="440" fill="#07040a"/>` + Array.from({ length: 120 }, (_, i) => `<rect x="${120 + (i % 15) * 26.6}" y="${60 + Math.floor(i / 15) * 37.5}" width="25" height="36" fill="#5B8CFF" opacity="${.15 + ((i * 7) % 6) * .12}"/>`).join("") + `<text x="320" y="222" text-anchor="middle" font-family="Manrope" font-weight="700" font-size="30" fill="#fff">ANNUAL MEET</text>` },
    mandap: { t: "Mandap", p: "Temple, floral or contemporary frames for the muhurtham, sized so the family on stage and the guests can both see.",
      art: () => `<rect width="640" height="440" fill="#1F4A2C"/><rect x="170" y="140" width="28" height="240" fill="#E9A825"/><rect x="442" y="140" width="28" height="240" fill="#E9A825"/><path d="M140 140h360l-44-64H184z" fill="#C8321E"/><path d="M240 76 320 26l80 50z" fill="#E9A825"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M${210 + i * 20} 140v${70 + Math.abs(5.5 - i) * -6 + 30}" stroke="#F7F3E8" stroke-width="2" stroke-dasharray="2 6"/>`).join("") },
    neon: { t: "Neon & panels", p: "Arched panels with a neon name or message. Built for photos: sangeets, birthdays and after-parties.",
      art: () => `<rect width="640" height="440" fill="#1C1440"/><path d="M150 380V200a60 60 0 0 1 120 0v180z" fill="#2B2160"/><path d="M260 380V150a60 60 0 0 1 120 0v230z" fill="#3A2C80"/><path d="M370 380V200a60 60 0 0 1 120 0v180z" fill="#2B2160"/><text x="320" y="250" text-anchor="middle" font-family="Syne" font-weight="800" font-size="44" fill="#FFD6F2" style="filter:drop-shadow(0 0 8px #FF4FB8)">let's dance</text>` },
    entrance: { t: "Entrance arch", p: "A welcome arch with names and flowers, so the event starts at the door rather than at the stage.",
      art: () => `<rect width="640" height="440" fill="#2a080e"/><path d="M200 400V200a120 120 0 0 1 240 0v200" fill="none" stroke="#C9A05B" stroke-width="16"/>` + Array.from({ length: 26 }, (_, i) => { const a = Math.PI * i / 25; return `<circle cx="${320 - Math.cos(a) * 120}" cy="${200 - Math.sin(a) * 120}" r="13" fill="${["#FFF1D0", "#E8A0A8", "#E9A825"][i % 3]}"/>`; }).join("") + `<text x="320" y="300" text-anchor="middle" font-family="Syne" font-weight="800" font-size="30" fill="#FFF1D0">Welcome</text>` }
  };
  const show = k => {
    const L = LOOKS[k];
    $(".frame", W).innerHTML = `<svg viewBox="0 0 640 440" role="img" aria-label="${L.t} backdrop">${L.art()}</svg>`;
    $(".w-title", W).textContent = L.t; $(".w-text", W).textContent = L.p;
    $(".w-cta", W).href = waLink(`Hi JR Events, I'd like a quote for a ${L.t.toLowerCase()} backdrop.`);
    $$(".chip", W).forEach(c => c.setAttribute("aria-pressed", String(c.dataset.look === k)));
  };
  $(".chips", W).addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) show(b.dataset.look); });
  show("floral");
}

/* ---------- booking forms → WhatsApp ---------- */
/* event dates can't be in the past (local date, not UTC) */
{ const d = new Date(), today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  $$("form[data-wa-form] input[type=date]").forEach(i => { i.min = today; }); }
$$("form[data-wa-form]").forEach(form => form.addEventListener("submit", e => {
  e.preventDefault();
  if (!form.reportValidity()) return;
  const f = new FormData(form), lines = ["Hi JR Events, I'd like to book an event."];
  const services = f.getAll("services");
  for (const [k, v] of f.entries()) if (k !== "services" && String(v).trim()) lines.push(`${k}: ${v}`);
  if (services.length) lines.push(`Services: ${services.join(", ")}`);
  const url = waLink(lines.join("\n"));
  track("Booking form sent", { page: location.pathname.split("/").pop() || "index.html", occasion: String(f.get("Occasion") || "not given") });
  form.reset();
  try { window.open(url, "_blank", "noopener"); } catch (err) { /* some embedded viewers block pop-ups; the link below still works */ }
  const note = $(".form-note", form);
  if (note) {
    note.textContent = "Your message is ready. If WhatsApp didn't open, use this link: ";
    const a = document.createElement("a");
    a.href = url; a.target = "_blank"; a.rel = "noopener"; a.className = "link";
    a.textContent = "Open WhatsApp with my details";
    note.appendChild(a);
  }
}));

/* ---------- futuristic touches ---------- */
/* light that follows the pointer across the page */
if (!reduce && matchMedia("(pointer: fine)").matches) {
  let raf = 0;
  addEventListener("pointermove", e => {
    if (raf) return;
    raf = requestAnimationFrame(() => { root.style.setProperty("--px", e.clientX + "px"); root.style.setProperty("--py", e.clientY + "px"); raf = 0; });
  }, { passive: true });

  /* posters tilt toward the pointer with a moving glare */
  document.addEventListener("pointermove", e => {
    const p = e.target.closest(".poster"); if (!p || p.closest(".lb")) return;
    const r = p.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    p.style.setProperty("--ry", ((x - .5) * 12).toFixed(2) + "deg");
    p.style.setProperty("--rx", ((.5 - y) * 10).toFixed(2) + "deg");
    p.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
    p.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
  });
  document.addEventListener("pointerout", e => {
    const p = e.target.closest(".poster"); if (!p || p.contains(e.relatedTarget)) return;
    ["--rx", "--ry"].forEach(v => p.style.setProperty(v, "0deg"));
  });
}

/* digital pass code on the booking ticket (decorative) */
$$(".barcode").forEach(el => {
  const N = 21, r = rnd(42); let cells = "";
  const finder = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" fill="#12040A"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#12040A"/>`;
  const inFinder = (x, y) => (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!inFinder(x, y) && r() > .52) cells += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
  el.innerHTML = `<svg viewBox="0 0 ${N} ${N}" shape-rendering="crispEdges" aria-hidden="true"><g fill="#12040A">${cells}</g>${finder(0, 0)}${finder(N - 7, 0)}${finder(0, N - 7)}</svg>`;
});
