const page = document.body.getAttribute("data-page");
const preloaderText = document.getElementById("preloader-text");
const preloader = document.getElementById("preloader");

let tl = gsap.timeline();

if (page === "home") {
  // Sirf Home page pe language cycle chalega
  const greetings = ["Hello", "Bonjour", "Hola", "こんにちは", "Ciao","नमस्ते","నమస్కారం","खम्मा घणी"];
  greetings.forEach((word) => {
    tl.call(() => (preloaderText.textContent = word))
      .to(preloaderText, { opacity: 1, duration: 0.2 })
      .to(preloaderText, { opacity: 0, duration: 0.2, delay: 0.15 });
  });
} else {
  // Baaki pages pe sirf unka naam dikhega ek baar
  tl.call(() => (preloaderText.textContent = page.toUpperCase()))
    .to(preloaderText, { opacity: 1, duration: 0.3 })
    .to(preloaderText, { opacity: 1, duration: 0.5 }) // thoda ruko
    .to(preloaderText, { opacity: 0, duration: 0.3 });
}

tl.to(preloader, {
  yPercent: -100,
  duration: 1,
  ease: "power4.inOut",
  onComplete: () => {
    preloader.style.display = "none";
  },
});