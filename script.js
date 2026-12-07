// 1. حركة الكتابة للعناوين الوصفية
const roles = [
  "مبرمجة وعلوم حاسب",
  "مصممة UI/UX في Figma",
  "مهتمة بتطوير الويب والواجهات"
];

const typedEl = document.getElementById("typedRole");
let roleIndex = 0;
let charIndex = roles[0].length;
let deleting = false;

function typeEffect() {
  if (!typedEl) return;
  const current = roles[roleIndex];

  if (!deleting) {
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeEffect, 1700);
      return;
    }
  } else {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeEffect, deleting ? 55 : 95);
}

setTimeout(typeEffect, 1400);

// 2. عرض المشاريع من projects.js باستخدام textContent فقط وتفعيل التصفية
const projectsGrid = document.getElementById("projectsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderProjects(filterCategory) {
  if (!projectsGrid || typeof projectsData === "undefined") return;

  // تفريغ الشبكة بطريقة آمنة بدون innerHTML
  while (projectsGrid.firstChild) {
    projectsGrid.removeChild(projectsGrid.firstChild);
  }

  const filtered = filterCategory === "الكل"
    ? projectsData
    : projectsData.filter((project) => project.category === filterCategory);

  filtered.forEach((project) => {
    const card = document.createElement("article");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.textContent = project.description;

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = project.tags;

    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(badge);
    projectsGrid.appendChild(card);
  });
}

// العرض الابتدائي لجميع المشاريع
renderProjects("الكل");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.getAttribute("data-filter"));
  });
});

// 3. تبديل الوضع الفاتح والداكن مع الحفظ في localStorage
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
  document.body.classList.add("light-mode");
  if (themeToggle) themeToggle.textContent = "🌙";
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light-mode");
    themeToggle.textContent = isLight ? "🌙" : "☀️";
    localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
  });
}

// 4. قائمة الجوال
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}