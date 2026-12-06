const navbar = document.getElementById("navbar");
const menuButton = document.getElementById("menu-button");
const menuPanel = document.getElementById("menu-panel");
const menuOverlay = document.getElementById("menu-overlay");


/* =========================================
   SCROLL
========================================= */

window.addEventListener("scroll", () => {

    const currentScroll = window.scrollY;


    /* BACK TO VERY TOP */

    if (currentScroll <= 20) {

        navbar.classList.remove("hide");

        menuButton.classList.remove("show");

        // Also close menu if returning to top
        menuButton.classList.remove("active");
        menuPanel.classList.remove("active");
        menuOverlay.classList.remove("active");

        return;
    }


    /* AFTER SCROLLING DOWN */

    if (currentScroll > 80) {

        navbar.classList.add("hide");

        menuButton.classList.add("show");

    }

});


/* =========================================
   OPEN / CLOSE MENU
========================================= */

menuButton.addEventListener("click", () => {

    const isOpen =
        menuButton.classList.contains("active");


    if (isOpen) {

        // CLOSE

        menuButton.classList.remove("active");

        menuPanel.classList.remove("active");

        menuOverlay.classList.remove("active");

    } else {

        // OPEN

        menuButton.classList.add("active");

        menuPanel.classList.add("active");

        menuOverlay.classList.add("active");

    }

});


/* =========================================
   CLICK LEFT DARK AREA
========================================= */

menuOverlay.addEventListener("click", () => {

    menuButton.classList.remove("active");

    menuPanel.classList.remove("active");

    menuOverlay.classList.remove("active");

});


/* =========================================
   ESC KEY
========================================= */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        menuButton.classList.remove("active");

        menuPanel.classList.remove("active");

        menuOverlay.classList.remove("active");

    }

});


/* =========================================
   MENU LINKS
========================================= */

document.querySelectorAll(".menu-links a").forEach(link => {

    link.addEventListener("click", () => {

        menuButton.classList.remove("active");

        menuPanel.classList.remove("active");

        menuOverlay.classList.remove("active");

    });

});