document.addEventListener("DOMContentLoaded", () => {
  // 1. Display Current Date
  const dateEl = document.getElementById("live-date");
  const today = new Date();
  const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
  dateEl.textContent = today.toLocaleDateString("en-US", options);

  // 2. Fetch Live GitHub Stats for dqstna
  const githubUsername = "dqstna";
  fetch(`https://api.github.com/users/${githubUsername}`)
    .then((res) => res.json())
    .then((data) => {
      if (data.public_repos !== undefined) {
        document.getElementById("gh-repos").textContent = data.public_repos;
        document.getElementById("gh-followers").textContent = data.followers;
      }
    })
    .catch(() => {
      document.getElementById("gh-repos").textContent = "—";
      document.getElementById("gh-followers").textContent = "—";
    });

  // 3. Rotating Daily Quote
  const quotes = [
    { text: "I'm learning quietly, but I'm moving forward.", author: "Anonymous" },
    { text: "Every error is a lesson in disguise.", author: "Study Note" },
    { text: "Small steps taken consistently build strong foundations.", author: "Daily Reminder" },
    { text: "Because not everyone starts with passion or experience—some of us figure it out along the way.", author: "unseen.awan" }
  ];
  const randomQuote = quotes[today.getDate() % quotes.length];
  document.getElementById("quote-text").textContent = `"${randomQuote.text}"`;
  document.getElementById("quote-author").textContent = `— ${randomQuote.author}`;

  // 4. Semester Accordion Toggle
  const accordions = document.querySelectorAll(".accordion-item");
  accordions.forEach((item) => {
    const header = item.querySelector(".accordion-header");
    header.addEventListener("click", () => {
      item.classList.toggle("open");
      const icon = header.querySelector(".icon");
      icon.textContent = item.classList.contains("open") ? "−" : "+";
    });
  });

  // 5. Artifact Category Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const artifactCards = document.querySelectorAll(".artifact-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      artifactCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        if (filter === "all" || filter === category) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
});
