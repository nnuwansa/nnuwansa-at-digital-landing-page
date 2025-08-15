/* Mobile menu toggle functionality*/
const mobileMenu = document.getElementById("mobileMenu");
const navLinks = document.getElementById("navLinks");
const mobileOverlay = document.getElementById("mobileOverlay");

/*  Function to toggle mobile menu*/
function toggleMobileMenu() {
  navLinks.classList.toggle("active");
  mobileOverlay.classList.toggle("active");
  document.body.style.overflow = navLinks.classList.contains("active")
    ? "hidden"
    : "";
}

/* Function to close mobile menu*/
function closeMobileMenu() {
  navLinks.classList.remove("active");
  mobileOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

mobileMenu.addEventListener("click", toggleMobileMenu);
mobileOverlay.addEventListener("click", closeMobileMenu);

navLinks.addEventListener("click", (e) => {
  const rect = navLinks.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  if (x > rect.width - 65 && y < 65) {
    closeMobileMenu();
  }
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

/* FAQ toggle functionality*/
document.querySelectorAll(".faq-question").forEach((question) => {
  question.addEventListener("click", () => {
    const answer = question.nextElementSibling;
    const isActive = question.classList.contains("active");

    // Close all other FAQ items
    document.querySelectorAll(".faq-question").forEach((q) => {
      q.classList.remove("active");
      q.nextElementSibling.classList.remove("active");
    });

    // Toggle current FAQ item
    if (!isActive) {
      question.classList.add("active");
      answer.classList.add("active");
    }
  });
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");
  if (window.scrollY > 100) {
    header.style.background = "rgba(108, 92, 231, 0.95)";
    header.style.backdropFilter = "blur(10px)";
  } else {
    header.style.background = "var(--primary-color)";
    header.style.backdropFilter = "none";
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    closeMobileMenu();
  }
});

document.addEventListener(
  "touchmove",
  (e) => {
    if (navLinks.classList.contains("active")) {
      e.preventDefault();
    }
  },
  { passive: false }
);
