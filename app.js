(function () {
  "use strict";

  const JOBS = [
    {
      title: "TV Mounting (Standard)",
      tag: "Popular",
      priceFrom: 149,
      duration: "60–90 min",
      bullets: ["Includes bracket install", "Stud mounting when possible", "Basic cable tidy"],
    },
    {
      title: "Furniture Assembly",
      tag: "Flat-pack",
      priceFrom: 120,
      duration: "60–120 min",
      bullets: ["Dressers, beds, desks", "Careful alignment", "Cleanup & haul boxes (optional)"],
    },
    {
      title: "Drywall Patch (Small)",
      tag: "Repair",
      priceFrom: 95,
      duration: "30–60 min",
      bullets: ["Up to ~4 in hole", "Smooth finish", "Paint touch-up optional"],
    },
    {
      title: "Shelves / Curtain Rod Install",
      tag: "Install",
      priceFrom: 110,
      duration: "45–90 min",
      bullets: ["Level + secure mounting", "Anchors when needed", "Up to 2 items"],
    },
    {
      title: "Door / Lock Adjustment",
      tag: "Fix",
      priceFrom: 99,
      duration: "30–75 min",
      bullets: ["Sticking doors", "Latch alignment", "Hinge tune-up"],
    },
    {
      title: "Caulking / Sealing",
      tag: "Bathroom/Kitchen",
      priceFrom: 89,
      duration: "45–90 min",
      bullets: ["Tub / shower edges", "Sink seams", "Mold-resistant caulk (materials extra)"],
    },
    {
      title: "Ceiling Fan / Light Fixture (Replace)",
      tag: "Electrical",
      priceFrom: 165,
      duration: "60–120 min",
      bullets: ["Swap existing fixture", "Basic function test", "No new wiring"],
    },
    {
      title: "Toilet / Faucet (Replace)",
      tag: "Plumbing",
      priceFrom: 175,
      duration: "60–120 min",
      bullets: ["Replace like-for-like", "Leak check", "Dispose old unit (optional)"],
    },
    {
      title: "Half-Day Punch List",
      tag: "Best value",
      priceFrom: 380,
      duration: "Up to 4 hours",
      bullets: ["Bundle small tasks", "Prioritized checklist", "Ideal for move-in / sell prep"],
    },
  ];

  const REVIEWS = [
    {
      stars: 5,
      who: "Megan R.",
      meta: "TV mounting + shelves",
      text: "On time, clean work, and everything is perfectly level. Explained options clearly and finished faster than expected.",
    },
    {
      stars: 5,
      who: "Daniel K.",
      meta: "Drywall patch",
      text: "The patch blends in well. Great communication and fair pricing. Would absolutely hire again.",
    },
    {
      stars: 5,
      who: "Sarah L.",
      meta: "Furniture assembly",
      text: "Saved me hours. Careful, efficient, and didn’t leave a mess. Really professional.",
    },
    {
      stars: 5,
      who: "Priya S.",
      meta: "Caulking + door fix",
      text: "Bathroom looks brand new and the door finally closes smoothly. Friendly and detailed.",
    },
    {
      stars: 4,
      who: "Tom W.",
      meta: "Light fixture swap",
      text: "Quick install and tested everything before leaving. Easy scheduling and transparent quote.",
    },
    {
      stars: 5,
      who: "Alyssa J.",
      meta: "Punch list",
      text: "Knocked out a long list in one visit. Great value and the results are solid.",
    },
  ];

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function formatCurrency(n) {
    try {
      return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(n);
    } catch {
      return `$${n.toFixed(0)}`;
    }
  }

  function stars(n) {
    return "★★★★★☆☆☆☆☆".slice(5 - n, 10 - n);
  }

  function setYear() {
    const el = $("#year");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  function setupNav() {
    const btn = $(".nav-toggle");
    const links = $("#navLinks");
    if (!btn || !links) return;

    btn.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // close on navigation click (mobile)
    links.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      links.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    });
  }

  function renderPricing() {
    const grid = $("#pricingGrid");
    if (!grid) return;

    grid.innerHTML = JOBS.map((job) => {
      const price = formatCurrency(job.priceFrom);
      return `
        <article class="card job-card">
          <div class="job-top">
            <div class="job-title">${escapeHtml(job.title)}</div>
            <div class="job-tag">${escapeHtml(job.tag)}</div>
          </div>

          <div class="job-price">${price}</div>
          <div class="job-sub">Starting price • Typical time: ${escapeHtml(job.duration)}</div>

          <ul class="job-list">
            ${job.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>

          <div class="job-actions">
            <a class="btn btn-small btn-primary" href="quote.html?job=${encodeURIComponent(job.title)}">Request quote</a>
            <a class="btn btn-small" href="quote.html?callback=1&job=${encodeURIComponent(job.title)}">Request callback</a>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderReviews() {
    const grid = $("#reviewsGrid");
    if (!grid) return;

    grid.innerHTML = REVIEWS.map((r) => `
      <article class="card review-card">
        <div class="stars" aria-label="${r.stars} out of 5 stars">${stars(r.stars)}</div>
        <div class="who">${escapeHtml(r.who)}</div>
        <div class="meta">${escapeHtml(r.meta)}</div>
        <p class="text">${escapeHtml(r.text)}</p>
      </article>
    `).join("");
  }

  function setupQuoteForm() {
    const form = $("#quoteForm");
    if (!form) return;

    // prefill from querystring
    const params = new URLSearchParams(location.search);
    const job = params.get("job");
    const callback = params.get("callback");

    if (job) {
      const jobType = $("#jobType");
      if (jobType) {
        const optionExists = Array.from(jobType.options).some((o) => o.value === job || o.text === job);
        if (!optionExists) {
          const opt = document.createElement("option");
          opt.textContent = job;
          opt.value = job;
          jobType.appendChild(opt);
        }
        jobType.value = job;
      }
    }
    if (callback === "1") {
      const preferred = $("#preferred");
      if (preferred && preferred.value === "") preferred.value = "Call";
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      clearErrors(form);
      const payload = getFormPayload(form);

      const errors = validate(payload);
      if (Object.keys(errors).length) {
        showErrors(errors);
        setStatus("Please correct the highlighted fields and try again.", false);
        return;
      }

      // Save lead locally (starter). Replace with your backend/email service later.
      saveLead(payload);

      form.reset();
      setStatus("Request received. We will contact you within one business day.", true);
    });

    form.addEventListener("input", () => {
      // progressive cleanup
      const status = $("#formStatus");
      if (status) status.classList.remove("ok");
    });

    function setStatus(msg, ok) {
      const el = $("#formStatus");
      if (!el) return;
      el.textContent = msg;
      el.classList.toggle("ok", !!ok);
    }
  }

  function getFormPayload(form) {
    const fd = new FormData(form);
    return {
      name: String(fd.get("name") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      preferred: String(fd.get("preferred") || "").trim(),
      jobType: String(fd.get("jobType") || "").trim(),
      urgency: String(fd.get("urgency") || "").trim(),
      address: String(fd.get("address") || "").trim(),
      budget: String(fd.get("budget") || "").trim(),
      details: String(fd.get("details") || "").trim(),
      consent: fd.get("consent") === "on",
      createdAt: new Date().toISOString(),
    };
  }

  function validate(p) {
    const errors = {};

    if (!p.name) errors.name = "Please enter your name.";
    if (!p.phone) errors.phone = "Please enter your phone number.";
    if (p.email && !/^\S+@\S+\.\S+$/.test(p.email)) errors.email = "Please enter a valid email or leave blank.";
    if (!p.preferred) errors.preferred = "Select a preferred contact method.";
    if (!p.jobType) errors.jobType = "Select a job type.";
    if (!p.urgency) errors.urgency = "Select a timeline.";
    if (!p.address) errors.address = "Please enter the service address (city is OK for a quote).";
    if (!p.details || p.details.length < 15) errors.details = "Please add a brief description (15+ characters).";
    if (!p.consent) errors.consent = "Consent is required to contact you.";

    return errors;
  }

  function showErrors(errors) {
    Object.entries(errors).forEach(([key, msg]) => {
      const holder = document.querySelector(`[data-error-for="${CSS.escape(key)}"]`);
      if (holder) holder.textContent = msg;

      const input = document.getElementById(key);
      if (input) input.setAttribute("aria-invalid", "true");
    });
  }

  function clearErrors(form) {
    $$(".field-error").forEach((el) => (el.textContent = ""));
    $$("input,select,textarea", form).forEach((el) => el.removeAttribute("aria-invalid"));
  }

  function saveLead(payload) {
    const key = "handyman_leads_v1";
    const existing = safeJsonParse(localStorage.getItem(key), []);
    existing.unshift(payload);
    localStorage.setItem(key, JSON.stringify(existing));
  }

  function safeJsonParse(s, fallback) {
    try { return JSON.parse(s); } catch { return fallback; }
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  // init
  setYear();
  setupNav();
  renderPricing();
  renderReviews();
  setupQuoteForm();
})();
