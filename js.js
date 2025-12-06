// Grupo Suraqua SMA - Interactive JavaScript
document.addEventListener("DOMContentLoaded", () => {
    const slider = document.getElementById("slider1");
    const slides = slider.querySelector(".slides");
    const prevBtn = slider.querySelector(".prev");
    const nextBtn = slider.querySelector(".next");
    const total = slides.children.length;
    let index = 0;

    function updateSlide() {
        slides.style.transform = `translateX(-${index * 100}%)`;
    }

    prevBtn.addEventListener("click", () => {
        index = (index - 1 + total) % total;
        updateSlide();
    });

    nextBtn.addEventListener("click", () => {
        index = (index + 1) % total;
        updateSlide();
    });
});
const sliderIndex = {};
const sliderIntervals = {};

// Mover slider manual o automático
function moveSlide(sliderId, direction = 1) {
    const slider = document.getElementById(sliderId);
    const slides = slider.querySelector(".slides");
    const images = slides.querySelectorAll("img");

    // Inicializamos índice si no existe
    if (!(sliderId in sliderIndex)) sliderIndex[sliderId] = 0;

    sliderIndex[sliderId] += direction;

    // Control de límites
    if (sliderIndex[sliderId] >= images.length) sliderIndex[sliderId] = 0;
    if (sliderIndex[sliderId] < 0) sliderIndex[sliderId] = images.length - 1;

    // Mover
    slides.style.transform = `translateX(-${sliderIndex[sliderId] * 100}%)`;
}

// Función para iniciar auto-slide
function startAutoSlide(sliderId) {
    // Evitar múltiples intervalos en el mismo slider
    if (sliderIntervals[sliderId]) return;

    sliderIntervals[sliderId] = setInterval(() => {
        moveSlide(sliderId, 1);
    }, 4000); // Cambia cada 4 segundos
}

// Iniciar automáticamente TODOS los sliders al cargar la página
window.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".slider").forEach(slider => {
        startAutoSlide(slider.id);
    });
});
// Navigation functionality
const navbar = document.getElementById("navbar")
const navToggle = document.getElementById("navToggle")
const navMenu = document.getElementById("navMenu")
const navLinks = document.querySelectorAll(".nav-link")

// Mobile menu toggle
if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("active")
    navMenu.classList.toggle("active")
    document.body.style.overflow = navMenu.classList.contains("active") ? "hidden" : ""
  })

  // Close menu when clicking nav links
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.classList.remove("active")
      navMenu.classList.remove("active")
      document.body.style.overflow = ""
    })
  })
}

// Navbar scroll effect
let lastScroll = 0
window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset

  if (currentScroll > 50) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }

  lastScroll = currentScroll
})

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href")

    // Skip if it's just "#" or external link
    if (href === "#" || href.startsWith("http")) return

    e.preventDefault()
    const target = document.querySelector(href)

    if (target) {
      const headerOffset = 80
      const elementPosition = target.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
  })
})

// Animated counter for stats
function animateCounter(element, target, duration = 2000) {
  let start = 0
  const increment = target / (duration / 16)
  const isInteger = Number.isInteger(target)

  const updateCounter = () => {
    start += increment

    if (start < target) {
      element.textContent = isInteger ? Math.floor(start) : Math.floor(start)
      requestAnimationFrame(updateCounter)
    } else {
      element.textContent = target + (target === 100 ? "%" : "+")
    }
  }

  updateCounter()
}

// Intersection Observer for stats animation
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const statNumber = entry.target.querySelector(".stat-number")
        const targetValue = Number.parseInt(statNumber.getAttribute("data-count"))

        entry.target.classList.add("animate")

        setTimeout(() => {
          animateCounter(statNumber, targetValue)
        }, 200)

        statsObserver.unobserve(entry.target)
      }
    })
  },
  {
    threshold: 0.5,
  },
)

// Observe stat items
document.querySelectorAll(".stat-item[data-animate]").forEach((stat) => {
  statsObserver.observe(stat)
})

// Intersection Observer for fade-in animations
const fadeInObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  },
  {
    threshold: 0.1,
    rootMargin: "0px 0px -80px 0px",
  },
)

// Apply fade-in animation to various elements
const animatedElements = document.querySelectorAll(`
  .service-card,
  .portfolio-item,
  .feature-item,
  .contact-method
`)

animatedElements.forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(30px)"
  el.style.transition = "opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)"
  fadeInObserver.observe(el)
})

// Active nav link based on scroll position
const sections = document.querySelectorAll("section[id]")

