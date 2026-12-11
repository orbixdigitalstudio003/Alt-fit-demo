(function () {
  "use strict";

  const baseConfig = window.GYM_CONFIG || {};
  const gyms = Array.isArray(window.KOLKATA_GYMS) ? window.KOLKATA_GYMS : [];
  const params = new URLSearchParams(window.location.search);

  let activeCycle = "monthly";
  let activeGym = resolveInitialGym();
  let revealObserver = null;

  function resolveInitialGym() {
    const slug = params.get("gym");
    const themeOverride = params.get("theme");
    const fontOverride = params.get("font");
    const animOverride = params.get("anim");
    const found = gyms.find((g) => g.slug === slug);

    const merged = found
      ? { ...baseConfig, ...found }
      : { ...baseConfig };

    if (themeOverride) merged.theme = themeOverride;
    if (fontOverride) merged.fontPreset = fontOverride;
    if (animOverride) merged.animations = animOverride;

    if (!merged.googleMapsUrl || found) {
      const q = encodeURIComponent(`${merged.name} ${merged.address}`);
      merged.googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${q}`;
    }

    return merged;
  }

  function getInitials(name) {
    const words = String(name || "GYM")
      .replace(/[^a-zA-Z0-9\s]/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (words.length === 0) return "GY";
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  function buildWhatsAppUrl(message) {
    const digits = String(activeGym.whatsappNumber || "").replace(/\D/g, "");
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  }

  function buildTelUrl() {
    const digits = String(activeGym.whatsappNumber || activeGym.phoneDisplay || "").replace(/\D/g, "");
    return digits.startsWith("91") ? `tel:+${digits}` : `tel:${digits}`;
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function applyAppearanceAttributes() {
    const root = document.documentElement;
    root.setAttribute("data-theme", activeGym.theme || "obsidian-gold");
    root.setAttribute("data-font", activeGym.fontPreset || "kinetic");
    root.setAttribute("data-animations", activeGym.animations || "rich");
  }

  function renderMetaAndHeader() {
    document.title = `${activeGym.name} — Gym & Fitness Studio in ${activeGym.area}`;
    const metaDesc = document.getElementById("meta-desc");
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        `${activeGym.name} at ${activeGym.address}. Book your free 1-day trial pass on WhatsApp.`
      );
    }

    document.getElementById("brand-mark").textContent = getInitials(activeGym.name);
    document.getElementById("nav-brand-name").textContent = activeGym.name;
    document.getElementById("nav-brand-area").textContent = activeGym.area;
    document.getElementById("nav-call-btn").href = buildTelUrl();
  }

  function renderHero() {
    document.getElementById("hero-badge").textContent = activeGym.badgeText;

    const prefixEl = document.getElementById("hero-headline-prefix");
    const headlineText = String(activeGym.heroHeadlinePrefix || "Build Real Strength in");
    const italicWord = String(activeGym.heroHeadlineItalicWord || "").trim();
    prefixEl.innerHTML = "";
    if (italicWord && headlineText.includes(italicWord)) {
      const idx = headlineText.indexOf(italicWord);
      prefixEl.appendChild(document.createTextNode(headlineText.slice(0, idx)));
      const em = document.createElement("em");
      em.className = "serif-accent";
      em.textContent = italicWord;
      prefixEl.appendChild(em);
      prefixEl.appendChild(document.createTextNode(headlineText.slice(idx + italicWord.length)));
    } else {
      prefixEl.textContent = headlineText;
    }

    document.getElementById("hero-area-highlight").textContent = activeGym.area;
    document.getElementById("hero-subheadline").textContent = activeGym.heroSubheadline;

    const waHref = buildWhatsAppUrl(
      `Hi ${activeGym.name}, I saw your website and want to book a Free 1-Day Trial Pass.`
    );
    document.getElementById("hero-wa-cta").href = waHref;
    document.getElementById("floating-wa").href = waHref;

    const heroPhoto = document.getElementById("hero-photo");
    if (activeGym.heroImageUrl) {
      heroPhoto.src = activeGym.heroImageUrl;
      heroPhoto.alt = `${activeGym.name} training floor`;
      heroPhoto.classList.add("visible");
    } else {
      heroPhoto.classList.remove("visible");
    }

    document.getElementById("pass-gym-name").textContent = activeGym.name;
    document.getElementById("pass-gym-address").textContent = activeGym.address;
    document.getElementById("pass-timings").textContent = activeGym.timings;
    document.getElementById("pass-area").textContent = activeGym.area;
    document.getElementById("pass-phone").textContent = `Call / WA: ${activeGym.phoneDisplay}`;

    const passIg = document.getElementById("pass-ig-link");
    if (activeGym.instagramUrl && activeGym.instagramHandle) {
      passIg.style.display = "inline";
      passIg.href = activeGym.instagramUrl;
      passIg.textContent = `${activeGym.instagramHandle} →`;
    } else {
      passIg.style.display = "none";
    }

    const metricsRoot = document.getElementById("hero-metrics");
    metricsRoot.innerHTML = "";
    (activeGym.stats || []).forEach((s) => {
      const div = document.createElement("div");
      const val = document.createElement("div");
      val.className = "metric-val";
      val.textContent = s.value;
      const lbl = document.createElement("div");
      lbl.className = "metric-lbl";
      lbl.textContent = s.label;
      div.append(val, lbl);
      metricsRoot.appendChild(div);
    });
  }

  function renderAboutAndCoaches() {
    document.getElementById("about-title").textContent = activeGym.aboutTitle;
    document.getElementById("about-p1").textContent = activeGym.aboutParagraph1;
    document.getElementById("about-p2").textContent = activeGym.aboutParagraph2;

    const statsRoot = document.getElementById("about-stats");
    statsRoot.innerHTML = "";
    (activeGym.aboutStats || []).forEach((item) => {
      const box = document.createElement("div");
      box.className = "stat-box";
      const strong = document.createElement("strong");
      strong.textContent = item.value;
      const span = document.createElement("span");
      span.textContent = item.label;
      box.append(strong, span);
      statsRoot.appendChild(box);
    });

    const coachesRoot = document.getElementById("coaches-grid");
    coachesRoot.innerHTML = "";
    (activeGym.coaches || []).forEach((c) => {
      const card = document.createElement("article");
      card.className = "coach-card reveal";
      const avatar = document.createElement("div");
      avatar.className = "coach-avatar";
      avatar.textContent = c.initials;
      const role = document.createElement("div");
      role.className = "coach-role";
      role.textContent = c.role;
      const name = document.createElement("h3");
      name.textContent = c.name;
      const bio = document.createElement("p");
      bio.textContent = c.bio;
      card.append(avatar, role, name, bio);
      coachesRoot.appendChild(card);
    });
  }

  function renderPricing() {
    const grid = document.getElementById("pricing-grid");
    grid.innerHTML = "";

    const periodLabels = {
      monthly: "per month • Flexible billing",
      quarterly: "for 3 months • Save 15%",
      annual: "for 12 months • Best value"
    };

    (activeGym.plans || []).forEach((plan) => {
      const card = document.createElement("article");
      card.className = `price-card reveal${plan.featured ? " featured" : ""}`;

      if (plan.featured && plan.badge) {
        const badge = document.createElement("span");
        badge.className = "popular-badge";
        badge.textContent = plan.badge;
        card.appendChild(badge);
      }

      const title = document.createElement("h3");
      title.className = "price-tier";
      title.textContent = plan.name;

      const desc = document.createElement("p");
      desc.className = "price-desc";
      desc.textContent = plan.description;

      const amount = document.createElement("div");
      amount.className = "price-amount";
      amount.textContent = activeGym.showExactPrices
        ? plan.prices[activeCycle]
        : "Ask for Offer";

      const period = document.createElement("div");
      period.className = "price-period";
      period.textContent = activeGym.showExactPrices
        ? periodLabels[activeCycle]
        : `${activeCycle.charAt(0).toUpperCase() + activeCycle.slice(1)} plan • Instant WhatsApp quote`;

      const list = document.createElement("ul");
      list.className = "price-features";
      (plan.features || []).forEach((feat) => {
        const li = document.createElement("li");
        li.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
        const span = document.createElement("span");
        span.textContent = feat;
        li.appendChild(span);
        list.appendChild(li);
      });

      const cta = document.createElement("a");
      cta.className = `btn ${plan.featured ? "btn-primary" : "btn-secondary"} btn-full`;
      cta.target = "_blank";
      cta.rel = "noopener noreferrer";
      cta.textContent = `Enquire ${plan.name} on WhatsApp`;
      cta.href = buildWhatsAppUrl(
        `Hi ${activeGym.name}, please share the ${activeCycle} fee & trial details for the "${plan.name}" plan.`
      );

      card.append(title, desc, amount, period, list, cta);
      grid.appendChild(card);
    });

    const footnote = document.getElementById("pricing-footnote");
    footnote.textContent = activeGym.showExactPrices
      ? "*Rates shown are illustrative client rates. Contact reception on WhatsApp for seasonal discounts."
      : "Demo Mode: Exact fee numbers are hidden until confirmed by the gym owner. Toggle `showExactPrices: true` in config.js for final delivery.";
  }

  function renderReviewsAndInstagram() {
    const root = document.getElementById("reviews-grid");
    root.innerHTML = "";
    (activeGym.reviews || []).forEach((r) => {
      const card = document.createElement("article");
      card.className = "review-card reveal";

      const top = document.createElement("div");
      const stars = document.createElement("div");
      stars.className = "stars";
      stars.textContent = "★★★★★";
      const quote = document.createElement("p");
      quote.className = "review-quote";
      quote.textContent = `"${r.quote}"`;
      top.append(stars, quote);

      const author = document.createElement("div");
      author.className = "review-author";
      const strong = document.createElement("strong");
      strong.textContent = r.author;
      const tag = document.createElement("span");
      tag.textContent = r.tag;
      author.append(strong, tag);

      card.append(top, author);
      root.appendChild(card);
    });

    const igBanner = document.getElementById("ig-banner");
    if (activeGym.instagramUrl && activeGym.instagramHandle) {
      igBanner.classList.remove("hidden");
      document.getElementById("ig-banner-handle").textContent = activeGym.instagramHandle;
      document.getElementById("ig-banner-btn").href = activeGym.instagramUrl;
    } else {
      igBanner.classList.add("hidden");
    }
  }

  function renderFaqs() {
    const list = document.getElementById("faq-list");
    list.innerHTML = "";

    (activeGym.faqs || []).forEach((item, idx) => {
      const wrap = document.createElement("div");
      wrap.className = `faq-item reveal${idx === 0 ? " open" : ""}`;

      const btn = document.createElement("button");
      btn.className = "faq-question";
      btn.type = "button";
      btn.setAttribute("aria-expanded", idx === 0 ? "true" : "false");

      const qSpan = document.createElement("span");
      qSpan.textContent = item.q;
      const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      icon.setAttribute("class", "faq-icon");
      icon.setAttribute("width", "18");
      icon.setAttribute("height", "18");
      icon.setAttribute("viewBox", "0 0 24 24");
      icon.setAttribute("fill", "none");
      icon.setAttribute("stroke", "currentColor");
      icon.setAttribute("stroke-width", "2.2");
      icon.innerHTML = `<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>`;

      btn.append(qSpan, icon);

      const ansWrap = document.createElement("div");
      ansWrap.className = "faq-answer";
      const ansInner = document.createElement("div");
      ansInner.className = "faq-answer-inner";
      ansInner.textContent = item.a;
      ansWrap.appendChild(ansInner);

      if (idx === 0) {
        requestAnimationFrame(() => {
          ansWrap.style.maxHeight = `${ansWrap.scrollHeight}px`;
        });
      }

      btn.addEventListener("click", () => {
        const isOpen = wrap.classList.contains("open");
        list.querySelectorAll(".faq-item").forEach((el) => {
          el.classList.remove("open");
          el.querySelector(".faq-question").setAttribute("aria-expanded", "false");
          el.querySelector(".faq-answer").style.maxHeight = "0px";
        });
        if (!isOpen) {
          wrap.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
          ansWrap.style.maxHeight = `${ansWrap.scrollHeight}px`;
        }
      });

      wrap.append(btn, ansWrap);
      list.appendChild(wrap);
    });
  }

  function renderLocationAndFooter() {
    document.getElementById("loc-gym-name").textContent = activeGym.name;
    document.getElementById("loc-address").textContent = activeGym.address;
    document.getElementById("loc-timings").textContent = activeGym.timings;
    document.getElementById("loc-phone").textContent = activeGym.phoneDisplay;
    document.getElementById("loc-maps-btn").href = activeGym.googleMapsUrl;
    document.getElementById("loc-call-btn").href = buildTelUrl();

    const locIg = document.getElementById("loc-ig-btn");
    if (activeGym.instagramUrl) {
      locIg.style.display = "inline-flex";
      locIg.href = activeGym.instagramUrl;
    } else {
      locIg.style.display = "none";
    }

    document.getElementById("footer-gym-name").textContent = activeGym.name;
    document.getElementById("footer-area").textContent = activeGym.area;
    document.getElementById("footer-copy").textContent = `© ${new Date().getFullYear()} ${activeGym.name}. All rights reserved.`;
  }

  function refreshScrollReveals() {
    const items = document.querySelectorAll(".reveal");
    if (activeGym.animations === "off" || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in-view"));
      return;
    }

    if (revealObserver) {
      revealObserver.disconnect();
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach((el, idx) => {
      el.style.transitionDelay = activeGym.animations === "rich" ? `${(idx % 4) * 65}ms` : "0ms";
      revealObserver.observe(el);
    });
  }

  function renderAll() {
    applyAppearanceAttributes();
    renderMetaAndHeader();
    renderHero();
    renderAboutAndCoaches();
    renderPricing();
    renderReviewsAndInstagram();
    renderFaqs();
    renderLocationAndFooter();
    refreshScrollReveals();
  }

  function initDemoBar() {
    const bar = document.getElementById("demo-bar");
    if (!baseConfig.demoMode || params.get("preview") === "clean") {
      bar.classList.add("hidden");
      return;
    }

    const gymSelect = document.getElementById("demo-gym-select");
    const themeSelect = document.getElementById("demo-theme-select");
    const fontSelect = document.getElementById("demo-font-select");
    const animSelect = document.getElementById("demo-anim-select");

    gyms.forEach((g) => {
      const opt = document.createElement("option");
      opt.value = g.slug;
      opt.textContent = `${g.name} (${g.area})`;
      gymSelect.appendChild(opt);
    });

    if (activeGym.slug) gymSelect.value = activeGym.slug;
    themeSelect.value = activeGym.theme || "obsidian-gold";
    fontSelect.value = activeGym.fontPreset || "kinetic";
    animSelect.value = activeGym.animations || "rich";

    gymSelect.addEventListener("change", () => {
      const selected = gyms.find((g) => g.slug === gymSelect.value);
      if (!selected) return;
      const q = encodeURIComponent(`${selected.name} ${selected.address}`);
      activeGym = {
        ...baseConfig,
        ...selected,
        fontPreset: fontSelect.value,
        animations: animSelect.value,
        googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${q}`
      };
      themeSelect.value = activeGym.theme;
      updateQueryUrl();
      renderAll();
    });

    themeSelect.addEventListener("change", () => {
      activeGym.theme = themeSelect.value;
      updateQueryUrl();
      applyAppearanceAttributes();
    });

    fontSelect.addEventListener("change", () => {
      activeGym.fontPreset = fontSelect.value;
      updateQueryUrl();
      applyAppearanceAttributes();
    });

    animSelect.addEventListener("change", () => {
      activeGym.animations = animSelect.value;
      updateQueryUrl();
      applyAppearanceAttributes();
      refreshScrollReveals();
    });

    document.getElementById("copy-demo-link").addEventListener("click", () => {
      navigator.clipboard?.writeText(window.location.href).then(
        () => showToast("Demo URL copied to clipboard!"),
        () => showToast("Copy failed — copy URL from address bar.")
      );
    });

    document.getElementById("copy-pitch-btn").addEventListener("click", () => {
      const pitch =
        `Hi ${activeGym.name} team! I noticed your gym in ${activeGym.area} doesn't have an official website on Google Maps yet. ` +
        `I built a quick mobile-friendly demo website specifically for ${activeGym.name} with direct WhatsApp trial booking & Google Maps integration. ` +
        `Would you like me to send the live preview link?`;
      navigator.clipboard?.writeText(pitch).then(
        () => showToast(`Pitch message copied for ${activeGym.name}!`),
        () => showToast("Clipboard blocked — copy manually.")
      );
    });
  }

  function updateQueryUrl() {
    const next = new URL(window.location.href);
    if (activeGym.slug) next.searchParams.set("gym", activeGym.slug);
    next.searchParams.set("theme", activeGym.theme || "obsidian-gold");
    next.searchParams.set("font", activeGym.fontPreset || "kinetic");
    next.searchParams.set("anim", activeGym.animations || "rich");
    window.history.replaceState({}, "", next.toString());
  }

  function initInteractions() {
    // Mobile menu toggle
    const menuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    menuBtn.addEventListener("click", () => mobileMenu.classList.toggle("open"));
    mobileMenu.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => mobileMenu.classList.remove("open"))
    );

    // Billing cycle switcher
    document.querySelectorAll(".billing-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".billing-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCycle = btn.dataset.cycle;
        renderPricing();
        refreshScrollReveals();
      });
    });

    // 21st.dev Bento Mouse Spotlight
    document.querySelectorAll(".bento-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      });
    });

    // Optional 3D tilt on Hero Club Pass (active when animations = "rich")
    const passCard = document.getElementById("hero-pass-card");
    if (passCard) {
      passCard.addEventListener("mousemove", (e) => {
        if (activeGym.animations !== "rich") return;
        const rect = passCard.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        passCard.style.transform = `rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-4px)`;
      });
      passCard.addEventListener("mouseleave", () => {
        passCard.style.transform = "";
      });
    }

    // Free Trial WhatsApp Form
    document.getElementById("trial-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("lead-name").value.trim();
      const phone = document.getElementById("lead-phone").value.trim();
      const goal = document.getElementById("lead-goal").value;
      const slot = document.getElementById("lead-slot").value;

      if (!name || !phone) {
        showToast("Please enter your name and phone number.");
        return;
      }

      const msg =
        `Hi ${activeGym.name} (${activeGym.area}), I'd like to book my Free 1-Day Trial Pass!\n\n` +
        `• Name: ${name}\n` +
        `• Phone: ${phone}\n` +
        `• Goal: ${goal}\n` +
        `• Preferred Slot: ${slot}`;

      window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    });
  }

  initDemoBar();
  renderAll();
  initInteractions();
})();
