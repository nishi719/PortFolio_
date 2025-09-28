// ======================
// Theme Switcher
// ======================
const toggleBtn = document.querySelector(".theme-toggle");
let isDark = true;

toggleBtn.addEventListener("click", () => {
  if (isDark) {
    document.documentElement.style.setProperty("--bg-color", "#f4f4f4");
    document.documentElement.style.setProperty("--text-color", "#222");
    document.documentElement.style.setProperty("--container-bg", "#e0e0e0");
    toggleBtn.textContent = "🌙";
  } else {
    document.documentElement.style.setProperty("--bg-color", "#0f0f17");
    document.documentElement.style.setProperty("--text-color", "#ffffff");
    document.documentElement.style.setProperty("--container-bg", "#1a1a24");
    toggleBtn.textContent = "☀️";
  }
  isDark = !isDark;
});

// ======================
// Section Transitions
// ======================
const navLinks = document.querySelectorAll(".sidebar ul li a");
const sections = document.querySelectorAll("section");

window.addEventListener("load", () => {
  if (sections[0]) {
    sections[0].classList.add("active", "load-animate");
    setTimeout(() => {
      sections[0].classList.remove("load-animate");
    }, 1000);
  }
});

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);

    if (!targetSection) return;

    sections.forEach((section) => section.classList.remove("active"));
    targetSection.classList.add("active", "load-animate");
    setTimeout(() => {
      targetSection.classList.remove("load-animate");
    }, 1000);

    targetSection.scrollIntoView({ behavior: "smooth" });
  });
});

// ======================
// Hero Buttons
// ======================
const hireBtn = document.querySelector(".btn[href='#contact']");
const aboutBtn = document.querySelector(".btn[href='#about']");

const navigateToSection = (btn, sectionId) => {
  if (btn) {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const section = document.getElementById(sectionId);
      if (!section) return;
      sections.forEach((s) => s.classList.remove("active"));
      section.classList.add("active", "load-animate");
      setTimeout(() => {
        section.classList.remove("load-animate");
      }, 1000);
      section.scrollIntoView({ behavior: "smooth" });
    });
  }
};

navigateToSection(hireBtn, "contact");
navigateToSection(aboutBtn, "about");

// ======================
// Typing Effect for Hero Text
// ======================
const textArray = [
  "I'm Nishi"
];
let textIndex = 0;
let charIndex = 0;
const animatedText = document.querySelector(".animated-text");

function typeEffect() {
  if (charIndex < textArray[textIndex].length) {
    animatedText.textContent += textArray[textIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 200);
  }
}

window.addEventListener("load", () => {
  typeEffect();
});


// ======================
// Auto Scroll Reveal
// ======================
const addRevealClasses = () => {
  document
    .querySelectorAll(
      "h2, .skill, .project, form input, form textarea, form button"
    )
    .forEach((el) => {
      el.classList.add("reveal");
    });
};
window.addEventListener("load", addRevealClasses);

const revealElements = () => {
  const triggerBottom = window.innerHeight * 0.85;
  document.querySelectorAll(".reveal").forEach((el) => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < triggerBottom) {
      el.classList.add("active");
    }
  });
};
window.addEventListener("scroll", revealElements);
window.addEventListener("load", revealElements);

// ======================
// Custom Cursor
// ======================
const cursor = document.createElement("div");
cursor.id = "cursor";
document.body.appendChild(cursor);

const cursorDot = document.createElement("div");
cursorDot.id = "cursor-dot";
document.body.appendChild(cursorDot);

document.addEventListener("mousemove", (e) => {
  cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
  cursorDot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
});

const interactiveLinks = "a, button, .btn, input[type='submit']";
const textFields =
  "p, h1, h2, h3, h4, h5, h6, span, input[type='text'], textarea";
const images = "img, .hero-image img";

