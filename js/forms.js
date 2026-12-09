// Front-end demonstration for contact messages and newsletter sign-ups.
document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contact-form");
    const newsletterForm = document.getElementById("newsletter-form");
    if (contactForm) contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const entry = {
            name: document.getElementById("contact-name").value.trim(),
            email: document.getElementById("contact-email").value.trim(),
            topic: document.getElementById("contact-topic").value,
            message: document.getElementById("contact-message").value.trim(),
            submittedAt: new Date().toISOString()
        };
        const messages = JSON.parse(localStorage.getItem("jailuxeMessages") || "[]");
        messages.push(entry);
        localStorage.setItem("jailuxeMessages", JSON.stringify(messages));
        document.getElementById("contact-message-status").textContent = "Your demo message was saved in this browser. No email was sent.";
        contactForm.reset();
    });
    if (newsletterForm) newsletterForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const email = document.getElementById("newsletter-email").value.trim();
        const subscribers = JSON.parse(localStorage.getItem("jailuxeSubscribers") || "[]");
        if (!subscribers.includes(email)) subscribers.push(email);
        localStorage.setItem("jailuxeSubscribers", JSON.stringify(subscribers));
        document.getElementById("newsletter-message").textContent = "Thank you! Your demo sign-up was saved in this browser.";
        newsletterForm.reset();
    });
});
