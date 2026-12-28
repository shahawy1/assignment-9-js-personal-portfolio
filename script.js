document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const body = document.body;
  const themeToggle = document.getElementById("themeToggle");
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = [...document.querySelectorAll("main section[id]")];
  const backToTop = document.getElementById("backToTop");

  themeToggle.addEventListener("click", () => {
    root.classList.toggle("dark");
    body.classList.toggle("light", !root.classList.contains("dark"));
    themeToggle.querySelector(".toggle-ball").textContent = body.classList.contains("light") ? "☀" : "☾";
  });
  root.classList.add("dark");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, { rootMargin: "-25% 0px -60% 0px", threshold: 0 });
  sections.forEach(section => observer.observe(section));

  const tabs = document.querySelectorAll(".project-tab");
  const projects = document.querySelectorAll(".project-item");
  tabs.forEach(tab => tab.addEventListener("click", () => {
    tabs.forEach(item => item.classList.toggle("active", item === tab));
    const filter = tab.dataset.filter;
    projects.forEach(project => {
      project.style.display = filter === "all" || project.dataset.category === filter ? "" : "none";
    });
  }));

  const cards = [...document.querySelectorAll(".testimonial-card")];
  const dotsBox = document.querySelector(".carousel-dots");
  const prev = document.querySelector(".carousel-arrow.prev");
  const next = document.querySelector(".carousel-arrow.next");
  let current = 0;
  const visibleCount = () => window.innerWidth <= 991 ? 1 : 3;
  const maxStart = () => Math.max(0, cards.length - visibleCount());
  function renderCarousel() {
    current = Math.min(current, maxStart());
    cards.forEach((card, index) => {
      card.classList.toggle("active", index >= current && index < current + visibleCount());
      card.style.display = index >= current && index < current + visibleCount() ? "" : "none";
    });
    [...dotsBox.children].forEach((dot, index) => dot.classList.toggle("active", index === current));
  }
  cards.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", "عرض مجموعة التوصيات " + (index + 1));
    dot.addEventListener("click", () => { current = Math.min(index, maxStart()); renderCarousel(); });
    dotsBox.appendChild(dot);
  });
  prev.addEventListener("click", () => { current = current <= 0 ? maxStart() : current - 1; renderCarousel(); });
  next.addEventListener("click", () => { current = current >= maxStart() ? 0 : current + 1; renderCarousel(); });
  window.addEventListener("resize", renderCarousel);
  renderCarousel();

  const sidebar = document.getElementById("settingsSidebar");
  const overlay = document.getElementById("settingsOverlay");
  const openSettings = () => { sidebar.classList.add("open"); overlay.classList.add("open"); };
  const closeSettings = () => { sidebar.classList.remove("open"); overlay.classList.remove("open"); };
  document.getElementById("settingsToggle").addEventListener("click", openSettings);
  document.getElementById("settingsClose").addEventListener("click", closeSettings);
  overlay.addEventListener("click", closeSettings);
  document.getElementById("fontSelect").addEventListener("change", event => body.style.setProperty("--font", '"' + event.target.value + '",sans-serif'));
  const picker = document.getElementById("accentPicker");
  function setAccent(color) { root.style.setProperty("--accent", color); root.style.setProperty("--accent2", color); picker.value = color; }
  picker.addEventListener("input", event => setAccent(event.target.value));
  document.querySelectorAll(".color-swatches button").forEach(button => button.addEventListener("click", () => setAccent(button.dataset.color)));
  document.getElementById("resetSettings").addEventListener("click", () => {
    setAccent("#8057f5"); document.getElementById("fontSelect").value = "Alexandria"; body.style.setProperty("--font", '"Alexandria",sans-serif');
  });

  window.addEventListener("scroll", () => { backToTop.style.display = window.scrollY > 450 ? "grid" : "none"; });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  document.getElementById("contactForm").addEventListener("submit", event => {
    event.preventDefault();
    document.getElementById("formNote").textContent = "تم التحقق من البيانات — النموذج غير متصل بخدمة إرسال حالياً.";
  });
});
