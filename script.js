// 1. قاموس الترجمة العربية والإنجليزية
const translations = {
  ar: {
    pageTitle: "بورتفوليو | روضه الزويهري",
    detailPageTitle: "تفاصيل المشروع | روضه الزويهري",
    langBtn: "English",
    navHome: "الرئيسية",
    navAbout: "نبذة عني",
    navSkills: "المهارات",
    navProjects: "المشاريع",
    navCerts: "الشهادات",
    navContact: "تواصل معي",
    welcomePill: "مرحباً بك في عالمي",
    greeting: "أهلاً، أنا",
    heroName: "روضه الزويهري",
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
    projectDetailsLink: "تفاصيل المشروع ←",
    backToProjects: "← العودة إلى المشاريع",
    overviewHeading: "نظرة تفصيلية على المشروع",
    highlightsHeading: "أبرز ما تم إنجازه",
    openDemoBtn: "فتح رابط المشروع",
    projectNotFound: "المشروع غير موجود.",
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
    footerText: "©️ 2026 روضه الزويهري — جميع الحقوق محفوظة"
  },
  en: {
    pageTitle: "Portfolio | Rawdah Alzuwayhiri",
    detailPageTitle: "Project Details | Rawdah Alzuwayhiri",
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
    projectDetailsLink: "Project Details →",
    backToProjects: "← Back to Projects",
    overviewHeading: "Project Overview",
    highlightsHeading: "Key Highlights",
    openDemoBtn: "Open Project",
    projectNotFound: "Project not found.",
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

// 2. عرض المشاريع بأسلوب بطاقة مع معاينة ورابط تفاصيل المشروع عبر textContent فقط
function renderProjects(filterCategory) {
  if (!projectsGrid || typeof projectsData === "undefined") return;

  while (projectsGrid.firstChild) {
    projectsGrid.removeChild(projectsGrid.firstChild);
  }
  const baseList = projectsData.filter(
    (project) =>
      project.id !== "portfolio" &&
      project.title !== "الموقع الشخصي (Portfolio)" &&
      project.titleEn !== "Personal Portfolio"
  );

  const filtered = filterCategory === "الكل"
    ? projectsData
    : projectsData.filter((project) => project.category === filterCategory);

  const dict = translations[currentLang] || translations.ar;

  filtered.forEach((project) => {
    const card = document.createElement("article");
    card.className = "card project-card-rich";

    const mediaBox = document.createElement("div");
    mediaBox.className = "project-thumb";

    if (project.image) {
      const img = document.createElement("img");
      img.src = project.image;
      img.alt = currentLang === "en" && project.titleEn ? project.titleEn : project.title;
      img.loading = "lazy";
      img.addEventListener("error", () => {
        while (mediaBox.firstChild) {
          mediaBox.removeChild(mediaBox.firstChild);
        }
        const placeholder = document.createElement("span");
        placeholder.className = "project-thumb-fallback";
        placeholder.textContent = project.tags;
        mediaBox.appendChild(placeholder);
      });
      mediaBox.appendChild(img);
    }

    const bodyBox = document.createElement("div");
    bodyBox.className = "project-card-body";

    const metaRow = document.createElement("div");
    metaRow.className = "project-meta-line";

    const numSpan = document.createElement("span");
    numSpan.className = "project-num";
    numSpan.textContent = `${project.num} /`;

    const catSpan = document.createElement("span");
    catSpan.className = "project-cat";
    catSpan.textContent = currentLang === "en" && project.categoryLabelEn ? project.categoryLabelEn : project.category;

    metaRow.appendChild(numSpan);
    metaRow.appendChild(catSpan);

    const title = document.createElement("h3");
    title.textContent = currentLang === "en" && project.titleEn ? project.titleEn : project.title;

    const desc = document.createElement("p");
    desc.textContent = currentLang === "en" && project.descriptionEn ? project.descriptionEn : project.description;

    const footerRow = document.createElement("div");
    footerRow.className = "project-card-footer";

    const tagsSpan = document.createElement("span");
    tagsSpan.className = "project-tags-text";
    tagsSpan.textContent = project.tags;

    const detailsLink = document.createElement("a");
    detailsLink.className = "project-detail-link";
    detailsLink.href = `project-details.html?id=${encodeURIComponent(project.id)}`;
    detailsLink.textContent = dict.projectDetailsLink;

    footerRow.appendChild(tagsSpan);
    footerRow.appendChild(detailsLink);

    bodyBox.appendChild(metaRow);
    bodyBox.appendChild(title);
    bodyBox.appendChild(desc);
    bodyBox.appendChild(footerRow);

    card.appendChild(mediaBox);
    card.appendChild(bodyBox);
    projectsGrid.appendChild(card);
  });
}

// 3. عرض تفاصيل المشروع في صفحة project-details.html
function renderProjectDetailsPage() {
  const container = document.getElementById("projectDetailsContainer");
  if (!container || typeof projectsData === "undefined") return;

  while (container.firstChild) {
    container.removeChild(container.firstChild);
  }

  const dict = translations[currentLang] || translations.ar;
  const params = new URLSearchParams(window.location.search);
  const projectId = params.get("id");
  const project = projectsData.find((item) => item.id === projectId) || projectsData[0];

  if (!project) {
    
    const msg = document.createElement("p");
    msg.textContent = dict.projectNotFound;
    container.appendChild(msg);
    return;
  }

  document.title = `${currentLang === "en" && project.titleEn ? project.titleEn : project.title} | ${currentLang === "en" ? "Rawdah Alzuwayhiri" : "روضه الزويهري"}`;

  const topBar = document.createElement("div");
  topBar.className = "details-top-bar";

  const backLink = document.createElement("a");
  backLink.href = "index.html#projects";
  backLink.className = "btn btn-outline";
  backLink.textContent = dict.backToProjects;

  const metaBadge = document.createElement("span");
  metaBadge.className = "badge";
  metaBadge.textContent = `${project.num} / ${currentLang === "en" && project.categoryLabelEn ? project.categoryLabelEn : project.category}`;

  topBar.appendChild(backLink);
  topBar.appendChild(metaBadge);

  const heroCard = document.createElement("div");
  heroCard.className = "card details-card";

  const titleEl = document.createElement("h1");
  titleEl.className = "details-title";
  titleEl.textContent = currentLang === "en" && project.titleEn ? project.titleEn : project.title;

  const summaryEl = document.createElement("p");
  summaryEl.className = "details-summary";
  summaryEl.textContent = currentLang === "en" && project.descriptionEn ? project.descriptionEn : project.description;

  const overviewTitle = document.createElement("h2");
  overviewTitle.className = "details-sub-heading";
  overviewTitle.textContent = dict.overviewHeading;

  const overviewText = document.createElement("p");
  overviewText.textContent = currentLang === "en" && project.detailsEn ? project.detailsEn : project.details;

  const highlightsTitle = document.createElement("h2");
  highlightsTitle.className = "details-sub-heading";
  highlightsTitle.textContent = dict.highlightsHeading;

  const highlightsList = document.createElement("ul");
  highlightsList.className = "tags";
  const highlightsArr = currentLang === "en" && project.highlightsEn ? project.highlightsEn : (project.highlights || []);
  highlightsArr.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    highlightsList.appendChild(li);
  });

  const actionRow = document.createElement("div");
  actionRow.className = "hero-buttons";
  actionRow.style.marginTop = "1.2rem";
  actionRow.style.marginBottom = "0";

  if (project.demoUrl) {
    const demoBtn = document.createElement("a");
    demoBtn.href = project.demoUrl;
    demoBtn.target = "_blank";
    demoBtn.rel = "noopener noreferrer";
    demoBtn.className = "btn btn-primary";
    demoBtn.textContent = dict.openDemoBtn;
    actionRow.appendChild(demoBtn);
  }

  heroCard.appendChild(titleEl);
  heroCard.appendChild(summaryEl);
  heroCard.appendChild(overviewTitle);
  heroCard.appendChild(overviewText);
  heroCard.appendChild(highlightsTitle);
  heroCard.appendChild(highlightsList);
  heroCard.appendChild(actionRow);

  container.appendChild(topBar);
  container.appendChild(heroCard);
}

