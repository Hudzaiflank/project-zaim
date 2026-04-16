function scrollToSOP() {
  document.getElementById("sop").scrollIntoView({
    behavior: "smooth",
  });
}

/* NAVBAR TOGGLE */
function toggleMenu() {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("active");
}

/* HAMBURGER CLICK */
const hamburger = document.getElementById("hamburger");
if (hamburger) {
  hamburger.addEventListener("click", toggleMenu);
}

/* SMOOTH SCROLL */
document.querySelectorAll("a[href^='#']").forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    // Close menu jika mobile
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");
    if (hamburger.classList.contains("active")) {
      hamburger.classList.remove("active");
      navLinks.classList.remove("active");
    }

    document
      .querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

/* LAZY LOAD PDF */
const iframes = document.querySelectorAll("iframe[data-src]");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const iframe = entry.target;
      iframe.src = iframe.dataset.src;
      observer.unobserve(iframe);
    }
  });
});

iframes.forEach((i) => observer.observe(i));
