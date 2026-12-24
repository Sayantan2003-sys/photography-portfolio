const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute(
    "class",
    isOpen ? "ri-close-line" : "ri-menu-3-line"
  );
});

navLinks.addEventListener("click", (e) => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-3-line");
});

const scrollRevealOption = {
  distance: "30px",
  origin: "bottom",
  duration: 700,
  reset: false,
};

// Header Section
ScrollReveal().reveal(".header__image img", {
  ...scrollRevealOption,
  origin: "right",
});

ScrollReveal().reveal(".header__content h1", {
  ...scrollRevealOption,
  delay: 100,
});

ScrollReveal().reveal(".header__content h2", {
  ...scrollRevealOption,
  delay: 200,
});

ScrollReveal().reveal(".header__btn", {
  ...scrollRevealOption,
  delay: 300,
});

// About Section
ScrollReveal().reveal(".about__image img", {
  ...scrollRevealOption,
  origin: "left",
});

ScrollReveal().reveal(".about__content .section__header", {
  ...scrollRevealOption,
  delay: 100,
});

ScrollReveal().reveal(".about__content p", {
  ...scrollRevealOption,
  delay: 200,
  interval: 100,
});

ScrollReveal().reveal(".about__btn", {
  ...scrollRevealOption,
  delay: 300,
});

// Blog Section
ScrollReveal().reveal(".blog__card", {
  duration: 700,
  interval: 150,
  reset: false,
});

ScrollReveal().reveal(".blog__btn", {
  ...scrollRevealOption,
  delay: 200,
});

// Contact Section
ScrollReveal().reveal(".contact__image img", {
  ...scrollRevealOption,
});

// ===================================
// CONTACT FORM
// ===================================

const contactForm = document.querySelector("#contactForm");

if (contactForm) {

  contactForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    // Get form values
    const name = document.querySelector("#name").value.trim();

    const email = document.querySelector("#email").value.trim();

    const phone = document.querySelector("#phone").value.trim();

    const message = document.querySelector("#message").value.trim();

    const submitBtn = document.querySelector("#submitBtn");


    // 1. Empty field validation
    if (!name || !email || !phone || !message) {

      alert("Please fill in all the fields!");

      return;
    }


    // 2. Name validation
    if (name.length < 2 || name.length > 100) {

      alert("Please enter a valid name.");

      return;
    }


    // 3. Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

      alert("Please enter a valid email address.");

      return;
    }


    // 4. Phone validation
    const phonePattern = /^[6-9]\d{9}$/;

    if (!phonePattern.test(phone)) {

      alert("Please enter a valid 10-digit Indian phone number.");

      return;
    }


    // 5. Message validation
    if (message.length < 10 || message.length > 3000) {

      alert("Message must contain 10 to 3000 characters.");

      return;
    }


    // Disable button
    submitBtn.disabled = true;

    submitBtn.textContent = "SENDING...";


    try {

      // Send data to Vercel API
      const response = await fetch("/api/contact", {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({

          name,
          email,
          phone,
          message

        })

      });


      const data = await response.json();


      if (!response.ok) {

        throw new Error(
          data.message || "Something went wrong!"
        );

      }


      // Success alert
      alert(data.message);

      // Reset form
      contactForm.reset();


    } catch (error) {

      console.error("Contact form error:", error);

      alert(
        error.message ||
        "Unable to send your message. Please try again."
      );


    } finally {

      // Enable button again
      submitBtn.disabled = false;

      submitBtn.textContent = "SEND IT";

    }

  });

}
