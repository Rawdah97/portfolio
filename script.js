// 1. قاموس الترجمة العربية والإنجليزية
const translations = {
  ar: {
    pageTitle: "بورتفوليو | روضة الزويهري",
    langBtn: "English",
    navHome: "الرئيسية",
    navAbout: "نبذة عني",
    navSkills: "المهارات",
    navProjects: "المشاريع",
    navCerts: "الشهادات",
    navContact: "تواصل معي",
    welcomePill: "مرحباً بك في عالمي",
    greeting: "أهلاً، أنا",
    heroName: "روضة الزويهري",
    roleTitle: "مبرمجة وعلوم حاسب آلي",
    heroDesc: "شغوفة بالبرمجة وتصميم واجهات وتجربة المستخدم (UI/UX) اشارك هنا اول مشاريعي وتجاربي التطبيقية في هذا المجال",
    btnProjects: "شاهد أعمالي ←",
    btnSkills: "مهاراتي وشهاداتي",
    btnContact: "تواصل معي",
    stat1: "مشاريع وتصاميم",
    stat2: "شهادات ودورات",
    stat3: "برمجة وتصميم واجهات",
    aboutTitle: "نبذة عني",
    aboutText: "خريجة ومتخصصة في البرمجة وعلوم الحاسب، أمتلك شغفاً ببناء الحلول البرمجية وتصميم تجارب مستخدم سهلة وجذابة باستخدام Figma وتقنيات الويب الحديثة أسعى دائماً لتطوير مهاراتي التقنية والمساهمة في مشاريع ذات أثر واضح",
    skillsTitle: "المهارات",
    skillCat1: "البرمجة وتطوير الويب",
    skillCat2: "تصميم الواجهات وتجربة المستخدم",
    skillCat3: "الأدوات وسير العمل",
    tagBrand: "تصميم الهوية البصرية",
    tagOffice: "Excel & Word",
    projectsTitle: "المشاريع",
    filterAll: "الكل",
    filterUiux: "UI/UX",
    filterWeb: "ويب",
    filterProg: "جافا وبرمجة",
    certsTitle: "الشهادات والدورات",
    cert1Title: "مقدمة في واجهات برمجة التطبيقات (APIs)",
    cert1Org: "وزارة الاتصالات وتقنية المعلومات / مهارات المستقبل",
    cert1Desc: "التعامل مع بروتوكول HTTP، عمليات CRUD، صيغ JSON/XML، واختبار الواجهات باستخدام Postman.",
    cert2Title: "برمجة Java 102",
    cert2Org: "منصة سطر التعليمية",
    cert2Desc: "تطبيق مفاهيم البرمجة كائنية التوجه وبناء البرامج بلغة جافا.",
    cert3Title: "تصميم واجهات وتجربة المستخدم (UI/UX)",
    cert3Org: "منصة سطر ونادي الحاسبات بجامعة أم القرى",
    cert3Desc: "أساسيات تجربة المستخدم وبناء النماذج الأولية التفاعلية في Figma.",
    contactTitle: "تواصل معي",
    contactDesc: "يسعدني تواصلكم وأرحب دائماً بالأفكار الجديدة والتجارب الملهمة",
    btnEmail: "البريد الإلكتروني",
    footerText: "©️ 2026 روضة الزويهري — جميع الحقوق محفوظة"
  },
  en: {
    pageTitle: "Portfolio | Rawdah Alzuwayhiri",
    langBtn: "العربية",
    navHome: "Home",
    navAbout: "About",
    navSkills: "Skills",
    navProjects: "Projects",
    navCerts: "Certificates",
    navContact: "Contact",
    welcomePill: "Welcome to my space",
    greeting: "Hi, I'm",
    heroName: "Rawdah Alzuwayhiri",
    roleTitle: "Programmer & Computer Science",
    heroDesc: "Passionate about programming and UI/UX design, sharing my early projects and hands-on experiences in this field.",
    btnProjects: "View My Work →",
    btnSkills: "Skills & Certificates",
    btnContact: "Contact Me",
    stat1: "Projects & Designs",
    stat2: "Certificates & Courses",
    stat3: "Programming & UI/UX",
    aboutTitle: "About Me",
    aboutText: "Specialized in programming and computer science with a passion for building software solutions and crafting clean, intuitive user experiences using Figma and modern web technologies, striving to grow my technical skills and contribute to impactful projects.",
    skillsTitle: "Skills",
    skillCat1: "Programming & Web Development",
    skillCat2: "UI/UX Design",
    skillCat3: "Tools & Workflow",
    tagBrand: "Brand Identity",
    tagOffice: "Excel & Word",
    projectsTitle: "Projects",
    filterAll: "All",
    filterUiux: "UI/UX",
    filterWeb: "Web",
    filterProg: "Java & Programming",
    certsTitle: "Certificates & Courses",
    cert1Title: "Introduction to APIs",
    cert1Org: "MCIT / Future Skills",
    cert1Desc: "Working with HTTP, CRUD operations, JSON/XML formats, and testing APIs using Postman.",
    cert2Title: "Java 102 Programming",
    cert2Org: "Satr Platform",
    cert2Desc: "Applying object-oriented programming concepts and building applications in Java.",
    cert3Title: "UI/UX Design",
    cert3Org: "Satr Platform & UQU Computer Club",
    cert3Desc: "Fundamentals of user experience and building interactive prototypes in Figma.",
    contactTitle: "Contact Me",
    contactDesc: "I'd love to connect and always welcome new ideas and inspiring opportunities.",
    btnEmail: "Email Me",
    footerText: "©️ 2026 Rawdah Alzuwayhiri — All rights reserved."
  }
};

let currentLang = localStorage.getItem("portfolio-lang") || "ar";
let currentFilter = "الكل";

const projectsGrid = document.getElementById("projectsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const langToggle = document.getElementById("langToggle");

// 2. عرض المشاريع من projects.js باستخدام textContent فقط وتفعيل التصفية
function renderProjects(filterCategory) {
  if (!projectsGrid || typeof projectsData === "undefined") return;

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
    title.textContent = currentLang === "en" && project.titleEn ? project.titleEn : project.title;

    const desc = document.createElement("p");
    desc.textContent = currentLang === "en" && project.descriptionEn ? project.descriptionEn : project.description;

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = project.tags;

    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(badge);
    projectsGrid.appendChild(card);
  });
}

// 3. تطبيق اللغة والاتجاه (RTL / LTR)
function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "ar";
  localStorage.setItem("portfolio-lang", currentLang);

  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

  const dict = translations[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  if (langToggle) {
    langToggle.textContent = dict.langBtn;
  }

  renderProjects(currentFilter);
}

applyLanguage(currentLang);

if (langToggle) {
  langToggle.addEventListener("click", () => {
    applyLanguage(currentLang === "ar" ? "en" : "ar");
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.getAttribute("data-filter");
    renderProjects(currentFilter);
  });
});

// 4. تبديل الوضع الفاتح والداكن مع الحفظ في localStorage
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

// 5. قائمة الجوال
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
