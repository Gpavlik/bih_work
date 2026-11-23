document.addEventListener("DOMContentLoaded", () => {
  const userEmail = localStorage.getItem("allowedEmail");
  let mpName = localStorage.getItem("userFullName") || userEmail;
  let rmName = "Admin";

  if (userEmail && typeof users !== 'undefined' && users[userEmail]) {
    mpName = users[userEmail];
  }

  const displayMpNameEl = document.getElementById("displayMpName");
  if (displayMpNameEl) {
    displayMpNameEl.textContent = mpName;
  }

  const form = document.getElementById("trainingTaskForm");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const urlParams = new URLSearchParams(window.location.search);
      let currentAssignmentId = urlParams.get('assignmentId');

      if (!currentAssignmentId) {
        currentAssignmentId = localStorage.getItem("currentAssignmentId");
      }

      if (!currentAssignmentId) {
        alert("❌ Помилка: Завдання не ідентифіковано. Будь ласка, перейдіть до виконання завдання виключно через свій Особистий кабінет.");
        return;
      }

      const reportText = document.getElementById("taskReportText").value.trim();
      if (!reportText) {
        alert("Будь ласка, заповніть відповідь на завдання!");
        return;
      }

      const submitBtn = document.getElementById("submitTaskBtn");
      submitBtn.textContent = "⏳ Надсилається звіт...";
      submitBtn.disabled = true;

      const currentFilename = window.location.pathname.split('/').pop();
      const trainingFilename = currentFilename.replace(" task", "");
      const taskTitle = document.querySelector("h2.title") ? document.querySelector("h2.title").textContent : "Тренінгове завдання";

      const taskData = {
        type: "taskReport",
        assignmentId: currentAssignmentId,
        email: userEmail,
        trainingFile: trainingFilename,
        mpName: mpName,
        rmName: rmName,
        skill: taskTitle,
        products: currentFilename,
        reportText: reportText,
        reportLink: "Відсутнє",
        status: "Потребує перевірки",
        dateSubmitted: new Date().toLocaleDateString('uk-UA')
      };

      const scriptURL = "https://script.google.com/macros/s/AKfycby87iUOv2tul_QrIBiuJ8JgcfCOl4WQ3igIuIDNWpZS4CN2y27RRtD752dyePFZRvGf8A/exec";
      const params = new URLSearchParams(taskData).toString();

      try {
        await fetch(`${scriptURL}?${params}`, {
          method: "GET"
        });

        // Ставимо в чергу бадьоре привітання від Бі-хелсі після переходу в кабінет
        if (window.BihelsiNotify) {
          window.BihelsiNotify.queueSubmitCelebration();
        } else {
          sessionStorage.setItem("bihelsi_pending_toast", JSON.stringify({
            category: "submitted",
            title: "Завдання відправлено! 🚀"
          }));
        }

        localStorage.removeItem("currentAssignmentId");
        window.location.href = "./cabinet.html";
      } catch (error) {
        console.error("Помилка:", error);
        alert("❌ Сталася помилка при надсиланні. Спробуйте ще раз.");
        submitBtn.textContent = "📤 Надіслати на перевірку РМ та супервайзеру";
        submitBtn.disabled = false;
      }
    });
  }
});