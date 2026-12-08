// Шапка: закрытие рекламной плашки, бургер-меню, выпадающий список «Магазин»
document.addEventListener("DOMContentLoaded", () => {
  const MOBILE = window.matchMedia("(max-width: 1054px)");

  const topBar = document.getElementById("top-bar");
  const topBarClose = document.getElementById("top-bar-close");
  const header = document.querySelector(".header");
  const burger = document.getElementById("burger-toggle");
  const menu = document.getElementById("header__menu");
  const dropdowns = document.querySelectorAll("[data-dropdown]");

  // Меню начинается сразу под шапкой: считаем, где шапка заканчивается
  const updateMenuTop = () => {
    if (!header) return;
    const bottom = Math.max(
      0,
      Math.round(header.getBoundingClientRect().bottom),
    );
    document.documentElement.style.setProperty("--menu-top", bottom + "px");
  };

  // ---------- Рекламная плашка ----------
  if (topBar && topBarClose) {
    topBarClose.addEventListener("click", () => {
      topBar.classList.add("top-bar--hidden");
      updateMenuTop();
    });
  }

  // ---------- Выпадающие списки ----------
  const setDropdown = (item, open) => {
    const toggle = item.querySelector(".menu__toggle");
    item.classList.toggle("menu__item--open", open);
    if (toggle) toggle.setAttribute("aria-expanded", String(open));
  };

  const closeDropdowns = () => dropdowns.forEach((i) => setDropdown(i, false));

  dropdowns.forEach((item) => {
    const toggle = item.querySelector(".menu__toggle");
    if (!toggle) return;

    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !item.classList.contains("menu__item--open");
      closeDropdowns();
      setDropdown(item, willOpen);
    });

    // На десктопе список открывается и при наведении мыши
    item.addEventListener("mouseenter", () => {
      if (!MOBILE.matches && window.matchMedia("(any-hover: hover)").matches) {
        setDropdown(item, true);
      }
    });
    item.addEventListener("mouseleave", () => {
      if (!MOBILE.matches) setDropdown(item, false);
    });
  });

  // Клик вне меню закрывает выпадающий список
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-dropdown]")) closeDropdowns();
  });

  // ---------- Бургер-меню ----------
  const setMenu = (open) => {
    if (!burger || !menu) return;
    if (open) updateMenuTop();
    menu.classList.toggle("header__menu--open", open);
    burger.classList.toggle("burger--open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    document.documentElement.classList.toggle("is-menu-open", open);
    if (!open) closeDropdowns();
  };

  if (burger && menu) {
    // Один и тот же крестик слева открывает и закрывает меню
    burger.addEventListener("click", () => {
      setMenu(!menu.classList.contains("header__menu--open"));
    });

    // Закрываем при переходе по ссылке внутри меню
    menu.addEventListener("click", (e) => {
      if (e.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        setMenu(false);
        closeDropdowns();
      }
    });

    // При переходе на десктоп сбрасываем мобильное состояние
    MOBILE.addEventListener("change", () => setMenu(false));
  }

  window.addEventListener("resize", updateMenuTop);
  window.addEventListener("scroll", updateMenuTop, { passive: true });
  updateMenuTop();
});
