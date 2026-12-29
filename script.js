// Merender halaman dari data/config.js. Isi website cukup diubah di config.js.
const C = window.CONFIG;
const ICONS = {"menu": "<path d=\"M4 5h16\" /><path d=\"M4 12h16\" /><path d=\"M4 19h16\" />", "x": "<path d=\"M18 6 6 18\" /><path d=\"m6 6 12 12\" />", "user-round": "<circle cx=\"12\" cy=\"8\" r=\"5\" /><path d=\"M20 21a8 8 0 0 0-16 0\" />", "graduation-cap": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /><path d=\"M22 10v6\" /><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />", "network": "<rect x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\" /><rect x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\" /><rect x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1\" /><path d=\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\" /><path d=\"M12 12V8\" />", "monitor": "<rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\" /><line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\" /><line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\" />", "server": "<rect width=\"20\" height=\"8\" x=\"2\" y=\"2\" rx=\"2\" ry=\"2\" /><rect width=\"20\" height=\"8\" x=\"2\" y=\"14\" rx=\"2\" ry=\"2\" /><line x1=\"6\" x2=\"6.01\" y1=\"6\" y2=\"6\" /><line x1=\"6\" x2=\"6.01\" y1=\"18\" y2=\"18\" />", "shield-check": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /><path d=\"m9 12 2 2 4-4\" />", "award": "<path d=\"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526\" /><circle cx=\"12\" cy=\"8\" r=\"6\" />", "mail": "<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\" /><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\" />", "message-circle": "<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\" />", "linkedin": "<path d=\"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z\" /><rect width=\"4\" height=\"12\" x=\"2\" y=\"9\" /><circle cx=\"4\" cy=\"4\" r=\"2\" />", "map-pin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" /><circle cx=\"12\" cy=\"10\" r=\"3\" />", "send": "<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\" /><path d=\"m21.854 2.147-10.94 10.939\" />"};
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (m) => `&#${m.charCodeAt(0)};`);
const icon = (n, cls = "size-5") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
const each = (list, fn) => list.map(fn).join("");
const card = "rounded-xl border border-border bg-card";
const box = "flex size-11 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 text-primary";
const PILL = { primary: "rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5 font-mono text-xs text-primary", success: "rounded-full border border-success/40 bg-success/10 px-3 py-1.5 font-mono text-xs text-success" };
const section = (id, eyebrow, title, body) => `<section id="${id}" class="py-14 sm:py-20"><p class="font-mono text-xs uppercase tracking-[0.2em] text-primary">${eyebrow}</p><h2 class="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">${esc(title)}</h2><div class="mt-7 sm:mt-9">${body}</div></section>`;

const { hero, about, contact } = C;
const cta = "flex min-h-12 items-center justify-center rounded-lg px-6 text-base font-semibold";

const header = `<header class="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
<nav aria-label="Main" class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
<a href="#top" class="flex min-h-11 items-center gap-2.5 font-semibold"><span class="dot-glow size-2 shrink-0 rounded-full bg-success" aria-hidden="true"></span><span>${esc(C.brand)}</span></a>
<div class="hidden items-center gap-1 lg:flex">${each(C.nav, (n) => `<a href="#${n.id}" data-nav="${n.id}" class="flex min-h-11 items-center rounded-md px-3 text-sm transition-colors hover:text-foreground text-muted-foreground">${esc(n.label)}</a>`)}
<a href="#${C.navCta.id}" class="ml-3 flex min-h-11 items-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90">${esc(C.navCta.label)}</a></div>
<button id="menu-btn" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu" class="flex size-11 items-center justify-center rounded-lg border border-border bg-card text-foreground lg:hidden">${icon("menu")}</button>
</nav>
<div id="mobile-menu" hidden class="border-t border-border bg-surface lg:hidden"><div class="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6">${each(C.nav, (n) => `<a href="#${n.id}" data-nav="${n.id}" class="flex min-h-12 items-center rounded-lg px-3 text-base hover:bg-card text-foreground">${esc(n.label)}</a>`)}
<a href="#${C.navCta.id}" class="mt-2 flex min-h-12 items-center justify-center rounded-lg bg-primary px-4 text-base font-semibold text-primary-foreground">${esc(C.navCta.label)}</a></div></div></header>`;

