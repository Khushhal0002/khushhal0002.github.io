const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

// Playful cursor-dodge effect. On touch devices and reduced-motion settings,
// the chips remain still so the content stays easy to use.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduceMotion) {
  document.querySelectorAll("[data-dodge], .skill-chip.dodge").forEach(chip => {
    let moved = false;
    chip.addEventListener("mouseenter", () => {
      const parent = chip.parentElement;
      const parentRect = parent.getBoundingClientRect();
      const chipRect = chip.getBoundingClientRect();
      const maxX = Math.max(0, parentRect.width - chipRect.width);
      const maxY = Math.max(0, parentRect.height - chipRect.height);
      const x = Math.random() * maxX;
      const y = Math.random() * maxY;
      if (chip.classList.contains("float-chip")) {
        chip.style.left = `${Math.min(85, Math.max(0, x / parentRect.width * 100))}%`;
        chip.style.top = `${Math.min(85, Math.max(0, y / parentRect.height * 100))}%`;
        chip.style.right = "auto";
        chip.style.bottom = "auto";
      } else {
        chip.style.transform = `translate(${(Math.random() - .5) * 90}px, ${(Math.random() - .5) * 55}px)`;
      }
      moved = true;
    });
    chip.addEventListener("mouseleave", () => {
      if (!moved) return;
      if (!chip.classList.contains("float-chip")) chip.style.transform = "";
      moved = false;
    });
  });
}

// Reveal sections gently as they enter the viewport.
if ("IntersectionObserver" in window && !reduceMotion) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll(".content-section, .contact-section").forEach(el => observer.observe(el));
}
