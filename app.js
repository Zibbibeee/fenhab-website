const routes = ["home", "about", "windows", "doors", "siding", "cleaning", "gallery", "contact"];
const windowTypeRoutes = ["awning", "bay-bow", "casement", "end-vent", "slider", "hung"];
const doorTypeRoutes = ["front", "patio", "garage"];
const financeUrl = "https://canadianfinancialpartners.com/partner/fenhab-solutions";
const socials = [
  ["Facebook", "https://www.facebook.com/fenhabwindows", "FB"],
  ["Instagram", "https://www.instagram.com/fenhabsolutions", "IG"],
  ["YouTube", "https://www.youtube.com/@FENHABSolutionsINC-h7z", "YT"]
];

let lang = localStorage.getItem("fenhab-lang") || "en";
let t = {};

const app = document.querySelector("#app");
const navLinks = document.querySelector("#navLinks");
const languageSwitcher = document.querySelector("#languageSwitcher");
const menuToggle = document.querySelector("#menuToggle");
const headerCta = document.querySelector("#headerCta");
const stickyQuote = document.querySelector("#stickyQuote");
const siteFooter = document.querySelector("#siteFooter");

const image = {
  hero: "/pictures/main_picture.jpg",
  about: "/pictures/About_us1.jpg",
  windows: "/pictures/windows_page.jpeg",
  doors: "/pictures/entry-door.jpg",
  siding: "/pictures/siding_m.png",
  cleaning: "/pictures/window_cleaning.jpeg",
  gallery: "/live-pictures/project-g.png",
  contact: "/pictures/contact.jpeg"
};

const productImages = {
  casement: "/pictures/casement-window.webp",
  awning: "/pictures/awning_window_2.jpeg",
  slider: "/pictures/Double_Slider_Window.jpg",
  hung: "/pictures/Hung_windows.jpg",
  bay: "/pictures/Bay_and_Bow_window.jpg",
  endVent: "/pictures/end-vent-slider-tilt-windows-1.webp",
  front: "/pictures/Front_door.jpg",
  patio: "/pictures/Patio_door.jpg",
  garage: "/pictures/garage_door.jpg",
  siding: "/pictures/siding_m.png",
  exteriorSupport: "/pictures/Siding-Options.jpg",
  cleaning: "/pictures/window_cleaning.jpeg"
};

const windowTypeImages = [
  productImages.awning,
  productImages.bay,
  productImages.casement,
  productImages.endVent,
  productImages.slider,
  productImages.hung
];

const doorTypeImages = [
  productImages.front,
  productImages.patio,
  productImages.garage
];

const cleaningImages = [
  "/pictures/window_cleaning.jpeg",
  "/pictures/window-cleaning-service.jpg",
  "/pictures/comfortable-at-home-window.jpg"
];

const liveGalleryImages = [
  ["windows", "/pictures/awning_window_2.jpeg"],
  ["windows", "/pictures/Bay_and_Bow_window.jpg"],
  ["windows", "/pictures/casement-window.webp"],
  ["projects", "/live-pictures/what-we-deliver-d3.png"],
  ["projects", "/live-pictures/what-we-deliver-d45.png"],
  ["doors", "/live-pictures/door-project.png"],
  ["projects", "/live-pictures/project-g.png"],
  ["doors", "/live-pictures/project-po623.png"],
  ["projects", "/live-pictures/siding-project.png"],
  ["windows", "/pictures/end-vent-slider-tilt-windows-1.webp"],
  ["windows", "/pictures/Double_Slider_Window.jpg"],
  ["projects", "/live-pictures/before-after-copy3.png"]
];

function routeFromPath() {
  const parts = location.pathname.split("/").filter(Boolean);
  const pathLang = ["en", "fr"].includes(parts[0]) ? parts[0] : null;
  if (pathLang) lang = pathLang;
  const section = parts[1];
  const child = parts[2];
  const page = section === "windows" && windowTypeRoutes.includes(child)
    ? `windows/${child}`
    : section === "doors" && doorTypeRoutes.includes(child)
    ? `doors/${child}`
    : routes.includes(section) ? section : "home";
  return { lang, page, hasLang: Boolean(pathLang) };
}

