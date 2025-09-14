document.addEventListener("DOMContentLoaded", () => {
  // Contact Now button (in header)
  const contactBtn = document.querySelector(".contact-btn");
  const contactSection = document.getElementById("contact");

  if (contactBtn && contactSection) {
    contactBtn.addEventListener("click", (e) => {
      e.preventDefault(); // stop default jump
      contactSection.scrollIntoView({ behavior: "smooth" });
    });
  }

  // Phone link (inside contact section)
  const phoneLink = document.querySelector(".phone-link");

  if (phoneLink) {
    phoneLink.addEventListener("click", (e) => {
      // detect if not on mobile → show alert instead of opening "tel:"
      if (!/Mobi|Android/i.test(navigator.userAgent)) {
        e.preventDefault();
        alert("📱 Please dial this number on your phone: +91 9007062180");
      }
    });
  }
});


    // Close menu when clicking a link (optional)
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
      });
    });


  // Dynamic footer year
  const yearSpan = document.getElementById("year");
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Contact form handler
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("✅ Thank you! We’ll get back to you soon.");
      contactForm.reset();
    });
  }

  // Booking form handler
  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const checkin = document.getElementById("checkin").value;
      const checkout = document.getElementById("checkout").value;
      const guests = document.getElementById("guests").value;
      alert(`📅 Booking Request:\nCheck-in: ${checkin}\nCheck-out: ${checkout}\nGuests: ${guests}`);
      bookingForm.reset();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    // Find the nav "Contact" link
    const contactLink = document.querySelector('nav ul li a[href="#contact"]');
    
    if (contactLink) {
      // Update the href to be a phone link
      contactLink.setAttribute("href", "tel:+919007062180");
      contactLink.textContent = "Contact Us: +91 9007062180"; // Optional: update text
    }
  });




