const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = [...document.querySelectorAll(".site-nav a[href^='#']")];
const revealTargets = document.querySelectorAll(".reveal");
const parallaxItems = document.querySelectorAll("[data-parallax]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let parallaxFrame = null;

const handleHeader = () => {
  if (!header) {
    return;
  }

  header.classList.toggle("scrolled", window.scrollY > 24);
};

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navToggle.setAttribute("aria-label", !expanded ? "Chiudi il menu di navigazione" : "Apri il menu di navigazione");
    siteNav.classList.toggle("open", !expanded);
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Apri il menu di navigazione");
      siteNav.classList.remove("open");
    });
  });

  document.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof Node)) {
      return;
    }

    if (!siteNav.contains(target) && !navToggle.contains(target)) {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Apri il menu di navigazione");
      siteNav.classList.remove("open");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Apri il menu di navigazione");
      siteNav.classList.remove("open");
    }
  });
}

if (!reducedMotion.matches && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -8% 0px"
  });

  revealTargets.forEach((target) => revealObserver.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}

const activateSectionLink = () => {
  const scrollPoint = window.scrollY + 160;

  navLinks.forEach((link) => {
    const id = link.getAttribute("href");

    if (!id) {
      return;
    }

    const section = document.querySelector(id);

    if (!section) {
      return;
    }

    const active = scrollPoint >= section.offsetTop && scrollPoint < section.offsetTop + section.offsetHeight;
    link.classList.toggle("active", active);
  });
};

const applyParallax = () => {
  if (reducedMotion.matches) {
    return;
  }

  const offset = window.scrollY;

  parallaxItems.forEach((item) => {
    const speed = Number(item.dataset.parallax || 0.12);
    const elementTop = item.offsetTop;
    const movement = (offset - elementTop) * speed;
    item.style.transform = `translate3d(0, ${movement}px, 0)`;
  });
};

const requestParallax = () => {
  if (parallaxFrame !== null) {
    return;
  }

  parallaxFrame = window.requestAnimationFrame(() => {
    applyParallax();
    parallaxFrame = null;
  });
};

handleHeader();
activateSectionLink();
applyParallax();

window.addEventListener("scroll", () => {
  handleHeader();
  activateSectionLink();
  requestParallax();
}, { passive: true });

window.addEventListener("resize", () => {
  activateSectionLink();
  requestParallax();
});
