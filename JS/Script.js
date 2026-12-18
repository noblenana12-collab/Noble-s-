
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

// Feature 3: Form validation and local saving

const form = document.getElementById("messageForm");

if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const message = document.getElementById("message").value.trim();
        const status = document.getElementById("status");

        if (!name || !message) {
            status.textContent = "Please fill in both fields.";
            return;
        }

        try {
            localStorage.setItem(
                "cafeMessage",
                JSON.stringify({ name, message })
            );

            status.textContent = "Message saved successfully.";
            form.reset();
        } catch (error) {
            status.textContent = "Unable to save the message.";
        }
    });
}