const placeholder = `<div class="flex size-full flex-col items-center justify-center gap-3 text-muted-foreground">${icon("user-round", "size-12 opacity-40")}<span class="font-mono text-3xl font-medium tracking-widest text-foreground/70">${esc(C.initials)}</span></div>`;

const heroHtml = `<section class="grid items-center gap-10 pb-8 pt-10 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16"><div class="min-w-0">
<p class="inline-flex max-w-full items-center gap-2 rounded-full border border-success/40 bg-success/10 px-3 py-1.5 font-mono text-xs text-success"><span class="size-1.5 shrink-0 rounded-full bg-success" aria-hidden="true"></span><span class="min-w-0">${esc(hero.status)}</span></p>
<h1 class="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">${esc(hero.name)}</h1>
<p class="mt-3 font-mono text-base text-primary sm:text-lg">${esc(hero.role)}</p>
<p class="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">${esc(hero.summary)}</p>
<div class="mt-7 flex flex-col gap-3 sm:flex-row"><a href="#${hero.primaryCta.target}" class="${cta} bg-primary text-primary-foreground shadow-(--shadow-glow) transition-opacity hover:opacity-90">${esc(hero.primaryCta.label)}</a><a href="#${hero.secondaryCta.target}" class="${cta} border border-primary/50 text-primary hover:bg-primary/10">${esc(hero.secondaryCta.label)}</a></div></div>
<div class="mx-auto aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-2xl border border-border bg-card p-2 lg:max-w-[340px]"><div id="photo" class="relative size-full overflow-hidden rounded-xl bg-card-raised">${C.profilePhotoUrl ? `<img src="${esc(C.profilePhotoUrl)}" alt="Portrait of ${esc(hero.name)}" fetchpriority="high" class="size-full object-cover object-top">` : placeholder}</div></div></section>
<ul class="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">${each(C.stats, (s) => `<li class="${card} p-4 sm:p-5"><p class="text-xl font-bold sm:text-2xl">${esc(s.value)}</p><p class="mt-1 text-sm text-muted-foreground">${esc(s.label)}</p></li>`)}</ul>`;

const aboutHtml = `<div class="grid gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]"><div class="${card} p-5 sm:p-7"><p class="text-base leading-relaxed text-muted-foreground">${esc(about.text)}</p></div>
<div class="${card} p-5 sm:p-7"><div class="${box}">${icon("graduation-cap")}</div><p class="mt-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">Education</p><h3 class="mt-1 text-lg font-semibold">${esc(about.education.school)}</h3><p class="mt-1 text-sm text-muted-foreground">${esc(about.education.degree)}</p><p class="mt-3 font-mono text-xs text-primary">${esc(about.education.period)}</p></div></div>`;

const jobs = `<ol class="relative ml-1.5 border-l border-border pl-5 sm:ml-3 sm:pl-8">${each(C.experience, (j) => `<li class="relative pb-5 last:pb-0"><span class="absolute -left-[26px] top-6 size-2.5 rounded-full bg-primary ring-4 ring-background sm:-left-[38px]" aria-hidden="true"></span><article class="${card} p-5 sm:p-6"><div class="flex flex-wrap items-start justify-between gap-x-4 gap-y-3"><div class="min-w-0"><h3 class="text-lg font-semibold">${esc(j.role)}</h3><p class="mt-0.5 text-sm text-muted-foreground">${esc(j.company)}</p></div><div class="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end"><span class="rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-xs text-primary">${esc(j.type)}</span><span class="font-mono text-xs text-muted-foreground">${esc(j.period)}</span></div></div><ul class="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-muted-foreground marker:text-primary">${each(j.points, (p) => `<li>${esc(p)}</li>`)}</ul></article></li>`)}</ol>`;

