// Окно «Заявка на заказ»
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("order-modal");
  const openBtn = document.getElementById("order-open");
  const closeBtn = document.getElementById("order-close");
  const form = document.getElementById("order-form");
  const success = document.getElementById("order-success");
  if (!modal || !openBtn || !form) return;

  let timer;
  const reset = () => {
    clearTimeout(timer);
    form.reset();
    form.hidden = false;
    success.hidden = true;
    document.documentElement.style.overflow = "";
  };

  openBtn.addEventListener("click", (e) => {
    e.preventDefault();
    reset();
    modal.showModal();
    document.documentElement.style.overflow = "hidden";
  });
  closeBtn.addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close(); // клик по затемнению
  });
  modal.addEventListener("close", reset);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    form.hidden = true;
    success.hidden = false;
    timer = setTimeout(() => modal.close(), 3000);
  });
});
