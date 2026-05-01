window.addEventListener("load", () => {
  const logo = document.querySelector(".logo");
  const text = document.querySelector(".right");

  // ANIMAÇÃO LOGO
  if (logo) {
    logo.animate(
      [
        { transform: "scale(2)", opacity: 0 },
        { transform: "scale(1)", opacity: 1 }
      ],
      {
        duration: 1200,
        easing: "ease-out",
        fill: "forwards"
      }
    );
  }

  // ANIMAÇÃO TEXTO
  if (text) {
    setTimeout(() => {
      text.animate(
        [
          { transform: "translateX(100px)", opacity: 0 },
          { transform: "translateX(0)", opacity: 1 }
        ],
        {
          duration: 1000,
          easing: "ease-out",
          fill: "forwards"
        }
      );
    }, 500);
  }
});

/* ================= SCROLL REVEAL ================= */
const reveals = document.querySelectorAll(".reveal-left, .reveal-right");

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  reveals.forEach((el) => {
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);

/* ================= NAV ACTIVE ================= */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();

    if (rect.top <= 150 && rect.bottom >= 150) {
      current = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

/* ================= SMOOTH SCROLL ================= */
navLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");

    if (targetId.startsWith("#")) {
      e.preventDefault();

      const target = document.querySelector(targetId);

      if (target) {
        target.scrollIntoView({
          behavior: "smooth"
        });
      }
    }
  });
});

/* ================= ICONS ================= */
if (window.lucide) {
  lucide.createIcons();
}

function moveCarousel(id, direction) {
  const carousel = document.getElementById(id);

  const cardWidth = 300; // largura do card + gap

  carousel.scrollBy({
    left: direction * cardWidth,
    behavior: "smooth"
  });
}
const toggleBtn = document.getElementById('theme-toggle');

function updateThemeIcon(){

  if(document.body.classList.contains('dark-mode')){

    toggleBtn.innerHTML = `
      <i data-lucide="sun"></i>
    `;

  }else{

    toggleBtn.innerHTML = `
      <i data-lucide="moon"></i>
    `;

  }

  lucide.createIcons();
}

toggleBtn.addEventListener('click', () => {

  document.body.classList.toggle('dark-mode');

  if(document.body.classList.contains('dark-mode')){
    localStorage.setItem('theme','dark');
  }else{
    localStorage.setItem('theme','light');
  }

  updateThemeIcon();

});

// TEMA SALVO
if(localStorage.getItem('theme') === 'dark'){
  document.body.classList.add('dark-mode');
}

updateThemeIcon();

/* ========================================= */
/* FAQ EXPANSÍVEL */
/* ========================================= */

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {

  const question = item.querySelector('.faq-question');

  question.addEventListener('click', () => {

    item.classList.toggle('active');

  });

});

/* ========================================= */
/* MENU MOBILE SIDEBAR */
/* ========================================= */

const mobileBtn = document.getElementById('mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');
const overlay = document.getElementById('mobile-overlay');

mobileBtn.addEventListener('click', () => {

  navMenu.classList.toggle('active');

  overlay.classList.toggle('active');

});

/* FECHAR AO CLICAR NO OVERLAY */

overlay.addEventListener('click', () => {

  navMenu.classList.remove('active');

  overlay.classList.remove('active');

});

/* FECHAR AO CLICAR EM UM LINK */

const mobileLinks = document.querySelectorAll('.nav-menu a');

mobileLinks.forEach(link => {

  link.addEventListener('click', () => {

    navMenu.classList.remove('active');

    overlay.classList.remove('active');

  });

});

