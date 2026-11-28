const themeBtn = document.getElementById("theme-toggle");

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");
  themeBtn.textContent = "Dark Mode";
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const isLight = document.body.classList.contains("light-mode");
  themeBtn.textContent = isLight ? "Dark Mode" : "Light Mode";
  localStorage.setItem("theme", isLight ? "light" : "dark");
});

const contactForm = document.getElementById("contact-form");
const submitBtn = document.getElementById("submit-btn");
const formStatus = document.getElementById("form-status");
const accessKeyInput = document.getElementById("access-key");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (accessKeyInput.value === "PASTE_YOUR_WEB3FORMS_KEY_HERE") {
    formStatus.className = "form-status error";
    formStatus.textContent = "Please add your Web3Forms Access Key in index.html first.";
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";
  formStatus.className = "form-status";
  formStatus.textContent = "";

  const formData = new FormData(contactForm);

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      formStatus.className = "form-status success";
      formStatus.textContent = "Message sent successfully! I will reply soon.";
      contactForm.reset();
    } else {
      formStatus.className = "form-status error";
      formStatus.textContent = "Could not send message. Please try again.";
    }
  } catch (error) {
    formStatus.className = "form-status error";
    formStatus.textContent = "Network error. Please check your internet connection.";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Send Message";
  }
});
