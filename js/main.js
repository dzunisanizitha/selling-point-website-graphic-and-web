
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // MOBILE NAVIGATION
  // =====================================

  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  const closeMenu = document.getElementById("closeMenu");

  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      mobileMenu.classList.toggle("active");
    });
  }

  if (closeMenu && mobileMenu) {
    closeMenu.addEventListener("click", () => {
      mobileMenu.classList.remove("active");
    });
  }

  if (mobileMenu) {
    mobileMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
      });
    });
  }

  // =====================================
  // SCROLL REVEAL ANIMATIONS
  // =====================================

  const elements = document.querySelectorAll(
    "section h1, section h2, section h3, section p, section a, section span"
  );

  elements.forEach(element => {
    element.classList.add("pop-up");
  });

  function revealElements() {
    elements.forEach(element => {
      if (
        element.getBoundingClientRect().top <
        window.innerHeight - 50
      ) {
        element.classList.add("revealed");
      }
    });
  }

  if (elements.length > 0) {
    window.addEventListener("scroll", revealElements, {
      passive: true
    });

    revealElements();
  }

 

});
