const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".navbar ul");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Smooth scroll effect
const links = document.querySelectorAll("a[href^='#']");

links.forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        target.scrollIntoView({
            behavior: "smooth"
        });
    });
});
// Wait until the page loads
document.addEventListener("DOMContentLoaded", function () {

    console.log("Website loaded successfully.");

    // Select logo
    const logo = document.querySelector(".logo");

    // Add click event to logo
    logo.addEventListener("click", function () {
        alert("Welcome to BlueDot Graphic Design!");
    });

});
document.addEventListener("DOMContentLoaded", function () {

    // 1️⃣ Learn More Button
    const button = document.getElementById("learnBtn");

    if (button) {
        button.addEventListener("click", function () {
            alert("Welcome to BlueDot Web Design!");
        });
    }

    // 2️⃣ Fade-in effect for service cards
    const cards = document.querySelectorAll(".card");

    cards.forEach(function(card) {
        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";
        card.style.transition = "all 0.6s ease";

        setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, 300);
    }
