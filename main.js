// A tiny bit of JavaScript for the mobile menu and demo contact form.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const menuIsOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", menuIsOpen);
    menuButton.textContent = menuIsOpen ? "×" : "☰";
  });
}

// Keep the copyright year up to date without editing every page.
document.querySelectorAll(".year").forEach((yearElement) => {
  yearElement.textContent = new Date().getFullYear();
});

// This is a front-end demo only. A real form needs a server or form service.
const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.textContent = "Thanks! This demo form is working on the page, but it does not send messages yet.";
    contactForm.reset();
  });
}
