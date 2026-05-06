/* ============================================================
   WILD-PAW | Main JavaScript
   Features: Navbar, Hamburger, Scroll Reveals, Parallax,
   Particles, Slider, Cart, Quick View Modal, Filter, Stats
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---- DOM Selections ----
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const cartBtn = document.getElementById('cart-btn');
  const cartCount = document.getElementById('cart-count');
  const cartNotification = document.getElementById('cart-notification');
  const cartNotificationText = document.getElementById('cart-notification-text');
  const productsGrid = document.getElementById('products-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const quickViewModal = document.getElementById('quick-view-modal');
  const modalClose = document.getElementById('modal-close');
  const sliderTrack = document.getElementById('testimonial-track');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const sliderDotsContainer = document.getElementById('slider-dots');
  const newsletterForm = document.getElementById('newsletter-form');
  const canvas = document.getElementById('particles-canvas');

  // ---- Cart State ----
  let cartItems = 0;

  // ---- Product Data (for Quick View Modal) ----
  const productData = {
    1: {
      name: 'Shadow Stalker X9',
      category: 'Running',
      price: '$189.99',
      desc: 'Engineered for speed and silence. Ultra-lightweight carbon-mesh upper with responsive foam cushioning. Built for runners who want to vanish into the night.',
      bg: 'linear-gradient(135deg, #0a1f18 0%, #1B4332 50%, #00B4D8 100%)',
      emoji: '👟'
    },
    2: {
      name: 'Night Prowler V2',
      category: 'Streetwear',
      price: '$159.99',
      desc: 'Street-ready stealth. Premium leather with reflective accents and memory foam insole. Own the night with every step.',
      bg: 'linear-gradient(135deg, #111 0%, #1a1a2e 50%, #48CAE4 100%)',
      emoji: '👞'
    },
    3: {
      name: 'Jungle Phantom Pro',
      category: 'Adventure',
      price: '$219.99',
      desc: 'Waterproof, all-terrain dominance. Reinforced toe cap, Vibram outsole, and breathable Gore-Tex liner. Conquer any wilderness.',
      bg: 'linear-gradient(135deg, #0F2E24 0%, #2d6a4f 50%, #00B4D8 100%)',
      emoji: '🥾'
    },
    4: {
      name: 'Apex Predator Elite',
      category: 'Sports',
      price: '$249.99',
      desc: 'Competition-grade performance. Dynamic traction plate with energy-return midsole. Built for athletes who refuse to lose.',
      bg: 'linear-gradient(135deg, #111 0%, #0F2E24 50%, #48CAE4 100%)',
      emoji: '👟'
    },
    5: {
      name: 'Stealth Runner MK3',
      category: 'Running',
      price: '$179.99',
      desc: 'Ultra-responsive ZoomX foam with breathable knit upper. Feel the ground, own the speed. Your new personal record starts here.',
      bg: 'linear-gradient(135deg, #1B4332 0%, #0a1f18 50%, #00B4D8 100%)',
      emoji: '👟'
    },
    6: {
      name: 'Venom Street Force',
      category: 'Streetwear',
      price: '$169.99',
      desc: 'Bold design meets premium comfort. Chunky platform sole with genuine suede and custom Wild-Paw embossing. Stand out. Stand tall.',
      bg: 'linear-gradient(135deg, #0F2E24 0%, #111 50%, #48CAE4 100%)',
      emoji: '👞'
    }
  };


  /* ============================================================
     1. STICKY NAVBAR WITH BLUR
     ============================================================ */
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Add scrolled class for blur bg
    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScroll = scrollY;
  });


  /* ============================================================
     2. HAMBURGER MOBILE MENU
     ============================================================ */
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });

  // Close menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });


  /* ============================================================
     3. ACTIVE NAV LINK ON SCROLL
     ============================================================ */
  const sections = document.querySelectorAll('.section, .hero');

  const observerNav = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.remove('active'));
        const id = entry.target.id;
        const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(section => observerNav.observe(section));


  /* ============================================================
     4. HERO TEXT ANIMATION
     ============================================================ */
  const heroRevealElements = document.querySelectorAll('.reveal-text');

  setTimeout(() => {
    heroRevealElements.forEach((el, i) => {
      setTimeout(() => {
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, i * 200);
    });
  }, 300);


  /* ============================================================
     5. SCROLL REVEAL ANIMATIONS
     ============================================================ */
  const revealElements = document.querySelectorAll('.reveal');

  const observerReveal = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observerReveal.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => observerReveal.observe(el));


  /* ============================================================
     6. PRODUCT FILTER BY CATEGORY
     ============================================================ */
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      const cards = productsGrid.querySelectorAll('.product-card');

      cards.forEach(card => {
        const category = card.dataset.category;
        if (filter === 'all' || category === filter) {
          card.style.display = '';
          // Re-trigger fade in
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });


  /* ============================================================
     7. ADD TO CART ANIMATION
     ============================================================ */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.add-to-cart-btn');
    if (!btn) return;

    // Increment cart
    cartItems++;
    cartCount.textContent = cartItems;
    cartCount.classList.add('show');

    // Button animation
    const span = btn.querySelector('span');
    const originalText = span.textContent;
    btn.classList.add('added');
    span.textContent = '✓ Added';

    setTimeout(() => {
      btn.classList.remove('added');
      span.textContent = originalText;
    }, 2000);

    // Show notification
    const productName = btn.dataset.name || 'Item';
    cartNotificationText.textContent = `${productName} added to cart!`;
    cartNotification.classList.add('show');

    setTimeout(() => {
      cartNotification.classList.remove('show');
    }, 3000);
  });


  /* ============================================================
     8. QUICK VIEW MODAL
     ============================================================ */
  document.querySelectorAll('.quick-view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const productId = btn.dataset.product;
      const product = productData[productId];
      if (!product) return;

      document.getElementById('modal-img').style.background = product.bg;
      document.getElementById('modal-img').innerHTML = `<span style="font-size:100px">${product.emoji}</span>`;
      document.getElementById('modal-category').textContent = product.category;
      document.getElementById('modal-title').textContent = product.name;
      document.getElementById('modal-desc').textContent = product.desc;
      document.getElementById('modal-price').textContent = product.price;

      // Set modal cart button data
      const modalCartBtn = document.getElementById('modal-cart-btn');
      modalCartBtn.dataset.name = product.name;
      modalCartBtn.dataset.price = product.price;

      quickViewModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close modal
  modalClose.addEventListener('click', closeModal);
  quickViewModal.addEventListener('click', (e) => {
    if (e.target === quickViewModal) closeModal();
  });

  function closeModal() {
    quickViewModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Size selector
  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Close modal on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });


  /* ============================================================
     9. TESTIMONIALS SLIDER
     ============================================================ */
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  let currentSlide = 0;
  const totalSlides = testimonialCards.length;
  let autoSlideInterval;

  // Create dots
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.classList.add('slider-dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    sliderDotsContainer.appendChild(dot);
  }

  const dots = document.querySelectorAll('.slider-dot');

  function goToSlide(index) {
    currentSlide = index;
    sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
  }

  function nextSlide() {
    goToSlide((currentSlide + 1) % totalSlides);
  }

  function prevSlide() {
    goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
  }

  nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoSlide();
  });

  prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoSlide();
  });

  // Auto-slide
  function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 5000);
  }

  function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
  }

  startAutoSlide();


  /* ============================================================
     10. PARALLAX SCROLL EFFECT
     ============================================================ */
  const heroForestBg = document.querySelector('.hero-forest-bg');
  const heroMist = document.querySelector('.hero-mist');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      heroForestBg.style.transform = `translateY(${scrollY * 0.3}px)`;
      heroMist.style.transform = `translateY(${scrollY * 0.15}px)`;
    }
  });


  /* ============================================================
     11. STATS COUNTER ANIMATION
     ============================================================ */
  const statNumbers = document.querySelectorAll('.stat-number');
  let statsAnimated = false;

  const observerStats = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;
        statNumbers.forEach(num => {
          const target = parseInt(num.dataset.target);
          let current = 0;
          const increment = target / 60;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            num.textContent = Math.floor(current);
          }, 30);
        });
      }
    });
  }, { threshold: 0.5 });

  const aboutSection = document.querySelector('.about-stats');
  if (aboutSection) observerStats.observe(aboutSection);


  /* ============================================================
     12. NEWSLETTER FORM
     ============================================================ */
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('newsletter-input');
    const email = input.value.trim();
    if (email) {
      input.value = '';
      cartNotificationText.textContent = `Welcome to the pack, ${email}! 🐾`;
      cartNotification.classList.add('show');
      setTimeout(() => cartNotification.classList.remove('show'), 3500);
    }
  });


  /* ============================================================
     13. PARTICLE EFFECTS (Fireflies / Light Dust)
     ============================================================ */
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animFrame;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2.5 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.2;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.fadeDir = Math.random() > 0.5 ? 1 : -1;
      this.fadeSpeed = Math.random() * 0.005 + 0.002;
      // Color variation: some greenish, some blue
      this.hue = Math.random() > 0.6 ? 193 : 150; // blue or green
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.opacity += this.fadeDir * this.fadeSpeed;

      if (this.opacity <= 0.05 || this.opacity >= 0.6) {
        this.fadeDir *= -1;
      }

      // Wrap around
      if (this.x < 0) this.x = canvas.width;
      if (this.x > canvas.width) this.x = 0;
      if (this.y < 0) this.y = canvas.height;
      if (this.y > canvas.height) this.y = 0;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue}, 80%, 60%, ${this.opacity})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = `hsla(${this.hue}, 80%, 60%, 0.3)`;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  // Create particles
  const particleCount = Math.min(60, Math.floor(window.innerWidth / 20));
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    animFrame = requestAnimationFrame(animateParticles);
  }

  animateParticles();


  /* ============================================================
     14. SMOOTH SCROLL FOR ANCHOR LINKS
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ============================================================
     15. FLOATING AI ASSISTANT
     ============================================================ */
  const aiBubble = document.getElementById('ai-floating-bubble');
  const aiChatWindow = document.getElementById('ai-chat-window');
  const aiChatClose = document.getElementById('ai-chat-close');

  if (aiBubble && aiChatWindow && aiChatClose) {
    // Toggle Chat Window
    aiBubble.addEventListener('click', () => {
      aiChatWindow.classList.toggle('show');
      aiBubble.classList.toggle('active');
    });

    // Close Chat Window
    aiChatClose.addEventListener('click', () => {
      aiChatWindow.classList.remove('show');
      aiBubble.classList.remove('active');
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!aiChatWindow.contains(e.target) && !aiBubble.contains(e.target) && aiChatWindow.classList.contains('show')) {
        aiChatWindow.classList.remove('show');
        aiBubble.classList.remove('active');
      }
    });
  }

});