function pathFor(nextLang = lang, page = routeFromPath().page) {
  return `/${nextLang}/${page === "home" ? "" : page}`;
}

async function loadTranslations(nextLang) {
  const response = await fetch(`/locales/${nextLang}.json`);
  t = await response.json();
  document.documentElement.lang = nextLang;
  document.title = t.meta.title;
  document.querySelector("meta[name='description']").setAttribute("content", t.meta.description);
}

function closeMenu() {
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

async function go(page, nextLang = lang, replace = false, hash = "") {
  const url = `${pathFor(nextLang, page)}${hash ? `#${hash}` : ""}`;
  if (replace) history.replaceState({}, "", url);
  else history.pushState({}, "", url);
  lang = nextLang;
  localStorage.setItem("fenhab-lang", lang);
  await render();
  closeMenu();
  const target = hash ? document.getElementById(hash) : null;
  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  else scrollTo({ top: 0, behavior: "smooth" });
}

function link(page, text, extra = "") {
  const currentPage = routeFromPath().page;
  const active = currentPage === page
    || (page === "windows" && currentPage.startsWith("windows/"))
    || (page === "doors" && currentPage.startsWith("doors/"));
  return `<a class="nav-item ${active ? "active" : ""} ${extra}" href="${pathFor(lang, page)}" data-route="${page}">${text}</a>`;
}

function renderNav() {
  const nav = t.nav;
  const brandLink = document.querySelector(".brand");
  brandLink.href = pathFor(lang, "home");
  brandLink.dataset.route = "home";
  navLinks.innerHTML = [
    link("home", nav.home),
    link("about", nav.about),
    dropdown(nav.windows, [
      ["windows/awning", nav.awning], ["windows/bay-bow", nav.bayBow], ["windows/casement", nav.casement],
      ["windows/end-vent", nav.endVent], ["windows/slider", nav.slider], ["windows/hung", nav.hung]
    ], "windows"),
    dropdown(nav.doors, [["doors/front", nav.front], ["doors/patio", nav.patio], ["doors/garage", nav.garage]], "doors"),
    link("siding", nav.siding),
    link("cleaning", nav.cleaning),
    link("gallery", nav.gallery),
    link("contact", nav.contact)
  ].join("");

  languageSwitcher.innerHTML = ["en", "fr"].map(code =>
    `<button class="lang-btn ${code === lang ? "active" : ""}" type="button" data-lang="${code}">${code.toUpperCase()}</button>`
  ).join("");

  headerCta.textContent = t.cta.discount;
  headerCta.href = `/${lang}/contact#quote`;
  headerCta.dataset.route = "contact";
  headerCta.dataset.hash = "quote";
  stickyQuote.textContent = t.cta.quote;
  stickyQuote.href = `/${lang}/contact#quote`;
  stickyQuote.dataset.route = "contact";
  stickyQuote.dataset.hash = "quote";
}

function renderFooter() {
  const quickLinks = [
    ["home", t.nav.home],
    ["about", t.nav.about],
    ["windows", t.nav.windows],
    ["doors", t.nav.doors],
    ["siding", t.nav.siding],
    ["gallery", t.nav.gallery],
    ["contact", t.nav.contact]
  ];
  const services = [
    t.nav.awning,
    t.nav.casement,
    t.nav.front,
    t.nav.patio,
    t.nav.cleaning
  ];
  siteFooter.innerHTML = `<div class="footer-inner">
    <div class="footer-brand">
      <a class="footer-logo" href="${pathFor(lang, "home")}" data-route="home">
        <img src="/pictures/Logo.jpg" alt="${t.brand} logo">
      </a>
      <p>${t.footer.summary}</p>
      <div class="footer-socials">
        ${socials.map(([name, url, label]) => `<a class="footer-social" href="${url}" target="_blank" rel="noopener" aria-label="${name}">${socialIcon(label)}</a>`).join("")}
      </div>
    </div>
    <div class="footer-column">
      <h3>${t.footer.quickLinks}</h3>
      ${quickLinks.map(([page, label]) => `<a href="${pathFor(lang, page)}" data-route="${page}">${label}</a>`).join("")}
    </div>
    <div class="footer-column">
      <h3>${t.footer.services}</h3>
      ${services.map(label => `<span>${label}</span>`).join("")}
    </div>
    <div class="footer-column footer-contact">
      <h3>${t.footer.contact}</h3>
      <a href="tel:6134541237">613-454-1237</a>
      <a href="mailto:info@fenhabsolutions.ca">info@fenhabsolutions.ca</a>
      <span>850 Industrial Ave Unit 11, Ottawa, ON</span>
      <a class="btn btn-accent footer-btn" href="/${lang}/contact#quote" data-route="contact" data-hash="quote">${t.scheduler.button}</a>
    </div>
    <div class="footer-column footer-hours">
      <h3>${t.footer.hoursTitle}</h3>
      ${t.footer.hours.map(item => `<span>${item}</span>`).join("")}
      <small>${t.footer.appointment}</small>
    </div>
  </div>
  <div class="footer-bottom">
    <span>${t.footer.rights}</span>
    <span>${t.footer.region}</span>
  </div>`;
}

function socialIcon(label) {
  const icons = {
    FB: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.2 8.1H16V5.2c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.6v2.6H6v3.3h2.8V24h3.4v-8.4H15l.5-3.3h-3.3V10c0-1 .3-1.9 2-1.9Z"/></svg>`,
    IG: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 2h9.6C19.7 2 22 4.3 22 7.2v9.6c0 2.9-2.3 5.2-5.2 5.2H7.2C4.3 22 2 19.7 2 16.8V7.2C2 4.3 4.3 2 7.2 2Zm0 2C5.4 4 4 5.4 4 7.2v9.6C4 18.6 5.4 20 7.2 20h9.6c1.8 0 3.2-1.4 3.2-3.2V7.2C20 5.4 18.6 4 16.8 4H7.2Zm4.8 3.3a4.7 4.7 0 1 1 0 9.4 4.7 4.7 0 0 1 0-9.4Zm0 2a2.7 2.7 0 1 0 0 5.4 2.7 2.7 0 0 0 0-5.4Zm5-2.4a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z"/></svg>`,
    YT: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 7.1a3 3 0 0 0-2.1-2.1C17.6 4.5 12 4.5 12 4.5s-5.6 0-7.5.5a3 3 0 0 0-2.1 2.1C2 9 2 12 2 12s0 3 .4 4.9a3 3 0 0 0 2.1 2.1c1.9.5 7.5.5 7.5.5s5.6 0 7.5-.5a3 3 0 0 0 2.1-2.1C22 15 22 12 22 12s0-3-.4-4.9ZM10 15.5v-7l6 3.5-6 3.5Z"/></svg>`
  };
  return icons[label] || label;
}

function dropdown(label, items, route = "") {
  return `<div class="dropdown">
    <button class="dropdown-label" type="button" ${route ? `data-route="${route}"` : ""}>${label}<span>+</span></button>
    <div class="dropdown-menu">
      ${items.map(([page, itemLabel]) => `<a href="${pathFor(lang, page)}" data-route="${page}">${itemLabel}</a>`).join("")}
    </div>
  </div>`;
}

function buttons(includeFinance = false) {
  const primary = `<a class="btn btn-primary" href="/${lang}/contact#quote" data-route="contact" data-hash="quote">${t.cta.quote}</a>`;
  const discount = `<a class="btn btn-accent" href="/${lang}/contact#quote" data-route="contact" data-hash="quote">${t.cta.discount}</a>`;
  const call = `<a class="btn btn-outline" href="tel:6134541237">${t.cta.call}</a>`;
  const finance = `<a class="btn btn-primary" target="_blank" rel="noopener" href="${financeUrl}">${t.cta.apply}</a>`;
  return `<div class="button-row">${includeFinance ? finance : primary}${discount}${call}</div>`;
}

function sectionHead(title, body = "") {
  return `<div class="section-head reveal"><h2>${title}</h2>${body ? `<p>${body}</p>` : ""}</div>`;
}

function card(item, img, route = null) {
  const body = `<div class="card image-card reveal">
    <div class="image-wrap"><img src="${img}" alt="${item.title}" loading="lazy"></div>
    <div class="card-body"><h3>${item.title}</h3>${item.text ? `<p>${item.text}</p>` : ""}</div>
  </div>`;
  return route ? `<a href="${pathFor(lang, route)}" data-route="${route}">${body}</a>` : body;
}

function home() {
  return `<div class="page-fade">
    <section class="hero">
      <img src="${image.hero}" alt="${t.home.hero.title}">
      <div class="hero-content reveal">
        <p class="eyebrow">${t.brand}</p>
        <h1>${t.home.hero.title}</h1>
        <p>${t.home.hero.subtitle}</p>
        ${buttons()}
      </div>
    </section>
    <section class="section">
      <div class="section-inner">
        ${sectionHead(t.home.why.title, t.home.why.text)}
        <div class="grid grid-4">${t.home.why.cards.map((item, i) =>
          `<article class="card icon-card reveal"><div class="icon">${["E", "D", "M", "P"][i]}</div><h3>${item.title}</h3><p>${item.text}</p></article>`
        ).join("")}</div>
      </div>
    </section>
    <section class="section trust-section">
      <div class="section-inner trust-layout">
        <div class="reveal">
          <p class="eyebrow">${t.home.trust.eyebrow}</p>
          <h2>${t.home.trust.title}</h2>
          <p>${t.home.trust.text}</p>
          ${buttons()}
        </div>
        <div class="trust-note reveal">
          <p>${t.home.trust.quote}</p>
          <strong>${t.home.trust.author}</strong>
        </div>
      </div>
    </section>
    <section class="section soft">
      <div class="section-inner">
        ${sectionHead(t.home.windowsTitle)}
        <div class="grid grid-4">${t.windows.items.slice(2, 6).map((item, i) => card(item, [productImages.casement, productImages.endVent, productImages.slider, productImages.hung][i], "windows")).join("")}</div>
        <br><a class="btn btn-outline" href="${pathFor(lang, "windows")}" data-route="windows">${t.cta.windows}</a>
      </div>
    </section>
    <section class="section">
      <div class="section-inner">
        ${sectionHead(t.home.doorsTitle)}
        <div class="grid grid-3">${t.doors.items.map((item, i) => card(item, [productImages.front, productImages.patio, productImages.garage][i], "doors")).join("")}</div>
      </div>
    </section>
    <section class="section soft">
      <div class="section-inner service-band">
        <div class="service-copy reveal">
          ${sectionHead(t.home.servicesTitle, t.home.servicesText)}
          <div class="service-feature-image">
            <img src="${productImages.exteriorSupport}" alt="${t.home.servicesBadge}" loading="lazy">
            <div>
              <strong>${t.home.servicesBadge}</strong>
              <span>${t.home.servicesBadgeText}</span>
            </div>
          </div>
          ${buttons()}
        </div>
        <div class="service-card-grid">${[t.pages.siding, t.pages.cleaning].map((item, i) => {
          const serviceImages = [productImages.siding, productImages.cleaning];
          const serviceRoutes = ["siding", "cleaning"];
          return `<a class="service-tile reveal" href="${pathFor(lang, serviceRoutes[i])}" data-route="${serviceRoutes[i]}">
            <img src="${serviceImages[i]}" alt="${item.title}" loading="lazy">
            <div class="service-tile-body">
              <h3>${item.title}</h3>
              <p>${item.summary}</p>
            </div>
          </a>`;
        }).join("")}</div>
      </div>
    </section>
    <section class="section">
      <div class="section-inner">
        ${sectionHead(t.home.galleryTitle)}
        <div class="masonry">${galleryItems().slice(0, 6).map(item => card(item, item.img, "gallery")).join("")}</div>
        <br><a class="btn btn-outline" href="${pathFor(lang, "gallery")}" data-route="gallery">${t.cta.gallery}</a>
      </div>
    </section>
    ${ctaSection()}
  </div>`;
}

function pageHero(page, title, summary) {
  if (page === "gallery") {
    return `<section class="page-title page-title-clean"><div class="section-inner reveal"><p class="eyebrow">${t.brand}</p><h1>${title}</h1><p>${summary}</p>${buttons()}</div></section>`;
  }
  return `<section class="page-title" style="--page-image:url('${image[page]}')"><div class="section-inner reveal"><p class="eyebrow">${t.brand}</p><h1>${title}</h1><p>${summary}</p>${buttons()}</div></section>`;
}

function standardPage(page) {
  const data = t.pages[page];
  return `<div class="page-fade">${pageHero(page, data.title, data.summary)}<section class="section"><div class="section-inner">${sectionHead(data.heading, data.body)}${buttons()}</div></section>${ctaSection()}</div>`;
}

function aboutPage() {
  const data = t.pages.about;
  return `<div class="page-fade">
    ${pageHero("about", data.title, data.summary)}
    <section class="section about-purpose">
      <div class="section-inner">
        <div class="about-intro reveal">
          <p class="eyebrow">${data.eyebrow}</p>
          <h2>${data.purposeTitle}</h2>
          <div class="purpose-badge" aria-label="${data.badgeLabel}">
            <strong>${data.badgeTop}</strong>
            <span>${data.badgeBottom}</span>
          </div>
        </div>
        <div class="about-story">
          <div class="about-copy reveal">
            ${data.story.map(paragraph => `<p>${paragraph}</p>`).join("")}
          </div>
          <aside class="about-proof reveal">
            <img src="${image.about}" alt="${data.proofTitle}" loading="lazy">
            <div>
              <span>${data.proofEyebrow}</span>
              <h3>${data.proofTitle}</h3>
              <p>${data.proofText}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
    <section class="section soft about-values">
      <div class="section-inner">
        <div class="about-value-grid">
          ${data.values.map((item, index) => `<article class="about-value reveal">
            <span>${String(index + 1).padStart(2, "0")}</span>
            <h3>${item.title}</h3>
            <p>${item.text}</p>
          </article>`).join("")}
        </div>
      </div>
    </section>
    <section class="section about-journey">
      <div class="section-inner reveal">
        <p class="eyebrow">${data.journeyEyebrow}</p>
        <h2>${data.journeyTitle}</h2>
        <p>${data.journeyText}</p>
        ${buttons()}
      </div>
    </section>
  </div>`;
}

function sidingPage() {
  const data = t.pages.siding;
  return `<div class="page-fade">
    ${pageHero("siding", data.title, data.summary)}
    <section class="section window-detail">
      <div class="section-inner window-detail-layout">
        <div class="window-detail-image reveal">
          <img src="${productImages.siding}" alt="${data.title}" loading="lazy">
        </div>
        <div class="window-detail-copy reveal">
          <p class="eyebrow">${data.eyebrow}</p>
          <h2>${data.heading}</h2>
          <p>${data.body}</p>
          <div class="window-benefits">
            ${data.benefits.map(benefit => `<span>${benefit}</span>`).join("")}
          </div>
          ${buttons(true)}
        </div>
      </div>
    </section>
    <section class="section soft">
      <div class="section-inner service-band">
        <div class="service-copy reveal">
          ${sectionHead(data.supportTitle, data.supportText)}
          ${buttons()}
        </div>
        <div class="service-feature-image reveal">
          <img src="${productImages.exteriorSupport}" alt="${data.supportTitle}" loading="lazy">
          <div>
            <strong>${data.supportBadge}</strong>
            <span>${data.supportBadgeText}</span>
          </div>
        </div>
      </div>
    </section>
    ${ctaSection()}
  </div>`;
}

function cleaningPage() {
  const data = t.pages.cleaning;
  return `<div class="page-fade">
    ${pageHero("cleaning", data.title, data.summary)}
    <section class="section cleaning-intro">
      <div class="section-inner cleaning-layout">
        <div class="cleaning-copy reveal">
          <p class="eyebrow">${data.eyebrow}</p>
          <h2>${data.heading}</h2>
          <p>${data.body}</p>
          <p>${data.detail}</p>
          <div class="window-benefits">
            ${data.benefits.map(benefit => `<span>${benefit}</span>`).join("")}
          </div>
          ${buttons()}
        </div>
        <div class="cleaning-photo-stack reveal">
          <img class="cleaning-photo-main" src="${cleaningImages[0]}" alt="${data.mainImageAlt}" loading="lazy">
          <img class="cleaning-photo-accent" src="${cleaningImages[1]}" alt="${data.accentImageAlt}" loading="lazy">
        </div>
      </div>
    </section>
    <section class="section soft">
      <div class="section-inner">
        ${sectionHead(data.servicesTitle, data.servicesText)}
        <div class="grid grid-3">
          ${data.services.map((item, index) => `<article class="card cleaning-service-card reveal">
            <img src="${cleaningImages[index % cleaningImages.length]}" alt="${item.title}" loading="lazy">
            <div class="card-body">
              <span>${String(index + 1).padStart(2, "0")}</span>
              <h3>${item.title}</h3>
              <p>${item.text}</p>
            </div>
          </article>`).join("")}
        </div>
      </div>
    </section>
    <section class="section cleaning-care">
      <div class="section-inner service-band">
        <div class="service-feature-image reveal">
          <img src="${cleaningImages[2]}" alt="${data.careImageAlt}" loading="lazy">
          <div>
            <strong>${data.careBadge}</strong>
            <span>${data.careBadgeText}</span>
          </div>
        </div>
        <div class="service-copy reveal">
          ${sectionHead(data.careTitle, data.careText)}
          <div class="mini-steps cleaning-steps">
            ${data.steps.map((step, index) => `<div><span>${index + 1}</span><strong>${step.title}</strong><p>${step.text}</p></div>`).join("")}
          </div>
          ${buttons()}
        </div>
      </div>
    </section>
    ${ctaSection()}
  </div>`;
}

function productPage(type) {
  const data = type === "windows" ? t.windows : t.doors;
  const imgs = type === "windows"
    ? windowTypeImages
    : doorTypeImages;
  const routes = type === "windows"
    ? windowTypeRoutes.map(slug => `windows/${slug}`)
    : doorTypeRoutes.map(slug => `doors/${slug}`);
  return `<div class="page-fade">${pageHero(type, data.title, data.summary)}
    <section class="section"><div class="section-inner"><div class="grid grid-3">${data.items.map((item, i) => card(item, imgs[i], routes[i])).join("")}</div></div></section>${ctaSection()}</div>`;
}

function windowDetailPage(slug) {
  const index = windowTypeRoutes.indexOf(slug);
  if (index === -1) return productPage("windows");
  const item = t.windows.items[index];
  const detail = t.windows.details[slug];
  return `<div class="page-fade">
    ${pageHero("windows", item.title, item.text)}
    <section class="section window-detail">
      <div class="section-inner window-detail-layout">
        <div class="window-detail-image reveal">
          <img src="${windowTypeImages[index]}" alt="${item.title}" loading="lazy">
        </div>
        <div class="window-detail-copy reveal">
          <p class="eyebrow">${detail.eyebrow}</p>
          <h2>${detail.heading}</h2>
          <p>${detail.body}</p>
          <div class="window-benefits">
            ${detail.benefits.map(benefit => `<span>${benefit}</span>`).join("")}
          </div>
          ${buttons(true)}
        </div>
      </div>
    </section>
    <section class="section soft">
      <div class="section-inner">
        ${sectionHead(t.windows.moreTitle, t.windows.moreText)}
        <div class="grid grid-3">${t.windows.items.map((other, i) => card(other, windowTypeImages[i], `windows/${windowTypeRoutes[i]}`)).join("")}</div>
      </div>
    </section>
    ${ctaSection()}
  </div>`;
}

function doorDetailPage(slug) {
  const index = doorTypeRoutes.indexOf(slug);
  if (index === -1) return productPage("doors");
  const item = t.doors.items[index];
  const detail = t.doors.details[slug];
  return `<div class="page-fade">
    ${pageHero("doors", item.title, item.text)}
    <section class="section window-detail">
      <div class="section-inner window-detail-layout">
        <div class="window-detail-image reveal">
          <img src="${doorTypeImages[index]}" alt="${item.title}" loading="lazy">
        </div>
        <div class="window-detail-copy reveal">
          <p class="eyebrow">${detail.eyebrow}</p>
          <h2>${detail.heading}</h2>
          <p>${detail.body}</p>
          <div class="window-benefits">
            ${detail.benefits.map(benefit => `<span>${benefit}</span>`).join("")}
          </div>
          ${buttons(true)}
        </div>
      </div>
    </section>
    <section class="section soft">
      <div class="section-inner">
        ${sectionHead(t.doors.moreTitle, t.doors.moreText)}
        <div class="grid grid-3">${t.doors.items.map((other, i) => card(other, doorTypeImages[i], `doors/${doorTypeRoutes[i]}`)).join("")}</div>
      </div>
    </section>
    ${ctaSection()}
  </div>`;
}

function galleryItems() {
  return liveGalleryImages.map(([category, img]) => ({
    title: t.gallery.categories[category],
    img
  }));
}

function galleryPage() {
  return `<div class="page-fade">${pageHero("gallery", t.gallery.title, t.gallery.summary)}
    <section class="section"><div class="section-inner">
      <div class="category-pills">${Object.values(t.gallery.categories).map(label => `<span class="pill">${label}</span>`).join("")}</div>
      <div class="masonry">${galleryItems().map(item => card(item, item.img)).join("")}</div>
    </div></section>${ctaSection()}</div>`;
}

function contactPage() {
  return `<div class="page-fade">${pageHero("contact", t.contact.title, t.contact.summary)}
    <section class="section quote-zone" id="quote"><div class="section-inner contact-layout">
      <div class="quote-card reveal">
        <div class="quote-card-head">
          <p class="eyebrow">${t.scheduler.eyebrow}</p>
          <h2>${t.scheduler.title}</h2>
          <p>${t.scheduler.summary}</p>
        </div>
        <form class="schedule-form">
          <div class="form-grid">
            ${["name", "phone", "email"].map(key => `<div class="field"><label for="${key}">${t.contact.form[key]}</label><input id="${key}" name="${key}" ${key === "email" ? "type='email'" : "type='text'"} required></div>`).join("")}
            <div class="field"><label for="service">${t.scheduler.service}</label><select id="service" name="service" required>${t.scheduler.services.map(item => `<option>${item}</option>`).join("")}</select></div>
            <div class="field"><label for="date">${t.scheduler.date}</label><input id="date" name="date" type="date" required></div>
            <div class="field"><label for="time">${t.scheduler.time}</label><select id="time" name="time" required>${t.scheduler.times.map(item => `<option>${item}</option>`).join("")}</select></div>
          </div>
          <div class="field"><label for="message">${t.contact.form.message}</label><textarea id="message" name="message" placeholder="${t.scheduler.placeholder}" required></textarea></div>
          <button class="btn btn-primary btn-wide" type="submit">${t.scheduler.button}</button>
        </form>
      </div>
      <div class="quote-side reveal">
        <div class="quote-promise">
          <p class="eyebrow">${t.scheduler.promiseEyebrow}</p>
          <h3>${t.scheduler.promiseTitle}</h3>
          <p>${t.scheduler.promiseText}</p>
        </div>
        <div class="mini-steps">
          ${t.scheduler.steps.map((step, index) => `<div><span>${index + 1}</span><strong>${step.title}</strong><p>${step.text}</p></div>`).join("")}
        </div>
        <div class="contact-info-image">
          <img src="/pictures/Your_comfort_is_our_priority.jpg" alt="${t.home.trust.title}" loading="lazy">
        </div>
        <div class="contact-list">
          <a href="tel:6134541237">${t.contact.phone}: 613-454-1237</a>
          <a href="mailto:info@fenhabsolutions.ca">${t.contact.email}: info@fenhabsolutions.ca</a>
          <span>${t.contact.address}: 850 Industrial Ave Unit 11, Ottawa, ON</span>
        </div>
        <br>
        <div class="map"><iframe title="${t.contact.map}" loading="lazy" src="https://www.google.com/maps?q=850%20Industrial%20Ave%20Unit%2011%2C%20Ottawa%2C%20ON&output=embed"></iframe></div>
      </div>
    </div></section></div>`;
}

function ctaSection() {
  return `<section class="section dark"><div class="section-inner footer-cta reveal"><p class="eyebrow">${t.scheduler.eyebrow}</p><h2>${t.home.ctaTitle}</h2>${buttons()}</div></section>`;
}

async function render() {
  const current = routeFromPath();
  if (!current.hasLang || !["en", "fr"].includes(current.lang)) {
    go("home", localStorage.getItem("fenhab-lang") || "en", true);
    return;
  }
  await loadTranslations(current.lang);
  renderNav();
  renderFooter();
  const page = current.page;
  app.innerHTML =
    page === "home" ? home() :
    page.startsWith("windows/") ? windowDetailPage(page.split("/")[1]) :
    page === "windows" ? productPage("windows") :
    page.startsWith("doors/") ? doorDetailPage(page.split("/")[1]) :
    page === "doors" ? productPage("doors") :
    page === "siding" ? sidingPage() :
    page === "cleaning" ? cleaningPage() :
    page === "gallery" ? galleryPage() :
    page === "contact" ? contactPage() :
    page === "about" ? aboutPage() :
    standardPage(page);
  setMinimumDate();
  observeReveals();
  if (location.hash) {
    requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }
}

function setMinimumDate() {
  const dateInput = document.querySelector("input[type='date']");
  if (!dateInput) return;
  const today = new Date();
  today.setDate(today.getDate() + 1);
  dateInput.min = today.toISOString().slice(0, 10);
}

function observeReveals() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("in-view");
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el, index) => {
    el.style.setProperty("--reveal-index", index % 6);
    observer.observe(el);
  });
}

document.addEventListener("click", event => {
  const routeEl = event.target.closest("[data-route]");
  const langEl = event.target.closest("[data-lang]");
  if (routeEl) {
    event.preventDefault();
    go(routeEl.dataset.route, lang, false, routeEl.dataset.hash || "");
  }
  if (langEl) {
    const nextLang = langEl.dataset.lang;
    if (nextLang !== lang) go(routeFromPath().page, nextLang);
  }
});

document.addEventListener("submit", event => {
  if (event.target.matches("form")) {
    event.preventDefault();
    const form = event.target;
    const date = form.elements.date?.value;
    const time = form.elements.time?.value;
    alert(date && time ? `${t.contact.form.success}\n${t.scheduler.confirmation}: ${date}, ${time}` : t.contact.form.success);
    event.target.reset();
  }
});

function updateScrollProgress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const progress = max > 0 ? scrollY / max : 0;
  document.body.style.setProperty("--scroll-progress", progress.toFixed(4));
}

menuToggle.addEventListener("click", () => {
  const open = document.body.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

addEventListener("popstate", render);
addEventListener("scroll", updateScrollProgress, { passive: true });
addEventListener("resize", updateScrollProgress);
render();
updateScrollProgress();
