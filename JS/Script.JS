
 // Feature 1: Mobile navigation

const toggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

toggle.addEventListener("click", function () {
    const isOpen = navigation.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
});

// Feature 2: Menu filtering

const filterButtons = document.querySelectorAll("[data-filter]");
const cards = document.querySelectorAll("[data-category]");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const filter = button.dataset.filter;

        cards.forEach(function (card) {
            card.hidden =
                filter !== "all" &&
                card.dataset.category !== filter;
        });
    });
});

