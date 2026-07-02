const MANAGERS = {
  1: { phone: "79217405277", display: "+7 (921) 740-52-77" },
  2: { phone: "79213561912", display: "+7 (921) 356-19-12" },
};

const burger = document.querySelector(".burger");
const mobileNav = document.querySelector(".mobile-nav");

if (burger && mobileNav) {
  burger.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("is-open");
    mobileNav.hidden = !isOpen;
    burger.setAttribute("aria-expanded", String(isOpen));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("is-open");
      mobileNav.hidden = true;
      burger.setAttribute("aria-expanded", "false");
    });
  });
}

function buildMessage(data) {
  const lines = [
    "Заявка с сайта «Клининг Мафия»",
    "",
    `Имя: ${data.name}`,
    `Телефон: ${data.phone}`,
    `Услуга: ${data.service}`,
  ];

  if (data.address) lines.push(`Адрес: ${data.address}`);
  if (data.date) lines.push(`Дата: ${data.date}`);
  if (data.comment) lines.push(`Комментарий: ${data.comment}`);

  return lines.join("\n");
}

function openWhatsApp(phone, text) {
  const encoded = encodeURIComponent(text);
  window.open(`https://wa.me/${phone}?text=${encoded}`, "_blank", "noopener,noreferrer");
}

const form = document.getElementById("bookingForm");
const serviceSelect = document.getElementById("serviceSelect");

// Обработчик для кнопок "Заказать" в ценах
document.querySelectorAll('.price-btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    e.preventDefault();
    const service = this.dataset.service;
    if (service && serviceSelect) {
      for (let option of serviceSelect.options) {
        if (option.text === service) {
          option.selected = true;
          break;
        }
      }
    }
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
  });
});

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const service = String(formData.get("service") || "").trim();

    if (!name || !phone || !service) {
      form.reportValidity();
      return;
    }

    const managerKey = formData.get("manager") || "1";
    const manager = MANAGERS[managerKey] || MANAGERS[1];

    const message = buildMessage({
      name,
      phone,
      service,
      address: String(formData.get("address") || "").trim(),
      date: String(formData.get("date") || "").trim(),
      comment: String(formData.get("comment") || "").trim(),
    });

    openWhatsApp(manager.phone, message);
  });
}

// Минимальная дата — сегодня
const dateInput = document.querySelector('input[name="date"]');
if (dateInput) {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  dateInput.min = `${yyyy}-${mm}-${dd}`;
}

// Кнопка "Наверх" — исправлена
const footerUp = document.getElementById('footerUp');
if (footerUp) {
  footerUp.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// =============================================
// АНИМАЦИЯ ЦИФР ПРИ ЗАГРУЗКЕ СТРАНИЦЫ
// =============================================

// =============================================
// АНИМАЦИЯ ЦИФР ПРИ ЗАГРУЗКЕ СТРАНИЦЫ (только для 500+)
// =============================================

function animateNumbers() {
  const stats = document.querySelectorAll('.hero__stats strong');
  
  if (!stats.length) return;
  
  // Оставляем только первый элемент (500+), остальные показываем сразу
  const targetElement = stats[0]; // только 500+
  
  // Получаем целевое число
  const text = targetElement.textContent.trim();
  const target = parseInt(text.replace(/[^0-9]/g, ''));
  const suffix = text.replace(/[0-9]/g, '');
  
  // Настройки анимации
  const duration = 2000;
  const startTime = performance.now();
  let current = 0;
  
  function updateNumber(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeOut = t => 1 - Math.pow(1 - t, 3);
    const value = Math.round(target * easeOut(progress));
    
    targetElement.textContent = value + suffix;
    
    if (progress < 1) {
      requestAnimationFrame(updateNumber);
    } else {
      targetElement.textContent = target + suffix;
    }
  }
  
  requestAnimationFrame(updateNumber);
}

// Запускаем анимацию
if (document.readyState === 'complete') {
  animateNumbers();
} else {
  window.addEventListener('load', animateNumbers);
}

// Запускаем анимацию когда страница полностью загрузится
if (document.readyState === 'complete') {
  animateNumbers();
} else {
  window.addEventListener('load', animateNumbers);
}