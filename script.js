document.addEventListener("DOMContentLoaded", () => {
  // 1. Coca-Cola Style Category Filter for Brands
  const filterBtns = document.querySelectorAll(".filter-btn");
  const brandCards = document.querySelectorAll(".brand-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      brandCards.forEach(card => {
        const category = card.getAttribute("data-category");
        if (filterValue === "all" || category === filterValue) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // 2. Smooth Floating / Tilt Effect for Hero Bottle
  const heroBottle = document.getElementById("cokeHeroImg");
  if (heroBottle) {
    window.addEventListener("scroll", () => {
      const scrollY = window.scrollY;
      if (scrollY < 600) {
        heroBottle.style.transform = `translateY(${scrollY * 0.1}px) rotate(${scrollY * 0.02}deg)`;
      }
    });
  }
});