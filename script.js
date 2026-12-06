const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".primary-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  nav.classList.toggle("open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
    document.body.classList.remove("menu-open");
  });
});

const packageSelect = document.querySelector("#package-select");
const dateInput = document.querySelector('input[name="date"]');
const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .split("T")[0];
dateInput.min = localDate;

const hero = document.querySelector(".hero");
const heroImage = document.querySelector(".hero-image");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (hero && heroImage) {
  const updateTarget = () => {
    const progress = Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight));
    const maxShift = window.innerWidth <= 760 ? 20 : 44;
    heroImage.style.setProperty("--hero-parallax-y", `${(progress * maxShift).toFixed(2)}px`);
  };

  const enableParallax = () => {
    if (reduceMotion.matches) return;
    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", updateTarget, { passive: true });
    updateTarget();
  };

  const disableParallax = () => {
    heroImage.style.removeProperty("--hero-parallax-y");
    window.removeEventListener("scroll", updateTarget);
    window.removeEventListener("resize", updateTarget);
  };

  reduceMotion.addEventListener("change", (event) => {
    if (event.matches) disableParallax();
    else enableParallax();
  });

  enableParallax();
}

document.querySelectorAll("[data-package]").forEach((button) => {
  button.addEventListener("click", () => {
    packageSelect.value = button.dataset.package;
    document.querySelector("#booking").scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelector("#booking-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const message = [
    "مرحباً APEX SHIELD",
    "",
    `الاسم: ${data.get("name")}`,
    `رقم الموبايل: ${data.get("phone")}`,
    `موديل السيارة: ${data.get("car")}`,
    `الباقة أو الخدمة: ${data.get("package")}`,
    `اليوم المفضل: ${data.get("date")}`,
  ].join("\n");

  window.open(`https://wa.me/201098452310?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
