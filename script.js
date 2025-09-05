// Bootstrap Navigation with custom mobile menu handling
document.addEventListener("DOMContentLoaded", () => {
  const navbarToggler = document.querySelector(".navbar-toggler");
  const navbarNav = document.querySelector(".navbar-nav");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

  // Toggle mobile menu
  if (navbarToggler) {
    navbarToggler.addEventListener("click", () => {
      navbarNav.classList.toggle("active");
    });
  }

  // Close mobile menu when clicking on a link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navbarNav.classList.remove("active");
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!navbarToggler.contains(e.target) && !navbarNav.contains(e.target)) {
      navbarNav.classList.remove("active");
    }
  });
});

// Smooth scrolling for navigation links and hero buttons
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

// Ensure hero buttons are clickable
document.addEventListener("DOMContentLoaded", () => {
  const heroButtons = document.querySelectorAll(".hero-buttons a");
  heroButtons.forEach((button) => {
    button.style.pointerEvents = "auto";
    button.style.cursor = "pointer";
    button.style.zIndex = "10";
    button.style.position = "relative";
  });
});

// Navbar background change on scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 100) {
    navbar.style.background = "rgba(234, 239, 239, 0.98)";
    navbar.style.boxShadow = "0 2px 20px rgba(51, 52, 70, 0.1)";
  } else {
    navbar.style.background = "rgba(234, 239, 239, 0.95)";
    navbar.style.boxShadow = "none";
  }
});

// Add CSS animation for new projects
const style = document.createElement("style");
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Main initialization when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  // Projects Load More functionality
  const projectsGrid = document.querySelector("#projectsGrid");
  const projectContainers = document.querySelectorAll(
    "#projectsGrid .col-lg-4"
  );

  if (projectsGrid && projectContainers.length > 0) {
    // Hide all projects except the first 3 (first row)
    projectContainers.forEach((container, index) => {
      if (index >= 3) {
        container.classList.add("hidden");
      }
    });

    // Create or update load more button
    let loadMoreBtn = document.getElementById("loadMoreBtn");
    if (!loadMoreBtn) {
      loadMoreBtn = document.createElement("button");
      loadMoreBtn.id = "loadMoreBtn";
      loadMoreBtn.className = "btn btn-primary";
      loadMoreBtn.innerHTML = '<i class="fas fa-plus"></i> Show More Projects';
      loadMoreBtn.style.cssText = `
                margin-top: 2rem;
                padding: 12px 30px;
                font-size: 1rem;
                font-weight: 600;
                border-radius: 50px;
                transition: all 0.3s ease;
                display: inline-flex;
                align-items: center;
                gap: 0.5rem;
            `;

      // Remove focus outline and effects
      loadMoreBtn.addEventListener("focus", function (e) {
        e.target.style.outline = "none";
        e.target.style.boxShadow = "none";
      });

      loadMoreBtn.addEventListener("focusout", function (e) {
        e.target.style.outline = "none";
        e.target.style.boxShadow = "none";
      });

      // Insert button after projects grid
      const projectsSection = projectsGrid.closest(".projects");
      const buttonContainer = document.createElement("div");
      buttonContainer.className = "text-center";
      buttonContainer.appendChild(loadMoreBtn);
      projectsSection.appendChild(buttonContainer);
    }

    let currentVisible = 3;
    const totalProjects = projectContainers.length;

    loadMoreBtn.addEventListener("click", () => {
      // Check if we're currently showing all projects (Show Less mode)
      if (loadMoreBtn.innerHTML.includes("Show Less")) {
        // Hide all projects except first 3
        projectContainers.forEach((container, index) => {
          if (index >= 3) {
            container.classList.add("hidden");
            container.style.animation = "none";
          }
        });

        currentVisible = 3;
        loadMoreBtn.innerHTML =
          '<i class="fas fa-plus"></i> Show More Projects';
        loadMoreBtn.disabled = false;
        loadMoreBtn.style.opacity = "1";
        loadMoreBtn.style.cursor = "pointer";
        return;
      }

      const hiddenContainers = document.querySelectorAll(
        "#projectsGrid .col-lg-4.hidden"
      );
      const containersToShow = Array.from(hiddenContainers).slice(0, 3); // Show next 3 projects

      containersToShow.forEach((container, index) => {
        setTimeout(() => {
          container.classList.remove("hidden");
          container.style.animation = "fadeInUp 0.6s ease forwards";
        }, index * 200); // Stagger animation
      });

      currentVisible += 3;

      // Update button text or switch to Show Less
      if (currentVisible >= totalProjects) {
        loadMoreBtn.innerHTML = '<i class="fas fa-minus"></i> Show Less';
        loadMoreBtn.disabled = false;
        loadMoreBtn.style.opacity = "1";
        loadMoreBtn.style.cursor = "pointer";
      } else {
        loadMoreBtn.innerHTML = `<i class="fas fa-plus"></i> Show More (${
          totalProjects - currentVisible
        } left)`;
      }
    });

    // Hide button if there are 3 or fewer projects
    if (totalProjects <= 3) {
      loadMoreBtn.style.display = "none";
    }
  }

  // Initialize typing animation for hero title
  const heroTitle = document.querySelector(".name-highlight");
  if (heroTitle) {
    const originalText = heroTitle.innerHTML;
    typeWriter(heroTitle, originalText, 150);
  }

  // Add click effect to buttons
  const buttons = document.querySelectorAll(".btn");
  buttons.forEach((button) => {
    button.addEventListener("click", function (e) {
      const ripple = document.createElement("span");
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;

      this.style.position = "relative";
      this.style.overflow = "hidden";
      this.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);
    });
  });
});

