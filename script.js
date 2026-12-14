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
      if (data.login) {
        if (data.name) document.getElementById("github-name").textContent = data.name;
        if (data.location) {
          document.getElementById("github-location").innerHTML =
            `<i data-lucide="map-pin" class="h-3.5 w-3.5 text-berry-DEFAULT inline"></i> ${data.location}`;
        }
        if (data.avatar_url) document.getElementById("github-avatar").src = data.avatar_url;
        document.getElementById("repo-count").textContent = data.public_repos ?? 0;
        document.getElementById("gist-count").textContent = data.public_gists ?? 0;
        document.getElementById("follower-count").textContent = data.followers ?? 0;
        document.getElementById("sync-status").innerHTML =
          `Status: <strong class="text-emerald-700">Synced with GitHub</strong> (${new Date().toLocaleTimeString()})`;
        if (window.lucide) lucide.createIcons();
      }
    })
    .catch(() => {
      document.getElementById("sync-status").textContent = "Status: Connected (@dqstna)";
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

  const currentDayEl = document.getElementById("current-day");
  if (currentDayEl) currentDayEl.textContent = today.toLocaleDateString("en-MY", fullDateOptions);

  const footerDateEl = document.getElementById("current-date");
  if (footerDateEl) {
    footerDateEl.textContent = today.toLocaleDateString("en-MY", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  const todaysQuote = quotesByDay[dayName] || quotesByDay.Monday;
  document.getElementById("daily-quote").textContent = `“${todaysQuote.text}”`;
  document.getElementById("quote-author").textContent = `— ${todaysQuote.author}`;

  // 4. UTM Motto Interactive Pill
  const utmLogoBtn = document.getElementById("utmLogoBtn");
  const utmAnthemBanner = document.getElementById("utmAnthemBanner");
  let utmTimer = null;

  if (utmLogoBtn && utmAnthemBanner) {
    utmLogoBtn.addEventListener("click", () => {
      clearTimeout(utmTimer);
      utmAnthemBanner.classList.remove("hidden");
      utmAnthemBanner.classList.add("flex", "utm-anthem-in");
      utmTimer = setTimeout(() => {
        utmAnthemBanner.classList.add("hidden");
        utmAnthemBanner.classList.remove("flex", "utm-anthem-in");
      }, 2600);
    });
  }

  // 5. Education Modal
  const eduCard = document.getElementById("eduCard");
  const eduModal = document.getElementById("eduModal");
  const closeEduModal = document.getElementById("closeEduModal");

  if (eduCard && eduModal) {
    eduCard.addEventListener("click", () => {
      eduModal.classList.remove("hidden");
      eduModal.classList.add("flex");
    });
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

  // 6. Artifact Category Filter & Pop-up Modal
  const filterBtns = document.querySelectorAll(".filter-btn");
  const artItems = document.querySelectorAll(".art-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove("bg-ink", "text-white");
      });
      btn.classList.add("bg-ink", "text-white");

      artItems.forEach((item) => {
        if (filter === "all" || item.dataset.cat === filter) {
          item.classList.remove("hidden");
        } else {
          item.classList.add("hidden");
        }
      });
    });
  });

  const talksBySession = {
    talk1: {
      title: "Industry Talk 1",
      desc: "Summary and key reflections from Industry Talk 1. Replace with your speaker details and PDF link.",
      links: [{ label: "View Talk 1 PDF", url: "https://github.com/dqstna" }]
    },
    talk2: {
      title: "Industry Talk 2",
      desc: "Summary and key reflections from Industry Talk 2. Replace with your speaker details and PDF link.",
      links: [{ label: "View Talk 2 PDF", url: "https://github.com/dqstna" }]
    },
    talk3: {
      title: "Industry Talk 3",
      desc: "Summary and key reflections from Industry Talk 3. Replace with your speaker details and PDF link.",
      links: [{ label: "View Talk 3 PDF", url: "https://github.com/dqstna" }]
    }
  };

  const artifactData = {
    figma_proj: {
      badge: "DESIGN & FIGMA",
      title: "Design Thinking & Figma Project",
      desc: "Identified a real user problem, structured a user-centered solution, and created interactive wireframes in Figma.",
      links: [
        { label: "Open Figma Prototype", url: "https://github.com/dqstna" },
        { label: "View Report PDF", url: "https://github.com/dqstna" }
      ]
    },
    industry_talks: {
      badge: "INDUSTRY TALKS",
      title: "Industry Talk 1",
      desc: talksBySession.talk1.desc,
      links: talksBySession.talk1.links
    },
    industry_visit: {
      badge: "INDUSTRY VISIT",
      title: "Industry Visit & Observations",
      desc: "Documented observations from our industry visit, connecting classroom theory in data engineering and cloud computing to real enterprise environments.",
      links: [{ label: "View Visit Report", url: "https://github.com/dqstna" }]
    },
    lifecycle_video: {
      badge: "LIFECYCLE VIDEO",
      title: "Data Engineering Lifecycle Video",
      desc: "Walked through the five stages of the data engineering lifecycle—generation, storage, ingestion, transformation, and serving.",
      links: [{ label: "Watch Video / Slides", url: "https://github.com/dqstna" }]
    },
    cloud_lab: {
      badge: "SCST1053 · SCSE1013",
      title: "Cloud Computing & C++ Exercises",
      desc: "Hands-on programming exercises in C++ and foundational cloud computing architecture labs completed during Semester 1.",
      links: [{ label: "Open GitHub Repository", url: "https://github.com/dqstna" }]
    },
    other_work: {
      badge: "COURSEWORK",
      title: "Discrete Structure & System Notes",
      desc: "Supporting coursework exercises, mathematical logic practice, and computer organization notes.",
      links: [{ label: "View Notes on GitHub", url: "https://github.com/dqstna" }]
    }
  };

  const modal = document.getElementById("artModal");
  const closeModal = document.getElementById("closeModal");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalLinks = document.getElementById("modalLinks");
  const talkTabs = document.getElementById("talkTabs");
  const talkTabBtns = document.querySelectorAll(".talk-tab-btn");

  function renderModalLinks(links) {
    modalLinks.innerHTML = links
      .map(
        (l) =>
          `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center rounded-2xl bg-berry-deep px-4 py-2.5 text-xs font-bold text-white hover:bg-berry">${l.label} →</a>`
      )
      .join("");
  }

  function selectTalkSession(key) {
    const s = talksBySession[key];
    if (!s) return;
    modalTitle.textContent = s.title;
    modalDesc.textContent = s.desc;
    renderModalLinks(s.links);

    talkTabBtns.forEach((b) => {
      if (b.dataset.talk === key) {
        b.classList.remove("border", "border-plum-petal", "bg-plum-soft", "text-plum-deep");
        b.classList.add("bg-plum-deep", "text-white");
      } else {
        b.classList.remove("bg-plum-deep", "text-white");
        b.classList.add("border", "border-plum-petal", "bg-plum-soft", "text-plum-deep");
      }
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

  // 7. Reading Progress Bar + Active Nav Highlight
  const progressEl = document.getElementById("readingProgress");
  const sections = Array.from(document.querySelectorAll("#homeView section[id]"));
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener(
    "scroll",
    () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progressEl) {
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        progressEl.style.width = pct + "%";
      }

      const anchorY = scrollTop + 160;
      let currentId = sections[0]?.id || "profile";
      for (const sec of sections) {
        if (sec.offsetTop <= anchorY) {
          currentId = sec.id;
        }
      }
      navLinks.forEach((link) => {
        link.classList.toggle("nav-active", link.getAttribute("data-nav") === currentId);
      });
    },
    { passive: true }
  );

  // 8. Scroll Reveal
  document.documentElement.classList.add("reveal-ready");
  const revealEls = document.querySelectorAll(".reveal-item");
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
});

// Global Functions for Semester Folder & Course Detail Views
function toggleSemester(contentId, arrowId) {
  const content = document.getElementById(contentId);
  const arrow = document.getElementById(arrowId);
  if (!content) return;
  content.classList.toggle("hidden");
  arrow.textContent = content.classList.contains("hidden") ? "▼" : "▲";
}

function goToSection(sectionId) {
  document.getElementById("homeView").style.display = "none";
  document.querySelectorAll(".subject-section").forEach((sec) => {
    sec.classList.add("hidden");
  });
  const target = document.getElementById(sectionId);
  if (target) {
    target.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function goBackHome() {
  document.getElementById("homeView").style.display = "block";
  document.querySelectorAll(".subject-section").forEach((sec) => {
    sec.classList.add("hidden");
  });
}