const projectIcons = ["network", "monitor", "server", "shield-check"];
const projects = `<div class="grid gap-5 md:grid-cols-2">${each(C.achievements, (a, i) => `<article class="${card} p-5 sm:p-6"><div class="flex flex-wrap items-center justify-between gap-3"><div class="${box}">${icon(projectIcons[i % 4])}</div><span class="rounded-full border border-primary/40 px-2.5 py-1 font-mono text-xs text-primary">${esc(a.tag)}</span></div><h3 class="mt-4 text-lg font-semibold">${esc(a.title)}</h3><p class="mt-2 text-[15px] leading-relaxed text-muted-foreground">${esc(a.text)}</p></article>`)}</div>`;

const chips = (items, tone, mt) => `<ul class="${mt} flex flex-wrap gap-2">${each(items, (s) => `<li class="${PILL[tone]}">${esc(s)}</li>`)}</ul>`;
const skills = `<div class="grid gap-5 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]"><div class="${card} p-5 sm:p-6"><p class="font-mono text-xs uppercase tracking-widest text-primary">Hard Skills</p><div class="mt-4 space-y-5">${each(C.hardSkills, (g) => `<div><h3 class="text-sm font-semibold">${esc(g.group)}</h3>${chips(g.items, "primary", "mt-2.5")}</div>`)}</div></div><div class="${card} p-5 sm:p-6"><p class="font-mono text-xs uppercase tracking-widest text-success">Soft Skills</p>${chips(C.softSkills, "success", "mt-4")}</div></div>`;

const certs = `<div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">${each(C.certifications, (c, i) => `<article class="flex flex-col overflow-hidden ${card}"><div class="aspect-[16/10] w-full bg-frame">${c.imageUrl ? `<button type="button" data-zoom="${i}" aria-label="Zoom certificate: ${esc(c.title)}" class="block size-full cursor-zoom-in"><img src="${esc(c.imageUrl)}" alt="${esc(c.title)} certificate" loading="lazy" class="size-full object-contain"></button>` : `<div class="flex size-full flex-col items-center justify-center gap-2 text-muted-foreground">${icon("award", "size-9 opacity-50")}<span class="font-mono text-xs">Certificate image</span></div>`}</div><div class="flex flex-1 flex-col gap-1 p-5"><p class="font-mono text-xs text-muted-foreground">${esc(c.issuer)}</p><h3 class="text-base font-semibold">${esc(c.title)}</h3>${c.fileUrl ? `<a href="${esc(c.fileUrl)}" target="_blank" rel="noopener noreferrer" class="mt-3 inline-flex min-h-11 items-center self-start rounded-lg border border-primary/50 px-4 text-sm font-medium text-primary hover:bg-primary/10">View Certificate ↗</a>` : ""}</div></article>`)}</div>`;

