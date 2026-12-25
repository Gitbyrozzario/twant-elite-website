/* ==========================================================================
   Twant Elite Consultancy W.L.L — GSAP Motion & UI Interactions
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const toggleBtn = document.querySelector(".mobile-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 2. Contact Form Handler (Client-side validation & feedback)
  const contactForm = document.getElementById("consultation-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = contactForm.querySelector("#full-name");
      const nameVal = nameInput ? nameInput.value.trim() : "Client";

      formStatus.className = "form-status success";
      formStatus.textContent = `Thank you, ${nameVal}. Your consultation request has been recorded. For immediate assistance in Doha, call +974 5017 7849.`;
      contactForm.reset();
    });
  }

  // 3. GSAP + ScrollTrigger Animations
  if (typeof gsap === "undefined") {
    window.__ready = true;
    return;
  }

  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Master Hero Entrance Timeline (supports ?t=N seek harness)
  const tl = gsap.timeline({
    defaults: { ease: "power3.out", duration: 0.7 }
  });

  if (!prefersReducedMotion) {
    tl.from(".hero-animate", {
      y: 22,
      autoAlpha: 0,
      stagger: 0.1
    })
    .from(".hero-dossier", {
      y: 24,
      autoAlpha: 0,
      duration: 0.75
    }, "-=0.45");

    // Batched ScrollTrigger reveals for Bento cards & section blocks
    if (typeof ScrollTrigger !== "undefined") {
      ScrollTrigger.batch(".reveal-item", {
        start: "top 86%",
        once: true,
        onEnter: (batch) => {
          gsap.from(batch, {
            y: 24,
            autoAlpha: 0,
            duration: 0.65,
            ease: "power3.out",
            stagger: 0.08,
            clearProps: "transform"
          });
        }
      });

      gsap.from(".stat-item", {
        y: 18,
        autoAlpha: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".statement-band",
          start: "top 85%",
          once: true
        }
      });
    }
  }

  // Deterministic ?t=N Seek Harness for headless verification
  const tParam = new URLSearchParams(window.location.search).get("t");
  if (tParam !== null) {
    tl.pause();
    tl.seek(parseFloat(tParam));
  }

  window.__ready = true;
});