document.addEventListener("mouseover", (e) => {
  if (e.target.closest(interactiveLinks)) {
    document.body.classList.add("cursor-link");
    document.body.classList.remove("cursor-text", "cursor-image");
  } else if (e.target.closest(textFields)) {
    document.body.classList.add("cursor-text");
    document.body.classList.remove("cursor-link", "cursor-image");
  } else if (e.target.closest(images)) {
    document.body.classList.add("cursor-image");
    document.body.classList.remove("cursor-link", "cursor-text");
  }
});

document.addEventListener("mouseout", (e) => {
  if (
    e.target.closest(interactiveLinks) ||
    e.target.closest(textFields) ||
    e.target.closest(images)
  ) {
    document.body.classList.remove(
      "cursor-link",
      "cursor-text",
      "cursor-image"
    );
  }
});

// Animate skill bars when visible
document.addEventListener("DOMContentLoaded", () => {
  const skillLevels = document.querySelectorAll(".skill-level");

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const skill = entry.target;
          const percentage = skill.getAttribute("data-skill");
          skill.style.width = percentage + "%";
        }
      });
    },
    { threshold: 0.5 }
  );

  skillLevels.forEach(skill => observer.observe(skill));
});

// Fade-in Achievements
function showAchievements() {
  const achievements = document.querySelectorAll('.achievement-card');
  achievements.forEach(card => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      card.classList.add('show');
    }
  });
}
window.addEventListener('scroll', showAchievements);
window.addEventListener('load', showAchievements);

// ======================
// Hamburger Menu + Overlay
// ======================
const hamburger = document.getElementById("hamburger");
const sidebar = document.querySelector(".sidebar");
const navLinksMobile = document.querySelectorAll(".sidebar ul li a");
const overlay = document.getElementById("overlay");

if (hamburger && sidebar && overlay) {
  hamburger.addEventListener("click", () => {
    sidebar.classList.toggle("active");
    hamburger.classList.toggle("active");
    overlay.classList.toggle("active");
  });

  // Close sidebar when clicking a link (mobile only)
  navLinksMobile.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 900) {
        sidebar.classList.remove("active");
        hamburger.classList.remove("active");
        overlay.classList.remove("active");
      }
    });
  });

  // Close sidebar when clicking overlay
  overlay.addEventListener("click", () => {
    sidebar.classList.remove("active");
    hamburger.classList.remove("active");
    overlay.classList.remove("active");
  });
}

// Contact form submission (demo only)
document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = this.name.value.trim();
  const email = this.email.value.trim();
  const whatsapp = this.whatsapp.value.trim();
  const message = this.message.value.trim();

  if (name && email && whatsapp && message) {
    alert(`Thank you, ${name}! Your message has been sent successfully.`);
    this.reset();
  } else {
    alert("Please fill all fields before submitting.");
  }
});


// Auto-update year in footer
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();

  // Scroll Animation for Footer
  const elements = document.querySelectorAll(".animate-on-scroll");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.2 });

  elements.forEach(el => observer.observe(el));
});

// Back to Top Button
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Scroll animation for About section
const faders = document.querySelectorAll('.fade-in-up');

const appearOptions = {
  threshold: 0.2
};

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("show");
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});


// Modal Popup
const modal = document.getElementById("projectModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalGithub = document.getElementById("modalGithub");
const modalDemo = document.getElementById("modalDemo");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", () => {
    modal.style.display = "flex";
    modalImg.src = card.dataset.img;
    modalTitle.textContent = card.dataset.title;
    modalDesc.textContent = card.dataset.desc;
    modalGithub.href = card.dataset.github;
    modalDemo.href = card.dataset.demo;
  });
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// Lazy Loading with Toggle
const projectCards = document.querySelectorAll(".project-card");
const viewMoreBtn = document.getElementById("viewMoreBtn");
let expanded = false; // default collapsed

function updateProjectVisibility() {
  projectCards.forEach((card, index) => {
    card.style.display = expanded || index < 4 ? "block" : "none";
  });
  viewMoreBtn.textContent = expanded ? "View Less" : "View More";
}

// Initial load
updateProjectVisibility();

viewMoreBtn.addEventListener("click", () => {
  expanded = !expanded; // toggle state
  updateProjectVisibility();
});


