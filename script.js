const languageSelect = document.getElementById("languageSelect");
const heroTitle = document.getElementById("heroTitle");
const heroText = document.getElementById("heroText");
const scrollNote = document.getElementById("scrollNote");
const newsletterForm = document.getElementById("newsletterForm");
const formStatus = document.getElementById("formStatus");

languageSelect.addEventListener("change", function () {
  if (this.value === "ar") {
    document.documentElement.setAttribute("lang", "ar");
    document.documentElement.setAttribute("dir", "rtl");

    heroTitle.textContent = "الاستدامة عبر الزمن";
    heroText.textContent =
      "استكشف رحلة Intel عبر الزمن واكتشف كيف ساعد الابتكار والمسؤولية والتقنية في بناء مستقبل أكثر استدامة.";
    scrollNote.textContent =
      "مرر لعرض الخط الزمني | ضع المؤشر فوق البطاقات لمعرفة المزيد!";
  } else {
    document.documentElement.setAttribute("lang", "en");
    document.documentElement.setAttribute("dir", "ltr");

    heroTitle.textContent = "Sustainability Through the Ages";
    heroText.textContent =
      "Explore Intel's journey through time and discover how innovation, responsibility, and technology helped shape a more sustainable future.";
    scrollNote.textContent =
      "Scroll to view the timeline | Hover over cards to learn more!";
  }
});

newsletterForm.addEventListener("submit", function (event) {
  event.preventDefault();

  formStatus.textContent =
    "Thank you for subscribing to the Intel sustainability newsletter!";

  newsletterForm.reset();
});