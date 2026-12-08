// Форма подписки
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("newsletter-form");
  const message = document.getElementById("newsletter-message");
  if (!form || !message) return;

  let timer;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    message.textContent =
      "Спасибо, что вы с нами! Мы очень рады вам и будем радовать вас новыми коллекциями ♥";
    message.hidden = false;
    form.reset();
    clearTimeout(timer);
    timer = setTimeout(() => {
      message.hidden = true;
    }, 8000);
  });
});