const contacts = [
  ["mail", "Email", contact.email, `mailto:${contact.email}`],
  ["message-circle", "WhatsApp", contact.whatsappLabel, contact.whatsappUrl],
  ["linkedin", "LinkedIn", contact.linkedinLabel, contact.linkedinUrl],
  ["map-pin", "Location", contact.location],
];
const row = "flex min-h-16 items-center gap-3.5 rounded-xl border border-border bg-card p-3.5";
const field = (name, label, attrs, area) => {
  const cls = "w-full rounded-lg border border-border bg-background px-3.5 py-3 text-base text-foreground placeholder:text-muted-foreground/60 outline-hidden focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-ring/30";
  return `<div><label for="contact-${name}" class="mb-1.5 block font-mono text-xs text-muted-foreground">${label}</label>${area ? `<textarea id="contact-${name}" name="${name}" ${attrs} class="${cls} resize-y"></textarea>` : `<input id="contact-${name}" name="${name}" ${attrs} class="${cls}">`}<p id="contact-${name}-error" hidden class="mt-1.5 text-sm text-destructive"></p></div>`;
};
const contactHtml = `<div class="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-2"><div class="min-w-0"><p class="max-w-md text-base leading-relaxed text-muted-foreground">${esc(contact.text)}</p><ul class="mt-6 flex flex-col gap-3">${each(contacts, ([ic, label, value, href]) => {
  const body = `<span class="shrink-0 ${box}">${icon(ic)}</span><span class="min-w-0"><span class="block font-mono text-xs uppercase tracking-widest text-muted-foreground">${label}</span><span class="block wrap-anywhere text-[15px] font-medium">${esc(value)}</span></span>`;
  const ext = href?.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : "";
  return `<li>${href ? `<a href="${esc(href)}" ${ext} class="${row} transition-colors hover:border-primary/60">${body}</a>` : `<div class="${row}">${body}</div>`}</li>`;
})}</ul></div>
<form id="contact-form" novalidate class="${card} p-5 sm:p-6"><h3 class="text-lg font-semibold">Send Message</h3><div class="mt-5 flex flex-col gap-4">
${field("name", "Name", 'autocomplete="name" maxlength="100"')}${field("email", "Email", 'type="email" autocomplete="email" maxlength="255"')}${field("message", "Message", 'rows="5" maxlength="2000"', true)}
<div class="hidden" aria-hidden="true"><input name="company" tabindex="-1" autocomplete="off"></div>
<button type="submit" class="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60">${icon("send", "size-4")}<span>Send Message!</span></button>
<div id="form-status" role="status" aria-live="polite"></div></div></form></div>`;

const dialog = `<dialog id="lightbox" aria-labelledby="lightbox-title" class="fixed inset-4 m-auto h-fit w-auto max-h-[calc(100dvh-2rem)] max-w-4xl flex-col rounded-xl border border-border bg-card p-3 text-foreground outline-hidden open:flex backdrop:bg-background/90 backdrop:backdrop-blur-sm">
<div class="flex items-center justify-between gap-3 pb-3 pl-2"><h2 id="lightbox-title" class="min-w-0 truncate text-base font-semibold"></h2><button type="button" id="lightbox-close" aria-label="Close" class="flex size-11 shrink-0 items-center justify-center rounded-lg border border-border bg-card-raised hover:text-primary">${icon("x")}</button></div>
<img id="lightbox-img" alt="" class="min-h-0 w-full flex-1 rounded-lg bg-frame object-contain"></dialog>`;

document.getElementById("top").innerHTML = header +
  `<main class="mx-auto max-w-6xl px-4 sm:px-6">${heroHtml}
${section("about", "About", about.title, aboutHtml)}
${section("experience", "Experience", C.experienceTitle, jobs)}
${section("achievements", "Featured Projects", C.achievementsTitle, projects)}
${section("skills", "Skills", C.skillsTitle, skills)}
${section("certifications", "Certifications", "Certifications", certs)}
${section("contact", "Contact", contact.title, contactHtml)}
</main><footer class="border-t border-border py-8"><p class="px-4 text-center font-mono text-xs text-muted-foreground">${esc(C.footer)}</p></footer>${dialog}`;

const $ = (id) => document.getElementById(id);

// Foto gagal dimuat → tampilkan inisial
const img = document.querySelector("#photo img");
if (img) {
  const fail = () => ($("photo").innerHTML = placeholder);
  img.onerror = fail;
  if (img.complete && !img.naturalWidth) fail();
}

// Menu HP
const menu = $("mobile-menu"), btn = $("menu-btn");
const setMenu = (open) => {
  menu.hidden = !open;
  btn.setAttribute("aria-expanded", open);
  btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  btn.innerHTML = icon(open ? "x" : "menu");
};
btn.onclick = () => setMenu(menu.hidden);
menu.onclick = (e) => e.target.closest("a") && setMenu(false);
addEventListener("keydown", (e) => e.key === "Escape" && !menu.hidden && setMenu(false));

