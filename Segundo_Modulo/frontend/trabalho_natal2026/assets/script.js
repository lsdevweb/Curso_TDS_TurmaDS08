const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
const whatsappLink = document.querySelector("#whatsapp-link");
const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
}

if (menuToggle && mainNav) {
    const closeMenu = () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");
        mainNav.classList.remove("is-open");
    };

    menuToggle.addEventListener("click", () => {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isExpanded));
        menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menu" : "Fechar menu");
        mainNav.classList.toggle("is-open", !isExpanded);
    });

    mainNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });
}

if (whatsappLink) {
    document.querySelectorAll("[data-interest]").forEach((card) => {
        card.addEventListener("click", () => {
            const interest = card.getAttribute("data-interest");
            if (!interest) return;

            const message = `Ol%C3%A1%2C%20CaMendes!%20Tenho%20interesse%20em%20${encodeURIComponent(interest)}.%20Pode%20me%20contar%20mais%3F`;
            whatsappLink.href = `https://wa.me/?text=${message}`;
        });
    });
}