/* ==========================================================================
   Twant Elite Consultancy W.L.L — Cinematic GSAP + ScrollTrigger Motion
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

  // 2. Contact Form Handler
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

  // 3. GSAP + ScrollTrigger Setup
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
    defaults: { ease: "power3.out", duration: 0.75 }
  });

  if (!prefersReducedMotion) {
    // Staggered fade-up reveal for Hero text and buttons
    tl.from(".hero-animate", {
      y: 26,
      autoAlpha: 0,
      stagger: 0.11
    })
    .from(".hero-visual-animate, .hero-dossier", {
      y: 28,
      scale: 0.98,
      autoAlpha: 0,
      duration: 0.85
    }, "-=0.5");

    if (typeof ScrollTrigger !== "undefined") {
      // Subtle Parallax on Dark Teal Banner geometric pattern
      const bannerPattern = document.querySelector(".teal-banner-pattern");
      if (bannerPattern) {
        gsap.to(bannerPattern, {
          y: 45,
          ease: "none",
          scrollTrigger: {
            trigger: ".highlight-banner-section",
            start: "top bottom",
            end: "bottom top",
            scrub: 1
          }
        });
      }

      // Gentle reveal on Dark Teal Banner prompt & overlapping Quote Card
      const bannerPrompt = document.querySelector(".banner-reveal");
      if (bannerPrompt) {
        gsap.from(bannerPrompt, {
          y: 22,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".teal-banner-backdrop",
            start: "top 82%",
            once: true
          }
        });
      }

      const quoteCard = document.querySelector(".quote-card");
      if (quoteCard) {
        gsap.from(quoteCard, {
          y: 36,
          autoAlpha: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".quote-card-wrap",
            start: "top 85%",
            once: true
          }
        });
      }

      // Staggered entrance for About value badges
      const badges = document.querySelectorAll(".badge-reveal");
      if (badges.length) {
        gsap.from(badges, {
          y: 22,
          autoAlpha: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".value-badges-grid",
            start: "top 86%",
            once: true
          }
        });
      }

      // Staggered entrance for 4 Team Member cards
      const teamCards = document.querySelectorAll(".team-card");
      if (teamCards.length) {
        gsap.from(teamCards, {
          y: 30,
          autoAlpha: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".team-grid",
            start: "top 84%",
            once: true
          }
        });
      }

      // Batched general scroll reveals
      ScrollTrigger.batch(".reveal-item", {
        start: "top 86%",
        once: true,
        onEnter: (batch) => {
          gsap.from(batch, {
            y: 22,
            autoAlpha: 0,
            duration: 0.65,
            ease: "power3.out",
            stagger: 0.08,
            clearProps: "transform"
          });
        }
      });
    }
  }

  // Deterministic ?t=N Seek Harness
  const tParam = new URLSearchParams(window.location.search).get("t");
  if (tParam !== null) {
    tl.pause();
    tl.seek(parseFloat(tParam));
  }

  window.__ready = true;
});
