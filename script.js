// Simple form submission handler (Contact page)
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if(contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = "Please fill all fields.";
      formStatus.style.color = 'red';
      return;
    }

    // Here you would normally send the data to your backend
    // For now, just simulate success
    formStatus.style.color = 'green';
    formStatus.textContent = "Message sent successfully!";

    contactForm.reset();
  });
}
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('section').forEach((sec) => {
    sec.style.opacity = 1;
    sec.style.transform = 'translateY(0)';
  });
});
