const themeBtn = document.getElementById("theme-toggle");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  themeBtn.textContent = isLight ? "Dark Mode" : "Light Mode";
});

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const message = document.getElementById("message").value.trim();

  const text = `Hi Shadik, I'm ${name}. ${message}`;
  const whatsappUrl = `https://wa.me/8801719262793?text=${encodeURIComponent(text)}`;

  window.open(whatsappUrl, "_blank");
  contactForm.reset();
});