// Contact form handling
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(this);
    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    // Simple validation
    if (!name || !email || !subject || !message) {
      showNotification("Please fill in all fields", "error");
      return;
    }

    if (!isValidEmail(email)) {
      showNotification("Please enter a valid email address", "error");
      return;
    }

    // Simulate form submission
    showNotification(
      "Message sent successfully! I'll get back to you soon.",
      "success"
    );
    this.reset();
  });
}

// Email validation function
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = "info") {
  // Remove existing notifications
  const existingNotification = document.querySelector(".notification");
  if (existingNotification) {
    existingNotification.remove();
  }

  // Create notification element
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

  // Add styles
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${
          type === "success"
            ? "#4CAF50"
            : type === "error"
            ? "#f44336"
            : "#2196F3"
        };
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;

  // Add to page
  document.body.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 100);

  // Close button functionality
  const closeBtn = notification.querySelector(".notification-close");
  closeBtn.addEventListener("click", () => {
    notification.style.transform = "translateX(100%)";
    setTimeout(() => notification.remove(), 300);
  });

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.transform = "translateX(100%)";
      setTimeout(() => notification.remove(), 300);
    }
  }, 5000);
}

// Typing animation for hero title
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = "";

  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }

  type();
}

// Skills animation on scroll
const skillItems = document.querySelectorAll(".skill-item");
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateX(0)";
          // Animate skill bar if present
          const bar = entry.target.querySelector(".skill-bar");
          if (bar) {
            const percent = bar.getAttribute("data-skill");
            bar.style.width = percent + "%";
          }
        }, index * 100);
      }
    });
  },
  { threshold: 0.5 }
);

skillItems.forEach((item) => {
  item.style.opacity = "0";
  item.style.transform = "translateX(-20px)";
  item.style.transition = "all 0.5s ease";
  skillObserver.observe(item);
  // Reset bar width for repeated scrolls
  const bar = item.querySelector(".skill-bar");
  if (bar) bar.style.width = "0";
});

// Project cards hover effect
const projectCards = document.querySelectorAll(".project-card");
projectCards.forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-10px) scale(1.02)";
  });

  card.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0) scale(1)";
  });
});

// Social links hover effect
const socialLinks = document.querySelectorAll(".social-link");
socialLinks.forEach((link) => {
  link.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-3px) scale(1.1)";
  });

  link.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0) scale(1)";
  });
});

// Loading animation
window.addEventListener("load", () => {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.5s ease";

  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);
});
