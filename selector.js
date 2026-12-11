(function () {
  "use strict";

  const baseConfig = window.GYM_CONFIG || {};
  const gyms = Array.isArray(window.KOLKATA_GYMS) ? window.KOLKATA_GYMS : [];
  const params = new URLSearchParams(window.location.search);

  const PALETTES = [
    {
      id: "obsidian-gold",
      name: "Obsidian Gold + Electric Indigo",
      desc: "Luxury private club feel — gold buttons, champagne text, indigo depth.",
      swatches: ["#D4AF37", "#F6E3A1", "#6366F1"]
    },
    {
      id: "carbon-amber",
      name: "Volt Amber + Coral + Ice Cyan",
      desc: "High-energy athletic vibe — bold amber CTAs with crisp cyan contrast.",
      swatches: ["#F59E0B", "#FB7185", "#22D3EE"]
    },
    {
      id: "slate-emerald",
      name: "Studio Emerald + Mint + Gold",
      desc: "Fresh, modern transformation studio — emerald accents & warm gold.",
      swatches: ["#10B981", "#5EEAD4", "#FBBF24"]
    },
    {
      id: "iron-crimson",
      name: "Iron Crimson + Orange + Sky",
      desc: "Hardcore strength & powerlifting energy — red/orange with cool steel blue.",
      swatches: ["#EF4444", "#F97316", "#38BDF8"]
    }
  ];

  const FONTS = [
    {
      id: "kinetic",
      name: "Modern Kinetic",
      sampleClass: "font-sample-kinetic",
      sampleHtml: "Build <em>Real</em> Strength",
      desc: "Syne bold display + Instrument Serif accent + Plus Jakarta Sans"
    },
    {
      id: "brutal-sport",
      name: "Bold Gym Poster",
      sampleClass: "font-sample-brutal",
      sampleHtml: "TRAIN HARDER EVERY DAY",
      desc: "Tall uppercase Bebas Neue headlines + clean DM Sans body"
    },
    {
      id: "editorial-club",
      name: "Luxury Boutique",
      sampleClass: "font-sample-editorial",
      sampleHtml: "Elevate Your <em>Fitness</em>",
      desc: "Outfit geometric headings + Cormorant Garamond italic + Manrope"
    }
  ];

  const ANIMATIONS = [
    {
      id: "rich",
      name: "Rich Interactive Motion",
      desc: "Smooth scroll reveals, floating 3D pass card, button shimmer & glow.",
      pulse: true
    },
    {
      id: "subtle",
      name: "Subtle & Clean Motion",
      desc: "Gentle fade-in on scroll and marquee strip — zero distraction.",
      pulse: false
    },
    {
      id: "off",
      name: "Static / No Animations",
      desc: "Instant display with zero movement — ultra-crisp & minimal.",
      pulse: false
    }
  ];

  const matchedGym = gyms.find((g) => g.slug === params.get("gym"));
  const state = {
    gymSlug: matchedGym ? matchedGym.slug : "",
    gymName: matchedGym ? matchedGym.name : (baseConfig.name || "My Gym"),
    theme: params.get("theme") || (matchedGym ? matchedGym.theme : baseConfig.theme) || "obsidian-gold",
    font: params.get("font") || baseConfig.fontPreset || "kinetic",
    anim: params.get("anim") || baseConfig.animations || "rich"
  };

  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2500);
  }

  function buildPreviewUrl(cleanMode) {
    const u = new URL("index.html", window.location.href);
    if (state.gymSlug) u.searchParams.set("gym", state.gymSlug);
    u.searchParams.set("theme", state.theme);
    u.searchParams.set("font", state.font);
    u.searchParams.set("anim", state.anim);
    if (cleanMode) u.searchParams.set("preview", "clean");
    return u.toString();
  }

  function renderOptions() {
    const pRoot = document.getElementById("palette-options");
    pRoot.innerHTML = "";
    PALETTES.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `option-card${state.theme === p.id ? " selected" : ""}`;
      btn.innerHTML = `
        <div class="palette-top">
          <span class="palette-name">${p.name}</span>
          <span class="swatches">
            <span class="swatch" style="background:${p.swatches[0]}" title="Primary"></span>
            <span class="swatch" style="background:${p.swatches[1]}" title="Secondary"></span>
            <span class="swatch" style="background:${p.swatches[2]}" title="Complementary"></span>
          </span>
        </div>
        <div class="option-desc">${p.desc}</div>
      `;
      btn.addEventListener("click", () => {
        state.theme = p.id;
        updateAll();
      });
      pRoot.appendChild(btn);
    });

    const fRoot = document.getElementById("font-options");
    fRoot.innerHTML = "";
    FONTS.forEach((f) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `option-card${state.font === f.id ? " selected" : ""}`;
      btn.innerHTML = `
        <div class="${f.sampleClass}" style="margin-bottom:0.2rem;">${f.sampleHtml}</div>
        <div class="option-desc"><strong>${f.name}:</strong> ${f.desc}</div>
      `;
      btn.addEventListener("click", () => {
        state.font = f.id;
        updateAll();
      });
      fRoot.appendChild(btn);
    });

    const aRoot = document.getElementById("anim-options");
    aRoot.innerHTML = "";
    ANIMATIONS.forEach((a) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `option-card${state.anim === a.id ? " selected" : ""}`;
      btn.innerHTML = `
        <div class="anim-badge-row">
          <span class="palette-name">${a.name}</span>
          <span class="anim-demo-dot${a.pulse ? " pulse" : ""}"></span>
        </div>
        <div class="option-desc">${a.desc}</div>
      `;
      btn.addEventListener("click", () => {
        state.anim = a.id;
        updateAll();
      });
      aRoot.appendChild(btn);
    });
  }

  function buildSummaryText() {
    const pName = PALETTES.find((p) => p.id === state.theme)?.name || state.theme;
    const fName = FONTS.find((f) => f.id === state.font)?.name || state.font;
    const aName = ANIMATIONS.find((a) => a.id === state.anim)?.name || state.anim;
    const notes = document.getElementById("client-notes").value.trim();

    let text =
      `Hi! Here are my website style selections for *${state.gymName}*:\n\n` +
      `• Color Palette: ${pName} (${state.theme})\n` +
      `• Font Style: ${fName} (${state.font})\n` +
      `• Animations: ${aName} (${state.anim})`;

    if (notes) {
      text += `\n• Extra Notes: ${notes}`;
    }
    return text;
  }

  function updateSummaryAndPreview() {
    const pName = PALETTES.find((p) => p.id === state.theme)?.name || state.theme;
    const fName = FONTS.find((f) => f.id === state.font)?.name || state.font;
    const aName = ANIMATIONS.find((a) => a.id === state.anim)?.name || state.anim;

    const sumEl = document.getElementById("selection-summary");
    sumEl.innerHTML = "";
    const line1 = document.createElement("div");
    line1.innerHTML = `<strong>Selected for:</strong> `;
    line1.appendChild(document.createTextNode(state.gymName));
    const line2 = document.createElement("div");
    line2.textContent = `Palette: ${pName} • Font: ${fName} • Motion: ${aName}`;
    sumEl.append(line1, line2);

    const cleanUrl = buildPreviewUrl(true);
    const frame = document.getElementById("live-frame");
    if (frame.src !== cleanUrl) {
      frame.src = cleanUrl;
    }

    document.getElementById("open-fullscreen-link").href = cleanUrl;

    const agencyWa = String(baseConfig.agencyWhatsappNumber || "").replace(/\D/g, "");
    const encoded = encodeURIComponent(buildSummaryText());
    document.getElementById("send-wa-btn").href = agencyWa
      ? `https://wa.me/${agencyWa}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`;
  }

  function updateAll() {
    renderOptions();
    updateSummaryAndPreview();
  }

  // Init
  if (baseConfig.agencyName) {
    document.getElementById("agency-label").textContent = `Prepared by ${baseConfig.agencyName}`;
  }

  const gymInput = document.getElementById("client-gym-name");
  gymInput.value = state.gymName;
  gymInput.addEventListener("input", () => {
    state.gymName = gymInput.value.trim() || "My Gym";
    updateSummaryAndPreview();
  });

  document.getElementById("client-notes").addEventListener("input", updateSummaryAndPreview);

  document.getElementById("copy-choices-btn").addEventListener("click", () => {
    navigator.clipboard?.writeText(buildSummaryText()).then(
      () => showToast("Style choices copied! Paste them in WhatsApp or Instagram DM."),
      () => showToast("Copy failed — please use the WhatsApp button.")
    );
  });

  const stage = document.getElementById("iframe-stage");
  const desktopBtn = document.getElementById("view-desktop");
  const mobileBtn = document.getElementById("view-mobile");

  desktopBtn.addEventListener("click", () => {
    desktopBtn.classList.add("active");
    mobileBtn.classList.remove("active");
    stage.classList.remove("mobile-mode");
  });

  mobileBtn.addEventListener("click", () => {
    mobileBtn.classList.add("active");
    desktopBtn.classList.remove("active");
    stage.classList.add("mobile-mode");
  });

  updateAll();
})();
