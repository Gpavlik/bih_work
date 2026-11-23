/**
 * Модуль емоційної підтримки та фідбеку від маскота Бі-хелсі
 * Підключається на всіх сторінках порталу
 */
(function () {
  // 1. База фраз Бі-хелсі
  const PHRASES = {
    submitted: [
      "🚀 Полетіло! Тренер вже наливає каву, щоб зацінити твій шедевр!",
      "🔥 Місію виконано! Тепер офіційно можна видихнути і зробити ковток води.",
      "⚡ Швидкість світла! Поки конкуренти тільки відкривають інструкцію, ти вже все здав.",
      "🎯 Яблучко! Звіт доставлено в штаб. Тримаю за тебе кулачки!",
      "😎 Краса! Якщо за таке не ставлять «відмінно», то я тоді не Бі-хелсі!",
      "💊 Доза знань засвоєна на 100%! Чекаємо вердикту від керівництва."
    ],
    approved: [
      "🏆 Бінго! Твоє завдання зараховано! З таким темпом скоро будеш сам тренінги проводити!",
      "🌟 Фантастика! Керівник у захваті, XP у скарбничці, а ти — легенда нашої команди!",
      "💪 Потужний результат! Візити тепер самі себе закриватимуть від твоєї харизми.",
      "🎉 Вітаю з перемогою! Це був майстер-клас. Готовий до наступного рівня?",
      "🚀 Ти просто космос! Завдання прийнято без зауважень. Так тримати!"
    ],
    rework: [
      "🛠️ Є невеликий апгрейд від тренера! Глянь коментар — там пара штрихів до ідеалу.",
      "💡 Майже в ціль! Тренер підкинув свіжий погляд, давай трохи докрутимо і заберемо свої XP!"
    ]
  };

  function getRandomPhrase(category) {
    const list = PHRASES[category] || PHRASES.submitted;
    return list[Math.floor(Math.random() * list.length)];
  }

  // 2. Ін'єкція CSS стилів для спливаючого вікна Бі-хелсі
  function injectStyles() {
    if (document.getElementById("bihelsi-toast-styles")) return;
    const style = document.createElement("style");
    style.id = "bihelsi-toast-styles";
    style.textContent = `
      .bihelsi-toast-container {
        position: fixed;
        bottom: 25px;
        right: 25px;
        z-index: 99999;
        display: flex;
        flex-direction: column;
        gap: 12px;
        max-width: 380px;
        pointer-events: none;
      }
      .bihelsi-toast {
        pointer-events: auto;
        display: flex;
        align-items: center;
        gap: 14px;
        background: linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%);
        border: 2px solid #27ae60;
        border-radius: 16px;
        padding: 14px 18px;
        box-shadow: 0 15px 35px rgba(39, 174, 96, 0.25);
        font-family: 'Roboto', sans-serif;
        transform: translateX(120%);
        opacity: 0;
        transition: all 0.45s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        position: relative;
      }
      .bihelsi-toast.show {
        transform: translateX(0);
        opacity: 1;
      }
      .bihelsi-toast.rework {
        background: linear-gradient(135deg, #ffffff 0%, #fffbeb 100%);
        border-color: #f59e0b;
        box-shadow: 0 15px 35px rgba(245, 158, 11, 0.25);
      }
      body.dark-mode .bihelsi-toast {
        background: linear-gradient(135deg, #1e293b 0%, #064e3b 100%);
        color: #f8fafc;
        border-color: #22c55e;
      }
      body.dark-mode .bihelsi-toast.rework {
        background: linear-gradient(135deg, #1e293b 0%, #78350f 100%);
        border-color: #fbbf24;
      }
      .bihelsi-toast-avatar {
        width: 58px;
        height: 58px;
        border-radius: 50%;
        flex-shrink: 0;
        border: 2px solid #27ae60;
        background: #fff;
        object-fit: cover;
        animation: bihelsiBounce 1.5s infinite ease-in-out;
      }
      .bihelsi-toast.rework .bihelsi-toast-avatar {
        border-color: #f59e0b;
      }
      @keyframes bihelsiBounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-4px); }
      }
      .bihelsi-toast-body {
        flex: 1;
        padding-right: 14px;
      }
      .bihelsi-toast-title {
        font-size: 13px;
        font-weight: 700;
        color: #16a34a;
        margin-bottom: 4px;
        display: block;
      }
      .bihelsi-toast.rework .bihelsi-toast-title {
        color: #d97706;
      }
      body.dark-mode .bihelsi-toast-title {
        color: #4ade80;
      }
      .bihelsi-toast-text {
        font-size: 13.5px;
        line-height: 1.4;
        color: #1e293b;
        margin: 0;
      }
      body.dark-mode .bihelsi-toast-text {
        color: #f1f5f9;
      }
      .bihelsi-toast-close {
        position: absolute;
        top: 8px;
        right: 10px;
        background: none;
        border: none;
        font-size: 18px;
        color: #64748b;
        cursor: pointer;
        line-height: 1;
      }
      .bihelsi-toast-close:hover {
        color: #ef4444;
      }
    `;
    document.head.appendChild(style);
  }

  function getContainer() {
    let container = document.getElementById("bihelsi-toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "bihelsi-toast-container";
      container.className = "bihelsi-toast-container";
      document.body.appendChild(container);
    }
    return container;
  }

  // 3. Основна функція показу повідомлення
  function showToast(category, customMessage = null, title = "Бі-хелсі на зв'язку!") {
    injectStyles();
    const container = getContainer();
    const text = customMessage || getRandomPhrase(category);

    const toast = document.createElement("div");
    toast.className = `bihelsi-toast ${category === "rework" ? "rework" : ""}`;
    toast.innerHTML = `
      <img src="./mascot.svg" alt="Бі-хелсі" class="bihelsi-toast-avatar" onerror="this.style.display='none'">
      <div class="bihelsi-toast-body">
        <span class="bihelsi-toast-title">${title}</span>
        <p class="bihelsi-toast-text">${text}</p>
      </div>
      <button class="bihelsi-toast-close" title="Закрити">&times;</button>
    `;

    container.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add("show");
    });

    const closeToast = () => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 450);
    };

    toast.querySelector(".bihelsi-toast-close").addEventListener("click", closeToast);

    // Автоматичне закриття через 8 секунд
    setTimeout(closeToast, 8000);
  }

  // 4. Публічний API
  window.BihelsiNotify = {
    // Викликати одразу на сторінці (якщо немає миттєвого редіректу)
    celebrateSubmit: function (customText) {
      showToast("submitted", customText, "Завдання відправлено! 🚀");
    },
    // Викликати ПЕРЕД редіректом (window.location.href = 'cabinet.html'), щоб спрацювало вже в кабінеті
    queueSubmitCelebration: function (customText) {
      sessionStorage.setItem("bihelsi_pending_toast", JSON.stringify({
        category: "submitted",
        text: customText || getRandomPhrase("submitted"),
        title: "Завдання відправлено! 🚀"
      }));
    },
    // Перевірка нових оцінок від тренера / РМ у кабінеті
    checkManagerFeedback: function (courses, currentUserEmail) {
      if (!Array.isArray(courses) || !currentUserEmail) return;

      const storageKey = `bihelsi_seen_reviews_${currentUserEmail}`;
      let seenMap = {};
      try {
        seenMap = JSON.parse(localStorage.getItem(storageKey) || "{}");
      } catch (e) {
        seenMap = {};
      }

      let hasNewApproved = false;
      let hasNewRework = false;
      let latestComment = "";
      let latestTaskTitle = "";

      courses.forEach(item => {
        if (item.userEmail && item.userEmail !== currentUserEmail) return;
        if (!item.assignmentId) return;

        const status = (item.status || "").trim();
        const stateSignature = `${status}_${item.managerComment || ""}_${item.grade || ""}`;

        if (seenMap[item.assignmentId] !== stateSignature) {
          if (status === "Зараховано" || status === "Виконано") {
            hasNewApproved = true;
            latestTaskTitle = (item.courseUrl || "").split("|")[0].trim();
            latestComment = item.managerComment || "";
          } else if (status === "Доопрацювати") {
            hasNewRework = true;
            latestTaskTitle = (item.courseUrl || "").split("|")[0].trim();
            latestComment = item.managerComment || "";
          }
          seenMap[item.assignmentId] = stateSignature;
        }
      });

      localStorage.setItem(storageKey, JSON.stringify(seenMap));

      if (hasNewApproved) {
        let msg = getRandomPhrase("approved");
        if (latestTaskTitle) msg += `<br><small style="opacity:0.85;">📌 <b>${latestTaskTitle}</b></small>`;
        if (latestComment) msg += `<br><small style="opacity:0.9;">💬 Коментар: «${latestComment}»</small>`;
        showToast("approved", msg, "Є фідбек від керівника! 🎉");
      } else if (hasNewRework) {
        let msg = getRandomPhrase("rework");
        if (latestTaskTitle) msg += `<br><small style="opacity:0.85;">📌 <b>${latestTaskTitle}</b></small>`;
        if (latestComment) msg += `<br><small style="opacity:0.9;">💬 Коментар: «${latestComment}»</small>`;
        showToast("rework", msg, "Порада від тренера 💡");
      }
    }
  };

  // 5. Автоматично показуємо відкладене повідомлення після редіректу
  function triggerPendingToast() {
    const pendingRaw = sessionStorage.getItem("bihelsi_pending_toast");
    if (pendingRaw) {
      sessionStorage.removeItem("bihelsi_pending_toast");
      try {
        const data = JSON.parse(pendingRaw);
        setTimeout(() => {
          showToast(data.category || "submitted", data.text || getRandomPhrase(data.category || "submitted"), data.title || "Бі-хелсі на зв'язку!");
        }, 400);
      } catch (e) {}
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", triggerPendingToast);
  } else {
    triggerPendingToast();
  }
})();
