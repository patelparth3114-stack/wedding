// ================= LOADER =================
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 2000);
});

// ================= FLOATING LANTERNS =================
function createLanterns() {
  const container = document.getElementById('lanternsContainer');
  const lanternCount = 15;

  for (let i = 0; i < lanternCount; i++) {
    createLantern(container, i);
  }
}

function createLantern(container, index) {
  const lantern = document.createElement('div');
  lantern.className = 'lantern';
  
  // Random positioning and sizing
  const left = Math.random() * 100;
  const size = 30 + Math.random() * 30;
  const delay = Math.random() * 15;
  const duration = 12 + Math.random() * 8;
  
  lantern.style.left = `${left}%`;
  lantern.style.width = `${size}px`;
  lantern.style.height = `${size * 1.4}px`;
  lantern.style.animationDelay = `${delay}s`;
  lantern.style.animationDuration = `${duration}s`;
  
  container.appendChild(lantern);
}

// ================= STARS ANIMATION =================
function createStars() {
  const container = document.getElementById('starsContainer');
  if (!container) return;
  
  const starCount = 50;

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    
    const left = Math.random() * 100;
    const top = Math.random() * 100;
    const delay = Math.random() * 3;
    const size = 1 + Math.random() * 2;
    
    star.style.left = `${left}%`;
    star.style.top = `${top}%`;
    star.style.animationDelay = `${delay}s`;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    
    container.appendChild(star);
  }
}

// ================= COUNTDOWN TIMER =================
function initCountdown() {
  const weddingDate = new Date('April 27, 2026 17:00:00').getTime();
  
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  
  if (!daysEl || !hoursEl || !minutesEl) return;

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance < 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    daysEl.textContent = days.toString().padStart(2, '0');
    hoursEl.textContent = hours.toString().padStart(2, '0');
    minutesEl.textContent = minutes.toString().padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 60000); // Update every minute
}

// ================= SCROLL REVEAL ANIMATION =================
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.scroll-reveal');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, index * 150);
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));
}

// ================= CAROUSEL =================
function initCarousel() {
  const cards = document.querySelectorAll('.carousel-card');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  
  if (!cards.length || !prevBtn || !nextBtn) return;

  let currentIndex = 0;
  const totalCards = cards.length;

  function updateCarousel() {
    cards.forEach((card, index) => {
      card.className = 'carousel-card';
      
      let diff = index - currentIndex;
      
      // Handle wrap-around
      if (diff < -2) diff += totalCards;
      if (diff > 2) diff -= totalCards;
      
      switch(diff) {
        case 0:
          card.classList.add('active');
          break;
        case 1:
        case -4:
          card.classList.add('next');
          break;
        case -1:
        case 4:
          card.classList.add('prev');
          break;
        case 2:
        case -3:
          card.classList.add('next-2');
          break;
        case -2:
        case 3:
          card.classList.add('prev-2');
          break;
      }
    });
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % totalCards;
    updateCarousel();
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + totalCards) % totalCards;
    updateCarousel();
  }

  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);

  // Auto-play
  let autoPlay = setInterval(nextSlide, 4000);

  // Pause on hover
  const carouselWrapper = document.querySelector('.carousel-wrapper');
  if (carouselWrapper) {
    carouselWrapper.addEventListener('mouseenter', () => {
      clearInterval(autoPlay);
    });
    carouselWrapper.addEventListener('mouseleave', () => {
      autoPlay = setInterval(nextSlide, 4000);
    });
  }

  // Touch/swipe support
  let touchStartX = 0;
  let touchEndX = 0;

  carouselWrapper.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  });

  carouselWrapper.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });

  function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  }

  updateCarousel();
}

// ================= PARALLAX EFFECT =================
function initParallax() {
  const parallaxElements = document.querySelectorAll('.hero-bg, .events-bg, .couple-bg, .blessings-bg');
  
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    parallaxElements.forEach(el => {
      const speed = 0.5;
      el.style.transform = `translateY(${scrolled * speed}px)`;
    });
  });
}

// ================= SMOOTH SCROLL =================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// ================= NAVIGATION VISIBILITY =================
function initNavigation() {
  let lastScroll = 0;
  const nav = document.querySelector('.main-nav');
  
  if (!nav) return;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      nav.classList.add('visible');
    } else {
      nav.classList.remove('visible');
    }
    
    lastScroll = currentScroll;
  });
}

// ================= TEXT ANIMATIONS =================
function initTextAnimations() {
  // Animate section titles on scroll
  const titles = document.querySelectorAll('.section-title, .route-title, .info-title, .gallery-title');
  
  const titleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeInUp 1s ease-out forwards';
        titleObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  titles.forEach(title => titleObserver.observe(title));
}

// ================= MAGNETIC BUTTON EFFECT =================
function initMagneticButtons() {
  const buttons = document.querySelectorAll('.carousel-btn, .map-button, .whatsapp-btn');
  
  buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });
    
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });
}

// ================= CONFETTI EFFECT (Optional - for celebration) =================
function createConfetti() {
  const colors = ['#c9a961', '#4a9b8e', '#d4a5c7', '#d4c96a', '#ffffff'];
  const confettiCount = 50;
  
  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement('div');
    confetti.style.cssText = `
      position: fixed;
      width: ${5 + Math.random() * 10}px;
      height: ${5 + Math.random() * 10}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      left: ${Math.random() * 100}vw;
      top: -10px;
      border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
      z-index: 9999;
      pointer-events: none;
      animation: confettiFall ${3 + Math.random() * 4}s linear forwards;
    `;
    
    document.body.appendChild(confetti);
    
    setTimeout(() => confetti.remove(), 7000);
  }
}

// Add confetti animation keyframes dynamically
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
  @keyframes confettiFall {
    0% {
      transform: translateY(0) rotate(0deg);
      opacity: 1;
    }
    100% {
      transform: translateY(100vh) rotate(720deg);
      opacity: 0;
    }
  }
`;
document.head.appendChild(confettiStyle);

// ================= INITIALIZATION =================
document.addEventListener('DOMContentLoaded', () => {
  createLanterns();
  createStars();
  initCountdown();
  initScrollReveal();
  initCarousel();
  initParallax();
  initSmoothScroll();
  initNavigation();
  initTextAnimations();
  initMagneticButtons();
  
  // Trigger confetti on first scroll (only once)
  let confettiTriggered = false;
  window.addEventListener('scroll', () => {
    if (!confettiTriggered && window.scrollY > 500) {
      createConfetti();
      confettiTriggered = true;
    }
  }, { once: true });
});

// ================= PERFORMANCE OPTIMIZATION =================
// Pause animations when tab is not visible
document.addEventListener('visibilitychange', () => {
  const lanterns = document.querySelectorAll('.lantern');
  const stars = document.querySelectorAll('.star');
  
  if (document.hidden) {
    lanterns.forEach(l => l.style.animationPlayState = 'paused');
    stars.forEach(s => s.style.animationPlayState = 'paused');
  } else {
    lanterns.forEach(l => l.style.animationPlayState = 'running');
    stars.forEach(s => s.style.animationPlayState = 'running');
  }
});
