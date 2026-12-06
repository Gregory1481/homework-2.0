(function () {
  "use strict";

  const SPEED = 1;
  const SMOOTHING = 0.14;

  function init() {
    const viewport = document.querySelector(".reviews__track");
    const list = document.querySelector(".reviews__list");
    if (!viewport || !list) return;

    const originals = Array.from(list.children);
    const n = originals.length;
    if (n < 2) return;

    const prevBtn = document.querySelector(".reviews__arrow--prev");
    const nextBtn = document.querySelector(".reviews__arrow--next");

    // Клоны слева и справа
    const clone = (el) => {
      const c = el.cloneNode(true);
      c.setAttribute("aria-hidden", "true");
      return c;
    };
    originals
      .slice()
      .forEach((el) => list.insertBefore(clone(el), originals[0]));
    originals.forEach((el) => list.appendChild(clone(el)));

    viewport.style.overflow = "hidden";
    viewport.style.scrollSnapType = "none";
    viewport.style.touchAction = "pan-y";
    viewport.scrollLeft = 0;
    list.style.willChange = "transform";

    [prevBtn, nextBtn].forEach((b) => b && (b.disabled = false));

    const slides = Array.from(list.children);
    let setWidth = 0;
    let stepWidth = 0;
    let current = 0;
    let target = 0;
    let raf = null;

    function measure() {
      setWidth = slides[2 * n].offsetLeft - slides[n].offsetLeft;
      stepWidth = slides[n + 1].offsetLeft - slides[n].offsetLeft;
    }

    function render() {
      current += (target - current) * SMOOTHING;
      while (current >= setWidth) {
        current -= setWidth;
        target -= setWidth;
      }
      while (current < 0) {
        current += setWidth;
        target += setWidth;
      }
      list.style.transform = "translate3d(" + -(setWidth + current) + "px,0,0)";
      if (Math.abs(target - current) > 0.1) {
        raf = requestAnimationFrame(render);
      } else {
        current = target;
        list.style.transform =
          "translate3d(" + -(setWidth + current) + "px,0,0)";
        raf = null;
      }
    }
    const kick = () => {
      if (raf === null) raf = requestAnimationFrame(render);
    };
    const move = (dx) => {
      target += dx;
      kick();
    };

    // Колесо мыши
    viewport.addEventListener(
      "wheel",
      (e) => {
        const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        if (!d) return;
        e.preventDefault();
        move((e.deltaMode === 1 ? d * 32 : d) * SPEED);
      },
      { passive: false },
    );

    // Стрелки и клавиатура
    prevBtn && prevBtn.addEventListener("click", () => move(-stepWidth));
    nextBtn && nextBtn.addEventListener("click", () => move(stepWidth));
    viewport.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        move(-stepWidth);
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        move(stepWidth);
      }
    });

    let drag = false,
      startX = 0,
      startTarget = 0;
    viewport.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse") return;
      drag = true;
      startX = e.clientX;
      startTarget = target;
    });
    window.addEventListener("pointermove", (e) => {
      if (!drag) return;
      target = startTarget - (e.clientX - startX);
      kick();
    });
    const stop = () => {
      drag = false;
    };
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);

    const desktop = window.matchMedia("(min-width: 768px)");
    function setStart() {
      measure();
      current = target = desktop.matches
        ? stepWidth
        : stepWidth * Math.min(4, n - 1);
      list.style.transform = "translate3d(" + -(setWidth + current) + "px,0,0)";
    }
    setStart();
    desktop.addEventListener("change", setStart);
    window.addEventListener("load", setStart);
    window.addEventListener("resize", () => {
      const ratio = setWidth ? current / setWidth : 0;
      measure();
      current = target = ratio * setWidth;
      list.style.transform = "translate3d(" + -(setWidth + current) + "px,0,0)";
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
