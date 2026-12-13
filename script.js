// Oppozi landing — nav, scroll reveals, interactive mock, tilt & spotlight

// Sticky nav blur
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 24);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Reveal on scroll (staggered via --d)
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Cursor spotlight on cards (sets --mx/--my CSS vars)
document.querySelectorAll(".card, .ai-card").forEach((el) => {
  el.addEventListener("mousemove", (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
});

// 3D tilt on the hero mock
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const mock = document.getElementById("mock");
const visual = mock ? mock.parentElement : null;
if (mock && visual && !reduceMotion && window.matchMedia("(hover: hover)").matches) {
  visual.addEventListener("mousemove", (e) => {
    const r = mock.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    mock.style.transform = `perspective(1100px) rotateY(${x * 7}deg) rotateX(${y * -7}deg)`;
  });
  visual.addEventListener("mouseleave", () => {
    mock.style.transform = "perspective(1100px) rotateY(0deg) rotateX(0deg)";
  });
}

// Interactive hero mock: clickable nav + auto-cycle
(() => {
  const root = document.querySelector(".mock");
  if (!root) return;
  const buttons = [...root.querySelectorAll(".mock-nav button")];
  const views = [...root.querySelectorAll(".mock-view")];
  if (!buttons.length) return;

  let timer = null;
  let current = 0;

  const show = (i) => {
    current = i;
    buttons.forEach((b, j) => b.classList.toggle("active", j === i));
    views.forEach((v, j) => v.classList.toggle("active", j === i));
  };
  const start = () => {
    stop();
    timer = setInterval(() => show((current + 1) % views.length), 4500);
  };
  const stop = () => { if (timer) clearInterval(timer), (timer = null); };

  buttons.forEach((b, i) =>
    b.addEventListener("click", () => { show(i); stop(); start(); })
  );

  const visual = root.closest(".hero-visual") || root;
  visual.addEventListener("mouseenter", stop);
  visual.addEventListener("mouseleave", start);
  if (!reduceMotion) start();
})();