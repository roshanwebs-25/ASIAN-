// ========================================
// ASIAN SECURITY & FACILITY SERVICES
// Interactive JavaScript Features
// ========================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  
  // Initialize all features
  initNavbar();
  initMobileMenu();
  initScrollAnimations();
  initCounters();
  initLightbox();
  initGalleryFilters();
  initContactForm();
  initWhatsApp();
  initScrollToTop();
  
  // Set active nav link based on current page
  setActiveNavLink();
});

// ========================================
// NAVBAR - Scroll Effect
// ========================================
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  
  if (!navbar) return;
  
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// ========================================
// MOBILE MENU - Toggle
// ========================================
function initMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  if (!menuToggle || !navMenu) return;
  
  menuToggle.addEventListener('click', function() {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });
  
  // Close menu when clicking on a link
  const navLinks = document.querySelectorAll('.nav-menu a');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      menuToggle.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}



// ========================================
// SCROLL ANIMATIONS - Fade Up Effect
// ========================================
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);
  
  // Observe all elements with fade-up class
  const fadeUpElements = document.querySelectorAll('.fade-up');
  fadeUpElements.forEach(el => observer.observe(el));
}

// ========================================
// ANIMATED COUNTERS
// ========================================
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  
  if (counters.length === 0) return;
  
  const observerOptions = {
    threshold: 0.5
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        animateCounter(entry.target);
        entry.target.classList.add('counted');
      }
    });
  }, observerOptions);
  
  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
  const target = element.textContent.trim();
  const hasPlus = target.includes('+');
  const number = parseInt(target.replace(/\D/g, ''));
  
  if (isNaN(number)) return;
  
  const duration = 2000; // 2 seconds
  const steps = 60;
  const increment = number / steps;
  let current = 0;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= number) {
      current = number;
      clearInterval(timer);
    }
    element.textContent = Math.floor(current) + (hasPlus ? '+' : '');
  }, duration / steps);
}



// ========================================
// LIGHTBOX - Gallery Image Popup
// ========================================
function initLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  
  if (!lightbox) return;
  
  const lightboxImg = lightbox.querySelector('.lightbox-content img');
  const lightboxCaption = lightbox.querySelector('.lightbox-caption');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  
  galleryItems.forEach(item => {
    item.addEventListener('click', function() {
      const img = this.querySelector('img');
      const caption = this.querySelector('.gallery-caption');
      
      lightboxImg.src = img.src;
      lightboxCaption.textContent = caption ? caption.textContent : '';
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });
  
  // Close lightbox
  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });
  
  // Close with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
  
  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// ========================================
// GALLERY FILTERS
// ========================================
function initGalleryFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  if (filterBtns.length === 0) return;
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const filter = this.getAttribute('data-filter');
      
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      
      // Filter gallery items
      galleryItems.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 10);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}



// ========================================
// CONTACT FORM - Submission Handler
// ========================================
function initContactForm() {
  const form = document.getElementById('contactForm');
  
  if (!form) return;
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
      name: form.querySelector('[name="name"]').value,
      phone: form.querySelector('[name="phone"]').value,
      email: form.querySelector('[name="email"]').value,
      service: form.querySelector('[name="service"]').value,
      message: form.querySelector('[name="message"]').value
    };
    
    // Basic validation
    if (!formData.name || !formData.phone || !formData.email) {
      alert('Please fill in all required fields');
      return;
    }
    
    // Here you would normally send data to a server
    // For now, we'll show a success message
    alert('Thank you for contacting ASIAN Security & Facility Services! We will get back to you soon.');
    
    // Reset form
    form.reset();
    
    // You can also send via WhatsApp
    const whatsappMessage = `New Contact Form Submission:\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nService: ${formData.service}\nMessage: ${formData.message}`;
    // Uncomment below to auto-open WhatsApp
    // window.open(`https://wa.me/${companyData.contact.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
  });
}

