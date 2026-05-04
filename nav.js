const menuButtons = document.querySelectorAll(".menu-toggle");

menuButtons.forEach((button) => {
    const navContainer = button.parentElement;
    const nav = navContainer.querySelector(".nav-list");
    const closeButton = navContainer.querySelector(".nav-close");

    if (!nav) {
        return;
    }

    const setMenuState = (isOpen) => {
        button.setAttribute("aria-expanded", String(isOpen));
        nav.classList.toggle("is-open", isOpen);
        navContainer.classList.toggle("nav-open", isOpen);
    };

    button.addEventListener("click", () => {
        const isOpen = button.getAttribute("aria-expanded") === "true";
        setMenuState(!isOpen);
    });

    if (closeButton) {
        closeButton.addEventListener("click", () => {
            setMenuState(false);
        });
    }

    nav.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => {
            setMenuState(false);
        });
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            setMenuState(false);
        }
    });
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        document.querySelectorAll(".menu-toggle").forEach((button) => {
            button.setAttribute("aria-expanded", "false");
        });

        document.querySelectorAll(".nav-list").forEach((nav) => {
            nav.classList.remove("is-open");
        });

        document.querySelectorAll(".nav").forEach((nav) => {
            nav.classList.remove("nav-open");
        });
    }
});
