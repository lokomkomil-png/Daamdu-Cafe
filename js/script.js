document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".nav-link").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = document.getElementById("formMessage");
      message.textContent = "Рахмат! Билдирүүңүз демо режимде кабыл алынды.";
      message.className = "mt-3 mb-0 text-success";
      contactForm.reset();
    });
  }
});

