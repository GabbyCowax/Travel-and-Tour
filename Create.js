// Toggle Mobile Menu
let hamburger = document.getElementById('hamburger');
let navLinks = document.getElementById('nav_links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Form Validation
let contactForm = document.getElementById("contactForm");
let formMsg = document.getElementById("formMsg");

contactForm.addEventListener("submit", function(e) {
  e.preventDefault(); // Prevent actual form submission

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  // Basic validation
  if (name === "" || email === "" || message === "") {
    formMsg.textContent = "⚠️ All fields are required.";
    formMsg.className = "form-message error";
    return;
  }

  // Email format validation
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    formMsg.textContent = "⚠️ Please enter a valid email address.";
    formMsg.className = "form-message error";
    return;
  }

  // If everything is valid
  formMsg.textContent = "✅ Your message has been sent successfully!";
  formMsg.className = "form-message success";

  // Reset form
  contactForm.reset();
});