// Highlight menu aktif
const observer = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) {
    if (!isIntersecting) continue;
    document.querySelectorAll("[data-nav]").forEach((a) => {
      const on = a.dataset.nav === target.id;
      const idle = a.closest("#mobile-menu") ? "text-foreground" : "text-muted-foreground";
      a.classList.toggle("text-primary", on);
      a.classList.toggle(idle, !on);
      on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
    });
  }
}, { rootMargin: "-35% 0px -60% 0px" });
document.querySelectorAll("section[id]").forEach((s) => observer.observe(s));
if (location.hash) $(location.hash.slice(1))?.scrollIntoView();

// Lightbox sertifikat: tutup lewat X, klik area luar, atau Escape
const box_ = $("lightbox");
document.addEventListener("click", (e) => {
  const z = e.target.closest("[data-zoom]");
  if (!z) return;
  const c = C.certifications[z.dataset.zoom];
  $("lightbox-title").textContent = c.title;
  $("lightbox-img").src = c.imageUrl;
  $("lightbox-img").alt = `${c.title} certificate`;
  box_.showModal();
});
$("lightbox-close").onclick = () => box_.close();
box_.onclick = (e) => {
  const r = box_.getBoundingClientRect();
  if (e.target === box_ && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) box_.close();
};

// Form kontak: Web3Forms → Formspree → fallback aplikasi email
const form = $("contact-form"), status = $("form-status"), submit = form.querySelector("[type=submit]");
const EMAIL = /^(?!\.)(?!.*\.\.)[\w'+\-.]*[\w+-]@([a-z0-9][a-z0-9-]*\.)+[a-z]{2,}$/i;
const note = (tone, html) => (status.innerHTML = `<p class="rounded-lg border p-3 text-sm ${tone === "ok" ? "border-success/40 bg-success/10 text-success" : "border-destructive/40 bg-destructive/10 text-destructive"}">${html}</p>`);

form.onsubmit = async (e) => {
  e.preventDefault();
  if (submit.disabled) return;
  const data = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
  const errors = {
    name: !data.name && "Please enter your name.",
    email: !data.email ? "Please enter your email." : !EMAIL.test(data.email) && "Please enter a valid email address.",
    message: !data.message && "Please write a message.",
  };
  for (const [key, msg] of Object.entries(errors)) {
    const p = $(`contact-${key}-error`), el = $(`contact-${key}`);
    p.hidden = !msg;
    p.textContent = msg || "";
    msg ? el.setAttribute("aria-invalid", "true") : el.removeAttribute("aria-invalid");
    msg ? el.setAttribute("aria-describedby", p.id) : el.removeAttribute("aria-describedby");
  }
  status.innerHTML = "";
  if (Object.values(errors).some(Boolean)) return;
  if (data.company) return form.reset(); // bot

  const { web3formsKey, formspreeId } = contact;
  const subject = `Portfolio message from ${data.name}`;
  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${data.message}\n\n${data.name} (${data.email})`)}`;
  if (!web3formsKey && !formspreeId) {
    location.href = mailto;
    return note("ok", `Opening your email app. Press Send there to deliver the message. Nothing opened? Email ${esc(contact.email)}.`);
  }
  const label = submit.querySelector("span");
  submit.disabled = true;
  label.textContent = "Sending…";
  try {
    const { name, email, message } = data;
    const res = await fetch(web3formsKey ? "https://api.web3forms.com/submit" : `https://formspree.io/f/${formspreeId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ name, email, message, subject, ...(web3formsKey && { access_key: web3formsKey }) }),
    });
    const out = await res.json();
    if (!res.ok || out.success === false) throw new Error();
    form.reset();
    note("ok", "Thank you! Your message has been sent.");
  } catch {
    note("err", `Your message could not be sent. <a class="underline" href="${esc(mailto)}">Send it by email instead</a>.`);
  }
  submit.disabled = false;
  label.textContent = "Send Message!";
};
