const revealItems = document.querySelectorAll("[data-reveal]");
const parallaxItems = document.querySelectorAll("[data-parallax]");
const focusItems = document.querySelectorAll(".dish-card, [data-menu-section], .journey-step");
const menuTabs = document.querySelectorAll(".menu-tabs a");
const menuSections = document.querySelectorAll("[data-menu-section]");
const hero = document.querySelector(".hero");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min((index % 4) * 55, 165)}ms`;
  revealObserver.observe(item);
});

window.addEventListener("load", () => {
  window.setTimeout(() => {
    document.body.classList.add("intro-done");
  }, 2400);
});

let ticking = false;

function updateParallax() {
  const viewportMid = window.innerHeight / 2;

  parallaxItems.forEach((item) => {
    const strength = Number(item.dataset.parallax || 0.12);
    const rect = item.getBoundingClientRect();
    const distance = rect.top + rect.height / 2 - viewportMid;
    item.style.transform = `translate3d(0, ${distance * strength * -0.18}px, 0)`;
  });

  focusItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    const itemMid = rect.top + rect.height / 2;
    const distance = Math.abs(itemMid - viewportMid);
    const focus = Math.max(0.18, 1 - distance / (window.innerHeight * 0.72));
    item.style.setProperty("--focus", focus.toFixed(3));
    item.classList.toggle("is-focused", focus > 0.68);
  });

  if (hero) {
    const progress = Math.min(1, Math.max(0, window.scrollY / Math.max(1, hero.offsetHeight)));
    hero.style.setProperty("--hero-progress", progress.toFixed(3));
  }

  let activeSectionId = "";
  menuSections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.45 && rect.bottom > window.innerHeight * 0.28) {
      activeSectionId = section.id;
    }
  });

  if (activeSectionId) {
    menuTabs.forEach((tab) => {
      tab.classList.toggle("active", tab.getAttribute("href") === `#${activeSectionId}`);
    });
  }

  ticking = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  },
  { passive: true }
);

updateParallax();