function updateActiveNavLink() {
  const scrollY = window.pageYOffset

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight
    const sectionTop = section.offsetTop - 150
    const sectionId = section.getAttribute("id")
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`)

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach((link) => link.classList.remove("active"))
      navLink?.classList.add("active")
    }
  })
}

window.addEventListener("scroll", updateActiveNavLink)

// Contact form handling
const contactForm = document.getElementById("contactForm")

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    // Get form data
    const formData = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      service: document.getElementById("service").value,
      message: document.getElementById("message").value,
    }

    // Create WhatsApp message
    const whatsappMessage = `
Hola! Me contacto desde el sitio web.

*Nombre:* ${formData.name}
*Email:* ${formData.email}
*Teléfono:* ${formData.phone}
*Servicio de interés:* ${formData.service}

*Mensaje:*
${formData.message}
    `.trim()

    // Encode message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage)
    const whatsappURL = `https://wa.me/5492944300751?text=${encodedMessage}`

    // Open WhatsApp in new tab
    window.open(whatsappURL, "_blank")

    // Reset form
    contactForm.reset()

    // Show success message
    alert("Redirigiendo a WhatsApp para completar tu consulta...")
  })
}

// Portfolio hover effects enhancement
const portfolioItems = document.querySelectorAll(".portfolio-item")

portfolioItems.forEach((item) => {
  item.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-8px)"
  })

  item.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0)"
  })
})

// Service card hover effects
const serviceCards = document.querySelectorAll(".service-card")

serviceCards.forEach((card) => {
  card.addEventListener("mouseenter", function () {
    const icon = this.querySelector(".service-icon")
    if (icon) {
      icon.style.transform = "scale(1.1) rotate(5deg)"
    }
  })

  card.addEventListener("mouseleave", function () {
    const icon = this.querySelector(".service-icon")
    if (icon) {
      icon.style.transform = "scale(1) rotate(0deg)"
    }
  })
})

// Lazy loading for images
const imageObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target

        if (img.dataset.src) {
          img.src = img.dataset.src
          img.removeAttribute("data-src")
        }

        img.classList.add("loaded")
        imageObserver.unobserve(img)
      }
    })
  },
  {
    rootMargin: "50px",
  },
)

// Observe all images with data-src
document.querySelectorAll("img[data-src]").forEach((img) => {
  imageObserver.observe(img)
})

// Add parallax effect to hero section
let ticking = false

function updateParallax() {
  const scrolled = window.pageYOffset
  const heroContent = document.querySelector(".hero-content")
  const heroBackground = document.querySelector(".hero-background")

  if (heroContent && scrolled < window.innerHeight) {
    heroContent.style.transform = `translateY(${scrolled * 0.5}px)`
    heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.8
  }

  if (heroBackground && scrolled < window.innerHeight) {
    heroBackground.style.transform = `translateY(${scrolled * 0.3}px)`
  }

  ticking = false
}

window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(updateParallax)
    ticking = true
  }
})

// Detect if user prefers reduced motion
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

if (prefersReducedMotion) {
  // Disable animations for users who prefer reduced motion
  document.querySelectorAll("*").forEach((el) => {
    el.style.animation = "none"
    el.style.transition = "none"
  })
}

// Add year to footer copyright if needed
const currentYear = new Date().getFullYear()
const footerYear = document.querySelector(".footer-bottom p")
if (footerYear && footerYear.textContent.includes("2025")) {
  footerYear.textContent = footerYear.textContent.replace("2025", currentYear)
}

// Performance optimization: Debounce scroll events
function debounce(func, wait = 10) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Apply debounce to scroll handlers
window.addEventListener("scroll", debounce(updateActiveNavLink, 10))

// Console log for developers
console.log(
  "%c Grupo Suraqua SMA ",
  "background: #8B7355; color: white; font-size: 16px; padding: 8px 16px; border-radius: 4px;",
)
console.log("%c Website desarrollado con HTML, CSS y JavaScript ", "color: #6B5845; font-size: 12px;")
console.log("%c 3 años como grupo · 20+ años de experiencia ", "color: #9D9590; font-size: 10px;")

// Initialize everything when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  console.log("✓ Sitio web cargado correctamente")

  // Add loaded class to body for CSS transitions
  setTimeout(() => {
    document.body.classList.add("loaded")
  }, 100)
})

// Handle external links
document.querySelectorAll('a[href^="http"]').forEach((link) => {
  if (!link.href.includes(window.location.hostname)) {
    link.setAttribute("target", "_blank")
    link.setAttribute("rel", "noopener noreferrer")
  }
})

// Keyboard navigation improvements
document.addEventListener("keydown", (e) => {
  // Close mobile menu on Escape key
  if (e.key === "Escape" && navMenu.classList.contains("active")) {
    navToggle.classList.remove("active")
    navMenu.classList.remove("active")
    document.body.style.overflow = ""
  }
})

// Focus trap for mobile menu
if (navMenu) {
  const focusableElements = navMenu.querySelectorAll("a, button")
  const firstFocusable = focusableElements[0]
  const lastFocusable = focusableElements[focusableElements.length - 1]

  navMenu.addEventListener("keydown", (e) => {
    if (e.key === "Tab" && navMenu.classList.contains("active")) {
      if (e.shiftKey) {
        if (document.activeElement === firstFocusable) {
          e.preventDefault()
          lastFocusable.focus()
        }
      } else {
        if (document.activeElement === lastFocusable) {
          e.preventDefault()
          firstFocusable.focus()
        }
      }
    }
  })
}
