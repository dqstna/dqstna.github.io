document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    lucide.createIcons();
  }

  // 1. Mobile Navigation Toggle
  const menuBtn = document.getElementById("menuBtn");
  const mobileNav = document.getElementById("mobileNav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => mobileNav.classList.toggle("hidden"));
    document.querySelectorAll("#mobileNav .nav-item").forEach((link) => {
      link.addEventListener("click", () => mobileNav.classList.add("hidden"));
    });
  }

  // 2. Real-Time GitHub Sync for @dqstna
  const githubUsername = "dqstna";
  fetch(`https://api.github.com/users/${githubUsername}`)
    .then((res) => res.json())
    .then((data) => {
      if (!data || !data.login) return;
      const ghAvatar = document.getElementById("ghAvatar");
      const ghName = document.getElementById("ghName");
      const ghBio = document.getElementById("ghBio");
      const ghLocation = document.getElementById("ghLocation");
      const ghRepos = document.getElementById("ghRepos");
      const ghGists = document.getElementById("ghGists");
      const ghFollowers = document.getElementById("ghFollowers");
      const ghSyncStatus = document.getElementById("ghSyncStatus");

      if (data.avatar_url && ghAvatar) ghAvatar.src = data.avatar_url;
      if (data.name && ghName) ghName.textContent = data.name;
      if (data.bio && ghBio) ghBio.textContent = data.bio;
      if (data.location && ghLocation) {
        ghLocation.innerHTML = `<i data-lucide="map-pin" class="h-3 w-3 text-rose-600 inline"></i> <span>${data.location}</span>`;
      }
      if (ghRepos) ghRepos.textContent = data.public_repos ?? 5;
      if (ghGists) ghGists.textContent = data.public_gists ?? 0;
      if (ghFollowers) ghFollowers.textContent = data.followers ?? 2;
      if (ghSyncStatus) {
        ghSyncStatus.innerHTML = `Status: <strong class="text-emerald-700">Synced with GitHub</strong> (${new Date().toLocaleTimeString()})`;
      }
      if (window.lucide) lucide.createIcons();
    })
    .catch(() => {
      const ghSyncStatus = document.getElementById("ghSyncStatus");
      if (ghSyncStatus) ghSyncStatus.textContent = "Status: Connected (@dqstna)";
    });

  // 3. Daily Quote & Date (By Day of Week)
  const quotesByDay = {
    Sunday: { text: "I let things come in their own time, quietly.", author: "Anonymous" },
    Monday: { text: "I’m learning quietly, but I’m moving forward.", author: "Anonymous" },
    Tuesday: { text: "Every error is a lesson in disguise.", author: "Study Note" },
    Wednesday: { text: "Everything I see reminds me to think deeper.", author: "Anonymous" },
    Thursday: { text: "I’d choose simplicity if it means it’s real.", author: "Anonymous" },
    Friday: { text: "Consistency matters more to me than intensity.", author: "Life Principle" },
    Saturday: { text: "Small steps taken consistently build strong foundations.", author: "Anonymous" }
  };

  const today = new Date();
  const dayName = today.toLocaleDateString("en-US", { weekday: "long" });
  const fullDateOptions = { weekday: "long", year: "numeric", month: "long", day: "numeric" };

  const liveDateEl = document.getElementById("liveDateDisplay");
  if (liveDateEl) {
    liveDateEl.textContent = today.toLocaleDateString("en-MY", fullDateOptions);
  }

  const footerDateEl = document.getElementById("current-date");
  if (footerDateEl) {
    footerDateEl.textContent = today.toLocaleDateString("en-MY", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  const todaysQuote = quotesByDay[dayName] || quotesByDay.Sunday;
  const quoteTextEl = document.getElementById("dailyQuoteText");
  const quoteAuthorEl = document.getElementById("quoteAuthor");
  if (quoteTextEl) quoteTextEl.textContent = `“${todaysQuote.text}”`;
  if (quoteAuthorEl) quoteAuthorEl.textContent = `— ${todaysQuote.author}`;

  // 4. UTM Motto Interactive Pill + Gentle Chime
  const utmLogoBtn = document.getElementById("utmLogoBtn");
  const utmAnthemBanner = document.getElementById("utmAnthemBanner");
  let utmTimer = null;

  function playUtmChime() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      const ctx = new AudioCtx();
      const notes = [
        { freq: 392.0, start: 0.0, dur: 0.18 },
        { freq: 440.0, start: 0.2, dur: 0.18 },
        { freq: 523.25, start: 0.4, dur: 0.28 }
      ];
      notes.forEach((n) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(n.freq, ctx.currentTime + n.start);
        gain.gain.setValueAtTime(0.001, ctx.currentTime + n.start);
        gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + n.start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + n.start + n.dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + n.start);
        osc.stop(ctx.currentTime + n.start + n.dur + 0.02);
      });
    } catch (_) {}
  }

  if (utmLogoBtn && utmAnthemBanner) {
    utmLogoBtn.addEventListener("click", () => {
      clearTimeout(utmTimer);
      utmAnthemBanner.classList.remove("hidden");
      utmAnthemBanner.classList.add("flex", "utm-anthem-in");
      playUtmChime();
      utmTimer = setTimeout(() => {
        utmAnthemBanner.classList.add("hidden");
        utmAnthemBanner.classList.remove("flex", "utm-anthem-in");
      }, 2600);
    });
  }

  // 5. Education Modal Controls
  const eduCard = document.getElementById("eduCard");
  const eduModal = document.getElementById("eduModal");
  const closeEduModal = document.getElementById("closeEduModal");

  if (eduCard) {
    eduCard.addEventListener("click", openEduModal);
  }
  if (closeEduModal && eduModal) {
    closeEduModal.addEventListener("click", () => {
      eduModal.classList.add("hidden");
      eduModal.classList.remove("flex");
    });
    eduModal.addEventListener("click", (e) => {
      if (e.target === eduModal) {
        eduModal.classList.add("hidden");
        eduModal.classList.remove("flex");
      }
    });
  }

  // 6. Deck / Grid Mode Toggle
  const deckToggleBtn = document.getElementById("deckToggleBtn");
  const artifactsGrid = document.getElementById("artifactsGrid");
  if (deckToggleBtn && artifactsGrid) {
    deckToggleBtn.addEventListener("click", () => {
      const isDeck = artifactsGrid.classList.toggle("is-deck");
      artifactsGrid.classList.toggle("grid", !isDeck);
      artifactsGrid.classList.toggle("sm:grid-cols-2", !isDeck);
      artifactsGrid.classList.toggle("lg:grid-cols-3", !isDeck);
      deckToggleBtn.classList.toggle("bg-berry-deep", isDeck);
      deckToggleBtn.classList.toggle("text-white", isDeck);
    });
  }

  // 7. Artifact Category Filter & Pop-up Modal (With Your Real Posters, PDFs & YouTube Link)
  const filterBtns = document.querySelectorAll(".filter-btn");
  const artItems = document.querySelectorAll(".art-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove("bg-ink", "text-white");
        b.classList.add("bg-[#faf8f5]", "text-ink-muted", "border", "border-stone-300");
      });
      btn.classList.add("bg-ink", "text-white");
      btn.classList.remove("bg-[#faf8f5]", "text-ink-muted", "border", "border-stone-300");

      artItems.forEach((item) => {
        item.classList.toggle("hidden", !(filter === "all" || item.dataset.cat === filter));
      });
    });
  });

  const talksBySession = {
    talk1: {
      title: "Industry Talk 1: Creative Thinking (Dr. Zahari Othman)",
      poster: "industry-talk.webp",
      desc: "Held on 3 November 2026 at BK1, Block N28 with Dr. Zahari Othman (Director, Center for Teaching Thinking & Innovation, CenT-TI). Our Group 04 academic writing report explored Critical, Creative, Mathematical, and Scientific Thinking alongside Higher-Order Thinking Skills (HOTS) in real-time streaming QoS analytics.",
      links: [
        { label: "View Talk 1 Poster", url: "industry-talk.webp" },
        { label: "Open Academic Writing PDF", url: "Academic Writing - DEE (2).pdf" },
        { label: "GitHub Repository", url: "https://github.com/dqstna/semester1/tree/main/SCST1133%20-%20Data%20Engineering%20Ecosystem" }
      ]
    },
    talk2: {
      title: "Industry Talk 2: Case Study ORTECH (Muhammad Haziq)",
      poster: "industry-talk-ortech.webp",
      desc: "Held on 24 November 2026 at DK7, Block N24 with Mr. Muhammad Haziq (Manager, Analytics Engineering, ORTECH). Focused on how ORTECH modernizes legacy financial data infrastructure, upholds strict client confidentiality, and executes data engineering projects across 8 structured phases.",
      links: [
        { label: "View ORTECH Poster", url: "industry-talk-ortech.webp" },
        { label: "Open Assignment 2 Report PDF", url: "DEE ASSIGNMENT REPORT 2.pdf" },
        { label: "GitHub Repository", url: "https://github.com/dqstna/semester1/tree/main/SCST1133%20-%20Data%20Engineering%20Ecosystem" }
      ]
    },
    talk3: {
      title: "Industry Talk 3: Upcoming Session (Future Outcome)",
      poster: "",
      desc: "Scheduled for a later session in SCST1133. Reflections, event poster, and academic report will be uploaded here once the session concludes.",
      links: [
        { label: "View SCST1133 Folder on GitHub", url: "https://github.com/dqstna/semester1/tree/main/SCST1133%20-%20Data%20Engineering%20Ecosystem" }
      ]
    }
  };

  const artifactData = {
    industry_talks: {
      badge: "INDUSTRY TALKS · GROUP 04",
      title: talksBySession.talk1.title,
      poster: talksBySession.talk1.poster,
      desc: talksBySession.talk1.desc,
      links: talksBySession.talk1.links
    },
    lifecycle_video: {
      badge: "TOPIC 03 · TIKTOK CASE STUDY",
      title: "Data Engineering Lifecycle: TikTok Case Study",
      poster: "",
      desc: "Group 04 video presentation and reference handout analyzing how TikTok processes massive real-time user engagement across the five stages of the data engineering lifecycle: generation, storage, ingestion, transformation, and serving.",
      links: [
        { label: "Watch Video on YouTube ↗", url: "https://youtu.be/gc1BRZ86O98?si=6Q-9xdnWf0S8-Rp8" },
        { label: "Open Case Study Handout PDF", url: "case_study.pdf" }
      ]
    },
    figma_proj: {
      badge: "FUTURE OUTCOME · DESIGN THINKING",
      title: "Design Thinking & Figma Prototype",
      poster: "",
      desc: "Upcoming SCST1133 project milestone. Once completed, this card will showcase our team's user empathy research, problem framing, and interactive Figma wireframes.",
      links: [
        { label: "View SCST1133 GitHub Repo", url: "https://github.com/dqstna/semester1/tree/main/SCST1133%20-%20Data%20Engineering%20Ecosystem" }
      ]
    },
    industry_visit: {
      badge: "FUTURE OUTCOME · FIELD OBSERVATION",
      title: "Industry Visit & Observations",
      poster: "",
      desc: "Upcoming industry visit deliverable. Observations on enterprise cloud infrastructure, data teams, and real-world workflows will be documented here after the visit.",
      links: [
        { label: "View SCST1133 GitHub Repo", url: "https://github.com/dqstna/semester1/tree/main/SCST1133%20-%20Data%20Engineering%20Ecosystem" }
      ]
    },
    data_lab: {
      badge: "FUTURE OUTCOME · DATA QUALITY",
      title: "Data Acquisition & Quality Lab",
      poster: "",
      desc: "Upcoming lab module covering dataset sourcing, schema checks, cleaning missing or inconsistent records, and preparing reliable data for analytics.",
      links: [
        { label: "View SCST1133 GitHub Repo", url: "https://github.com/dqstna/semester1/tree/main/SCST1133%20-%20Data%20Engineering%20Ecosystem" }
      ]
    },
    other_work: {
      badge: "GITHUB ARCHIVE · @DQSTNA",
      title: "Selected Coursework & Activity Logs",
      poster: "",
      desc: "Centralized GitHub archive containing Semester 1 lecture summaries, C++ problem-solving exercises, and Group 04 collaborative activity logs.",
      links: [
        { label: "Open Full Semester 1 Repository ↗", url: "https://github.com/dqstna/semester1" }
      ]
    }
  };

  const modal = document.getElementById("artModal");
  const closeModal = document.getElementById("closeModal");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalLinks = document.getElementById("modalLinks");
  const modalPosterWrap = document.getElementById("modalPosterWrap");
  const modalPosterImg = document.getElementById("modalPosterImg");
  const talkTabs = document.getElementById("talkTabs");
  const talkTabBtns = document.querySelectorAll(".talk-tab-btn");

  function setModalPoster(posterSrc) {
    if (!modalPosterWrap || !modalPosterImg) return;
    if (posterSrc) {
      modalPosterImg.src = posterSrc;
      modalPosterWrap.classList.remove("hidden");
    } else {
      modalPosterImg.src = "";
      modalPosterWrap.classList.add("hidden");
    }
  }

  function renderModalLinks(links) {
    modalLinks.innerHTML = links
      .map(
        (l) =>
          `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="wow-btn inline-flex items-center justify-center rounded-full bg-berry-deep px-5 py-2.5 text-xs font-bold text-white hover:bg-berry">${l.label} →</a>`
      )
      .join("");
  }

  function selectTalkSession(key) {
    const s = talksBySession[key];
    if (!s) return;
    modalTitle.textContent = s.title;
    modalDesc.textContent = s.desc;
    setModalPoster(s.poster);
    renderModalLinks(s.links);

    talkTabBtns.forEach((b) => {
      const active = b.dataset.talk === key;
      b.classList.toggle("bg-plum-deep", active);
      b.classList.toggle("text-white", active);
      b.classList.toggle("border", !active);
      b.classList.toggle("border-plum-petal", !active);
      b.classList.toggle("bg-plum-soft", !active);
      b.classList.toggle("text-plum-deep", !active);
    });
  }

  talkTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => selectTalkSession(btn.dataset.talk));
  });

  artItems.forEach((card) => {
    card.addEventListener("click", () => {
      const id = card.dataset.artifactId;
      const info = artifactData[id];
      if (!info) return;

      modalBadge.textContent = info.badge;
      if (id === "industry_talks") {
        talkTabs.classList.remove("hidden");
        talkTabs.classList.add("flex");
        selectTalkSession("talk1");
      } else {
        talkTabs.classList.add("hidden");
        talkTabs.classList.remove("flex");
        modalTitle.textContent = info.title;
        modalDesc.textContent = info.desc;
        setModalPoster(info.poster);
        renderModalLinks(info.links);
      }

      modal.classList.remove("hidden");
      modal.classList.add("flex");
    });
  });

  if (closeModal && modal) {
    closeModal.addEventListener("click", () => {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.add("hidden");
        modal.classList.remove("flex");
      }
    });
  }

  // 8. Reading Progress Bar, Telemetry Pill, Scrubber & Orbital Back-to-Top
  const progressEl = document.getElementById("readingProgress");
  const telemetryText = document.getElementById("telemetryText");
  const orbitalTop = document.getElementById("orbitalTop");
  const sections = Array.from(document.querySelectorAll("#mainHomeContainer section[id]"));
  const navLinks = document.querySelectorAll(".nav-link");
  const scrubberLinks = document.querySelectorAll("#chapterScrubber a[data-scrubber]");

  function syncScrollState() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (progressEl) progressEl.style.width = pct + "%";

    if (orbitalTop) {
      orbitalTop.style.setProperty("--pct", `${pct}%`);
      orbitalTop.classList.toggle("show", scrollTop > 220);
    }

    const anchorY = scrollTop + 170;
    let currentId = sections[0]?.id || "profile";
    for (const sec of sections) {
      if (sec.offsetTop <= anchorY) {
        currentId = sec.id;
      }
    }

    navLinks.forEach((link) => {
      link.classList.toggle("nav-active", link.getAttribute("data-nav") === currentId);
    });
    scrubberLinks.forEach((link) => {
      link.classList.toggle("is-current", link.getAttribute("data-scrubber") === currentId);
    });

    if (telemetryText) {
      telemetryText.textContent = `SEC: ${currentId.toUpperCase()} · ${Math.round(pct)}%`;
    }
  }

  window.addEventListener("scroll", syncScrollState, { passive: true });
  syncScrollState();

  // 9. Scroll Reveal
  document.documentElement.classList.add("reveal-ready");
  const revealEls = document.querySelectorAll(".reveal-item");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // 10. Dark & Light Mode Toggle (Saved in localStorage)
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeIconSun = document.getElementById("themeIconSun");
  const themeIconMoon = document.getElementById("themeIconMoon");
  const themeLabel = document.getElementById("themeLabel");

  function applyTheme(isDark) {
    document.documentElement.classList.toggle("dark", isDark);
    if (themeIconSun) themeIconSun.classList.toggle("hidden", !isDark);
    if (themeIconMoon) themeIconMoon.classList.toggle("hidden", isDark);
    if (themeLabel) themeLabel.textContent = isDark ? "Light" : "Dark";
  }

  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme ? savedTheme === "dark" : prefersDark);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const nextIsDark = !document.documentElement.classList.contains("dark");
      applyTheme(nextIsDark);
      localStorage.setItem("portfolio-theme", nextIsDark ? "dark" : "light");
    });
  }

  // 11. Live Data-Pipeline Constellation Canvas & Cursor Spotlight
  const canvas = document.getElementById("constellationCanvas");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const palette = ["#9d174d", "#5b21b6", "#059669", "#d97706"];
    const nodeCount = Math.min(36, Math.floor((width * height) / 36000));
    const maxLinkDist = 140;
    const cursorLinkDist = 170;

    const pointer = { x: -9999, y: -9999, active: false };

    const nodes = Array.from({ length: nodeCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: 2 + Math.random() * 1.5,
      color: palette[i % palette.length]
    }));

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    if (finePointer) {
      window.addEventListener(
        "pointermove",
        (e) => {
          pointer.x = e.clientX;
          pointer.y = e.clientY;
          pointer.active = true;

          document.documentElement.style.setProperty("--spot-x", `${((e.clientX / width) * 100).toFixed(1)}%`);
          document.documentElement.style.setProperty("--spot-y", `${((e.clientY / height) * 100).toFixed(1)}%`);
        },
        { passive: true }
      );

      window.addEventListener("pointerleave", () => {
        pointer.active = false;
      });
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains("dark");

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];

        if (!reducedMotion) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x <= 0 || a.x >= width) a.vx *= -1;
          if (a.y <= 0 || a.y >= height) a.vy *= -1;
        }

        // Connect nearby nodes (Data Pipeline edges)
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxLinkDist) {
            const alpha = (1 - dist / maxLinkDist) * (isDark ? 0.28 : 0.14);
            ctx.beginPath();
            ctx.strokeStyle = isDark
              ? `rgba(167, 139, 250, ${alpha.toFixed(3)})`
              : `rgba(91, 33, 182, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Connect nodes to mouse cursor
        if (pointer.active) {
          const cdx = a.x - pointer.x;
          const cdy = a.y - pointer.y;
          const cdist = Math.hypot(cdx, cdy);

          if (cdist < cursorLinkDist) {
            const alpha = (1 - cdist / cursorLinkDist) * (isDark ? 0.45 : 0.24);
            ctx.beginPath();
            ctx.strokeStyle = isDark
              ? `rgba(244, 114, 182, ${alpha.toFixed(3)})`
              : `rgba(157, 23, 77, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.15;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        // Draw node point
        ctx.beginPath();
        ctx.fillStyle = a.color;
        ctx.globalAlpha = isDark ? 0.75 : 0.45;
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (!reducedMotion) {
        requestAnimationFrame(drawFrame);
      }
    }

    drawFrame();
  }
});

// Global Function for Education Modal
function openEduModal() {
  const eduModal = document.getElementById("eduModal");
  if (eduModal) {
    eduModal.classList.remove("hidden");
    eduModal.classList.add("flex");
  }
}
