/* =========================
   SCROLL KE SECTION SOP
========================= */
function scrollToSOP() {
  const sop = document.getElementById("sop");
  if (sop) {
    sop.scrollIntoView({
      behavior: "smooth",
    });
  }
}

/* =========================
   SMOOTH SCROLL NAVBAR
========================= */
document.querySelectorAll("a[href^='#']").forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

/* =========================
   LAZY LOAD PDF (INTERSECTION OBSERVER)
========================= */

// ambil semua iframe yang punya data-src
const iframes = document.querySelectorAll("iframe[data-src]");

// cek apakah browser support
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const iframe = entry.target;

          // ambil link PDF dari data-src
          const src = iframe.getAttribute("data-src");

          if (src) {
            iframe.setAttribute("src", src);
          }

          // berhenti observe setelah load
          observer.unobserve(iframe);
        }
      });
    },
    {
      root: null,
      threshold: 0.2,
    },
  );

  // observe semua iframe
  iframes.forEach((iframe) => {
    observer.observe(iframe);
  });
} else {
  /* =========================
     FALLBACK (browser lama)
  ========================= */
  iframes.forEach((iframe) => {
    iframe.setAttribute("src", iframe.getAttribute("data-src"));
  });
}