// 4. تطبيق اللغة والاتجاه (RTL / LTR)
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
  renderProjectDetailsPage();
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

// 5. تبديل الوضع الفاتح والداكن مع الحفظ في localStorage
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

// 6. قائمة الجوال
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

(() => {
  const DURATION_MS = 4000;
  const splash = document.getElementById('rz-splash');
  const skipBtn = document.getElementById('rz-skip-btn');
  const fill = document.getElementById('rz-progress-fill');
  const canvas = document.getElementById('rz-particles');

  if (!splash) return;

  const prevOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';

  let closed = false;
  let rafId = 0;

  const closeSplash = () => {
    if (closed) return;
    closed = true;
    clearTimeout(timer);
    cancelAnimationFrame(rafId);
    splash.classList.add('is-leaving');
    document.body.style.overflow = prevOverflow || '';
    setTimeout(() => splash.remove(), 800);
  };

  requestAnimationFrame(() => {
    if (fill) {
      fill.style.transitionDuration = `${DURATION_MS}ms`;
      fill.style.width = '100%';
    }
  });

  const timer = setTimeout(closeSplash, DURATION_MS);

  skipBtn?.addEventListener('click', closeSplash);
  window.addEventListener('wheel', closeSplash, { passive: true, once: true });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' || e.key === 'Enter') closeSplash();
  });

  const ctx = canvas?.getContext('2d');
  if (ctx) {
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const dots = Array.from({ length: 42 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.6,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      a: Math.random() * 0.55 + 0.2,
    }));

    const draw = () => {
      if (closed) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const d of dots) {
        d.x = (d.x + d.vx + canvas.width) % canvas.width;
        d.y = (d.y + d.vy + canvas.height) % canvas.height;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(125, 211, 252, ${d.a})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    };
    draw();
  }
})();
