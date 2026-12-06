const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");

let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

window.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  // Dot moves instantly, exactly at cursor point
  gsap.set(dot, { x: mouseX, y: mouseY });
});

// Ring follows with smooth delay (lerp loop)
gsap.ticker.add(() => {
  ringX += (mouseX - ringX) * 0.15;
  ringY += (mouseY - ringY) * 0.15;
  gsap.set(ring, { x: ringX, y: ringY });
});

// Ring grows on hover over links/buttons
const hoverTargets = document.querySelectorAll("a, button");
hoverTargets.forEach((el) => {
  el.addEventListener("mouseenter", () => {
    gsap.to(ring, { scale: 1.8, duration: 0.3 });
  });
  el.addEventListener("mouseleave", () => {
    gsap.to(ring, { scale: 1, duration: 0.3 });
  });
});