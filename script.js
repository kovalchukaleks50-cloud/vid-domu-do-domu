"use strict";

document.addEventListener("DOMContentLoaded", function () {
  // ==================================
  // 1. ЭЛЕМЕНТЫ СТРАНИЦЫ
  // ==================================

  const navbar = document.querySelector(".navbar");

  const sections = document.querySelectorAll(
    "main section[id], main header[id]",
  );

  const navLinks = document.querySelectorAll('.navbar .nav-link[href^="#"]');

  // ==================================
  // 2. ИНДИКАТОР ПРОКРУТКИ
  // ==================================

  const progressBar = document.createElement("div");

  progressBar.classList.add("scroll-progress");

  document.body.append(progressBar);

  // ==================================
  // 3. КНОПКА ВОЗВРАТА НАВЕРХ
  // ==================================

  const topButton = document.createElement("button");

  topButton.classList.add("back-to-top");

  topButton.innerHTML = '<i class="bi bi-arrow-up"></i>';

  topButton.setAttribute("aria-label", "Повернутися нагору");

  document.body.append(topButton);

  topButton.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // ==================================
  // 4. ОБРАБОТКА ПРОКРУТКИ
  // ==================================

  function handleScroll() {
    const scrollTop = window.scrollY;

    const scrollHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

    progressBar.style.width = progress + "%";

    // Изменение шапки

    navbar.classList.toggle("scrolled", scrollTop > 50);

    // Показ кнопки наверх

    topButton.classList.toggle("show", scrollTop > 400);
  }

  window.addEventListener("scroll", handleScroll);

  handleScroll();

  // ==================================
  // 5. АНИМАЦИЯ ПОЯВЛЕНИЯ БЛОКОВ
  // ==================================

  const animatedElements = document.querySelectorAll(
    ".section-title, .section-intro, " +
      ".info-card, .location-card, " +
      ".feature-panel, .step-number",
  );

  animatedElements.forEach(function (element) {
    element.classList.add("reveal");
  });

  const revealObserver = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    },
  );

  animatedElements.forEach(function (element) {
    revealObserver.observe(element);
  });

  // ==================================
  // 6. АКТИВНЫЙ ПУНКТ МЕНЮ
  // ==================================

  const sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const currentId = entry.target.id;

          navLinks.forEach(function (link) {
            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentId) {
              link.classList.add("active");
            }
          });
        }
      });
    },
    {
      rootMargin: "-25% 0px -65% 0px",
    },
  );

  sections.forEach(function (section) {
    sectionObserver.observe(section);
  });

  // ==================================
  // 7. ЗАКРЫТИЕ МОБИЛЬНОГО МЕНЮ
  // ==================================

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      const menu = document.querySelector("#mainNav");

      if (menu && menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  console.log("Сайт «Від дому до дому» завантажений!");
});
