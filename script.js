const themeBtn = document.getElementById("theme-toggle");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  themeBtn.textContent = isLight ? "Dark Mode" : "Light Mode";
});

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  formStatus.textContent = "Sending...";

  const formData = new FormData(contactForm);

  try {
    const response = await fetch("https://formsubmit.co/ajax/mrshadik2004@gmail.com", {
      method: "POST",
      body: formData,
      headers: {
        "Accept": "application/json"
      }
    });

    if (response.ok) {
      formStatus.textContent = "Message sent! I will get back to you soon.";
      contactForm.reset();
    } else {
      formStatus.textContent = "Something went wrong. Please try again.";
    }
  } catch (error) {
    formStatus.textContent = "Network error. Please try again later.";
  }
});
