// Автоматичне підключення модуля сповіщень Бі-хелсі на всіх сторінках
(function loadBihelsiNotify() {
  if (!document.querySelector('script[src*="bihelsi-notify.js"]')) {
    const s = document.createElement('script');
    s.src = './bihelsi-notify.js';
    s.async = false;
    document.head.appendChild(s);
  }
})();

fetch('header.inc')
  .then(response => {
    if (!response.ok) throw new Error('Не вдалося завантажити header.html');
    return response.text();
  })
  .then(htmlData => {
    document.getElementById('header-container').innerHTML = htmlData;

    const menuBtn = document.querySelector('[data-menu-button]');
    const mobileMenu = document.querySelector('[data-menu]');

    if (menuBtn && mobileMenu) {
      menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('is-open');
      });
    }
  })
  .catch(err => console.error('Помилка хедера:', err));

fetch('footer.inc')
  .then(response => response.text())
  .then(data => {
    const footerContainer = document.getElementById('footer-container');
    if (footerContainer) {
      footerContainer.innerHTML = data;
    }

    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if (scrollTopBtn) {
      scrollTopBtn.onclick = function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    }
  })
  .catch(error => console.error('Помилка завантаження футера:', error));

let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');
  if (!header) return;

  const currentScrollY = window.scrollY;

  if (currentScrollY > lastScrollY && currentScrollY > 100) {
    header.classList.add('header--hidden');
  } else {
    header.classList.remove('header--hidden');
  }

  lastScrollY = currentScrollY;
});

document.addEventListener("DOMContentLoaded", () => {
  const backLinks = document.querySelectorAll("a, button");
  
  backLinks.forEach(el => {
    if (el.textContent.trim() === "Мій кабінет" || el.innerText.trim() === "Мій кабінет") {
      if (el.tagName === "A") {
        el.href = "./cabinet.html";
      } else if (el.tagName === "BUTTON") {
        el.onclick = () => { window.location.href = "./cabinet.html"; };
      }
    }
    
    const textSpan = el.querySelector(".text__work");
    if (textSpan && textSpan.textContent.trim() === "Мій кабінет") {
      let parentLink = textSpan.closest("a");
      if (parentLink) {
        parentLink.href = "./cabinet.html";
      }
    }
  });
});