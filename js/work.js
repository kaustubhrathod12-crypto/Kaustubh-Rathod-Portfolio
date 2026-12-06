// Filter tabs
const filterBtns = document.querySelectorAll(".filter-btn");
const gridCards = document.querySelectorAll(".project-card");
const listRows = document.querySelectorAll(".list-row");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;

    gridCards.forEach((card) => {
      card.style.display =
        filter === "all" || card.dataset.category === filter ? "block" : "none";
    });

    listRows.forEach((row) => {
      row.style.display =
        filter === "all" || row.dataset.category === filter ? "grid" : "none";
    });
  });
});

// View toggle (grid / list)
const gridBtn = document.getElementById("grid-view-btn");
const listBtn = document.getElementById("list-view-btn");
const workGrid = document.getElementById("work-grid");
const workList = document.getElementById("work-list");

gridBtn.addEventListener("click", () => {
  gridBtn.classList.add("active");
  listBtn.classList.remove("active");
  workGrid.classList.remove("hidden");
  workList.classList.remove("active");
});

listBtn.addEventListener("click", () => {
  listBtn.classList.add("active");
  gridBtn.classList.remove("active");
  workGrid.classList.add("hidden");
  workList.classList.add("active");
});

// List view hover preview (follows cursor)
const hoverPreview = document.getElementById("hover-preview");
const hoverPreviewImg = document.getElementById("hover-preview-img");

listRows.forEach((row) => {
  row.addEventListener("mouseenter", () => {
    hoverPreviewImg.src = row.dataset.img;
    gsap.to(hoverPreview, { opacity: 1, duration: 0.3 });
  });

  row.addEventListener("mousemove", (e) => {
    gsap.to(hoverPreview, {
      x: e.clientX + 30,
      y: e.clientY - 95,
      duration: 0.4,
      ease: "power2.out",
    });
  });

  row.addEventListener("mouseleave", () => {
    gsap.to(hoverPreview, { opacity: 0, duration: 0.3 });
  });
});