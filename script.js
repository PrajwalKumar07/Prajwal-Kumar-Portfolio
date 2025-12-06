// Initialize EmailJS with your PUBLIC KEY
emailjs.init("pFSmJRVBYb9adP3Kt");

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

// Contact form submit handler
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const message = document.getElementById("message").value;
      const statusEl = document.getElementById("status");
      const submitBtn = form.querySelector('button[type="submit"]');

      // Disable submit button and show loading
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
      statusEl.textContent = "Sending your message...";
      statusEl.style.color = "#0066cc";

      // Send email via EmailJS
      emailjs
        .send("service_mt4fzxs", "template_kr4hcxf", {
          name: name,
          email: email,
          message: message,
          time: new Date().toLocaleString(),
        })
        .then(
          function (response) {
            console.log("SUCCESS!", response.status, response.text);
            statusEl.textContent =
              "✓ Message sent successfully! I'll get back to you soon.";
            statusEl.style.color = "#00aa00";
            form.reset();

            // Re-enable button after 3 seconds
            setTimeout(() => {
              submitBtn.disabled = false;
              submitBtn.textContent = "Send Message";
              statusEl.textContent = "";
            }, 3000);
          },
          function (error) {
            console.error("FAILED...", error);
            statusEl.textContent =
              "✗ Failed to send message. Please try again or email me directly.";
            statusEl.style.color = "#cc0000";

            // Re-enable button
            submitBtn.disabled = false;
            submitBtn.textContent = "Send Message";
          }
        );
    });
  }
});

// Spread cards when section appears
const showcase = document.getElementById("premiumShowcase");

function revealCards() {
  const position = showcase.getBoundingClientRect().top;
  const screenHeight = window.innerHeight;

  if (position < screenHeight - 100) {
    showcase.classList.add("active");
  }
}

window.addEventListener("scroll", revealCards);
revealCards();

// Hover tilt
const cards = document.querySelectorAll(".premium-card");

cards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    card.style.transform += ` rotateY(${x * 0.03}deg) rotateX(${-y * 0.03}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = card.style.transform.split("rotate")[0];
  });
});
