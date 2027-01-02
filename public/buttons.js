const entranceButtons = document.querySelectorAll(".actions .action-menu, .actions .action-events");
if (entranceButtons.length) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    entranceButtons.forEach((button) => button.classList.add("entrance-entered"));
  } else {
    entranceButtons.forEach((button) => button.classList.add("entrance-pending", "entrance-target"));
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("entrance-entered");
          entry.target.classList.remove("entrance-pending");
          observer.unobserve(entry.target);
        }
      }, { threshold: 0.2 });
      entranceButtons.forEach((button) => observer.observe(button));
    } else {
      entranceButtons.forEach((button) => { button.classList.add("entrance-entered"); button.classList.remove("entrance-pending"); });
    }
  }
}