// ========================================
// WHATSAPP FLOATING BUTTON
// ========================================
function initWhatsApp() {
  const whatsappFloat = document.querySelector('.whatsapp-float');
  
  if (!whatsappFloat) return;
  
  whatsappFloat.addEventListener('click', function() {
    const phone = companyData.contact.whatsapp.replace(/[^0-9]/g, '');
    const message = encodeURIComponent(companyData.contact.whatsappMessage);
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  });
}

// ========================================
// SCROLL TO TOP BUTTON
// ========================================
function initScrollToTop() {
  const scrollBtn = document.querySelector('.scroll-to-top');
  
  if (!scrollBtn) return;
  
  // Show/hide button based on scroll position
  window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
      scrollBtn.classList.add('visible');
    } else {
      scrollBtn.classList.remove('visible');
    }
  });
  
  // Scroll to top when clicked
  scrollBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}



// ========================================
// SET ACTIVE NAV LINK
// ========================================
function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-menu a');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    
    e.preventDefault();
    const target = document.querySelector(href);
    
    if (target) {
      const offsetTop = target.offsetTop - 80; // Account for fixed navbar
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// ========================================
// RENDER SERVICES ON HOME PAGE
// ========================================
function renderHomeServices() {
  const servicesGrid = document.getElementById('servicesGrid');
  
  if (!servicesGrid || typeof services === 'undefined') return;
  
  // Show first 6 services on home page
  const homeServices = services.slice(0, 6);
  
  servicesGrid.innerHTML = homeServices.map(service => `
    <div class="card fade-up">
      <img src="${service.image}" alt="${service.name}" class="card-img">
      <div class="card-content">
        <div class="card-icon">${service.icon}</div>
        <h3>${service.name}</h3>
        <p>${service.shortDesc}</p>
        <a href="services.html#${service.id}" class="btn btn-dark">Read More</a>
      </div>
    </div>
  `).join('');
  
  // Re-observe new elements for scroll animation
  initScrollAnimations();
}

// ========================================
// RENDER ALL SERVICES ON SERVICES PAGE
// ========================================
function renderServicesPage() {
  const servicesGrid = document.getElementById('servicesGrid');
  const servicesDetailed = document.getElementById('servicesDetailed');
  
  if (!servicesGrid || typeof services === 'undefined') return;
  
  // Render service cards
  servicesGrid.innerHTML = services.map(service => `
    <div class="card fade-up">
      <img src="${service.image}" alt="${service.name}" class="card-img">
      <div class="card-content">
        <div class="card-icon">${service.icon}</div>
        <h3>${service.name}</h3>
        <p>${service.shortDesc}</p>
        <a href="#${service.id}" class="btn btn-dark">Learn More</a>
      </div>
    </div>
  `).join('');
  
  // Render detailed service sections
  if (servicesDetailed) {
    servicesDetailed.innerHTML = services.map((service, index) => `
      <div id="${service.id}" class="service-detail section-light">
        <div class="container">
          <div class="service-detail-content ${index % 2 === 0 ? '' : 'reverse'}">
            <div class="service-detail-image fade-up">
              <img src="${service.image}" alt="${service.name}">
            </div>
            <div class="fade-up">
              <div class="card-icon">${service.icon}</div>
              <h2>${service.name}</h2>
              <p><strong>Why It Matters:</strong> ${service.importance}</p>
              <p><strong>How We Deliver:</strong> ${service.delivery}</p>
              <div class="service-features">
                ${service.includes.map(item => `
                  <div class="feature-item">${item}</div>
                `).join('')}
              </div>
              <a href="contact-us.html" class="btn btn-primary" style="margin-top: 2rem;">Get This Service</a>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }
  
  initScrollAnimations();
}



// ========================================
// RENDER BLOGS
// ========================================
function renderBlogs() {
  const blogsGrid = document.getElementById('blogsGrid');
  
  if (!blogsGrid || typeof blogs === 'undefined') return;
  
  blogsGrid.innerHTML = blogs.map(blog => `
    <div class="blog-card fade-up">
      <img src="${blog.image}" alt="${blog.title}" class="blog-image">
      <div class="blog-content">
        <span class="blog-category">${blog.category}</span>
        <h3>${blog.title}</h3>
        <p class="blog-excerpt">${blog.excerpt}</p>
        <div class="blog-meta">
          <span>${blog.author}</span>
          <span>${blog.date}</span>
        </div>
      </div>
    </div>
  `).join('');
  
  initScrollAnimations();
}

// ========================================
// RENDER GALLERY
// ========================================
function renderGallery() {
  const galleryGrid = document.getElementById('galleryGrid');
  
  if (!galleryGrid || typeof gallery === 'undefined') return;
  
  let allImages = [];
  
  // Combine all gallery categories
  Object.keys(gallery).forEach(category => {
    gallery[category].forEach(item => {
      allImages.push({
        ...item,
        category: category
      });
    });
  });
  
  galleryGrid.innerHTML = allImages.map(item => `
    <div class="gallery-item fade-up" data-category="${item.category}">
      <img src="${item.url}" alt="${item.caption}">
      <div class="gallery-overlay">
        <p class="gallery-caption">${item.caption}</p>
      </div>
    </div>
  `).join('');
  
  initScrollAnimations();
  initLightbox();
}

// ========================================
// RENDER STATS / COUNTERS
// ========================================
function renderStats() {
  const statsGrid = document.getElementById('statsGrid');
  
  if (!statsGrid || typeof companyData === 'undefined') return;
  
  statsGrid.innerHTML = `
    <div class="stat-item fade-up">
      <div class="stat-number">${companyData.stats.professionals}</div>
      <div class="stat-label">Trained Professionals</div>
    </div>
    <div class="stat-item fade-up">
      <div class="stat-number">${companyData.stats.clients}</div>
      <div class="stat-label">Reputed Clients</div>
    </div>
    <div class="stat-item fade-up">
      <div class="stat-number">${companyData.stats.experience}</div>
      <div class="stat-label">Years of Excellence</div>
    </div>
    <div class="stat-item fade-up">
      <div class="stat-number">${companyData.stats.cities}</div>
      <div class="stat-label">Cities Covered</div>
    </div>
  `;
  
  initScrollAnimations();
  initCounters();
}



// ========================================
// RENDER CEO SECTION
// ========================================
function renderCEOSection() {
  const ceoSection = document.getElementById('ceoSection');
  
  if (!ceoSection || typeof companyData === 'undefined') return;
  
  const ceo = companyData.ceo;
  
  ceoSection.innerHTML = `
    <div class="container">
      <div class="section-title fade-up">
        <p class="section-subtitle gold-text">LEADERSHIP</p>
        <h2 class="white-text">Leadership That Built Trust</h2>
      </div>
      <div class="ceo-card fade-up">
        <div class="ceo-image-wrapper">
          <img src="${ceo.image}" alt="${ceo.name}" class="ceo-image">
        </div>
        <div class="ceo-content">
          <h3>${ceo.name}</h3>
          <h4>${ceo.title}</h4>
          <p class="ceo-quote">"${ceo.quote}"</p>
          <p class="ceo-bio">${ceo.bio}</p>
        </div>
      </div>
    </div>
  `;
  
  initScrollAnimations();
}

// ========================================
// RENDER LEADERSHIP TEAM
// ========================================
function renderLeadership() {
  const leadershipGrid = document.getElementById('leadershipGrid');
  
  if (!leadershipGrid || typeof companyData === 'undefined') return;
  
  leadershipGrid.innerHTML = companyData.leadership.map(leader => `
    <div class="leader-card fade-up">
      <img src="${leader.image}" alt="${leader.name}" class="leader-image">
      <h4>${leader.name}</h4>
      <p>${leader.position}</p>
    </div>
  `).join('');
  
  initScrollAnimations();
}

// ========================================
// RENDER TIMELINE
// ========================================
function renderTimeline() {
  const timeline = document.getElementById('timeline');
  
  if (!timeline || typeof companyData === 'undefined') return;
  
  timeline.innerHTML = companyData.timeline.map(item => `
    <div class="timeline-item fade-up">
      <div class="timeline-dot"></div>
      <div class="timeline-content">
        <div class="timeline-year">${item.year}</div>
        <h4>${item.title}</h4>
        <p>${item.description}</p>
      </div>
    </div>
  `).join('');
  
  initScrollAnimations();
}

// ========================================
// RENDER VALUES
// ========================================
function renderValues() {
  const valuesGrid = document.getElementById('valuesGrid');
  
  if (!valuesGrid || typeof companyData === 'undefined') return;
  
  valuesGrid.innerHTML = companyData.values.map(value => `
    <div class="value-card fade-up">
      <div class="value-icon">${value.icon}</div>
      <h4>${value.title}</h4>
      <p>${value.description}</p>
    </div>
  `).join('');
  
  initScrollAnimations();
}



// ========================================
// RENDER CERTIFICATIONS
// ========================================
function renderCertifications() {
  const certificationsGrid = document.getElementById('certificationsGrid');
  
  if (!certificationsGrid || typeof companyData === 'undefined') return;
  
  certificationsGrid.innerHTML = companyData.certifications.map(cert => `
    <div class="cert-card fade-up">
      <img src="${cert.image}" alt="${cert.name}">
      <p>${cert.name}</p>
    </div>
  `).join('');
  
  initScrollAnimations();
}

// ========================================
// RENDER WHY CHOOSE US
// ========================================
function renderWhyChooseUs() {
  const whyChooseGrid = document.getElementById('whyChooseGrid');
  
  if (!whyChooseGrid || typeof whyChooseUs === 'undefined') return;
  
  whyChooseGrid.innerHTML = whyChooseUs.map(item => `
    <div class="value-card fade-up">
      <div class="value-icon">${item.icon}</div>
      <h4>${item.title}</h4>
      <p>${item.description}</p>
    </div>
  `).join('');
  
  initScrollAnimations();
}

// ========================================
// PAGE-SPECIFIC INITIALIZATION
// ========================================
// Check which page we're on and render appropriate content
const currentPage = window.location.pathname.split('/').pop() || 'index.html';

if (currentPage === 'index.html' || currentPage === '') {
  // Home page
  if (document.getElementById('servicesGrid')) {
    renderHomeServices();
  }
} else if (currentPage === 'services.html') {
  // Services page
  renderServicesPage();
} else if (currentPage === 'about-us.html') {
  // About page
  renderCEOSection();
  renderLeadership();
  renderTimeline();
  renderValues();
  renderCertifications();
} else if (currentPage === 'why-choose-us.html') {
  // Why Choose Us page
  renderStats();
  renderWhyChooseUs();
  renderCertifications();
} else if (currentPage === 'blogs.html') {
  // Blogs page
  renderBlogs();
} else if (currentPage === 'gallery.html') {
  // Gallery page
  renderGallery();
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Debounce function for performance optimization
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Log page load
console.log('ASIAN Security & Facility Services - Website Loaded Successfully');



// ========================================
// 🌟 LUXURY ENHANCEMENTS
// ========================================

// PRELOADER
window.addEventListener('load', function() {
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    if (preloader) preloader.classList.add('loaded');
  }, 1200);
});

// CUSTOM CURSOR
function initCustomCursor() {
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;
  
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });
  
  function animateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();
  
  // Hover effects
  document.querySelectorAll('a, button, .card, .gallery-item, .filter-btn, .social-icon, input, select, textarea').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });
}

// SCROLL PROGRESS BAR
function initScrollProgress() {
  const progress = document.getElementById('scrollProgress');
  if (!progress) return;
  
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = (scrollTop / docHeight) * 100;
    progress.style.width = percent + '%';
  });
}

// 3D TILT EFFECT ON CARDS
function initTiltEffect() {
  const tiltCards = document.querySelectorAll('.card, .value-card, .leader-card');
  
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -3;
      const rotateY = ((x - centerX) / centerX) * 3;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// Initialize luxury features
document.addEventListener('DOMContentLoaded', () => {
  initCustomCursor();
  initScrollProgress();
  setTimeout(initTiltEffect, 500);
});
