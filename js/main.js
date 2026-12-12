/* ==========================================================================
   Vishal Darji Portfolio - Main JavaScript (Vanilla ES6+)
   Handles: Welcome Splash, Hero Typing, Mobile Drawer, Active Nav Highlight,
   Scroll Reveal, Experience Toggle, Looping Project Carousel, Project Read
   More, Back to Top, and Formspree Contact Validation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initWelcomeScreen();
  initHeroTyping();
  initMobileNav();
  initActiveNavHighlight();
  initScrollReveal();
  initExperienceToggle();
  initProjectReadMore();
  initProjectsCarousel();
  initBackToTop();
  initContactForm();
});

/* 1. Welcome Splash Screen
   ========================================================================== */
function initWelcomeScreen() {
  const screen = document.getElementById('welcome-screen');
  if (!screen) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    screen.classList.add('is-hidden');
    return;
  }

  const hideSplash = () => {
    setTimeout(() => {
      screen.classList.add('is-hidden');
    }, 1000);
  };

  if (document.readyState === 'complete') {
    hideSplash();
  } else {
    window.addEventListener('load', hideSplash, { once: true });
  }
}

/* 2. Hero Typing Animation
   ========================================================================== */
function initHeroTyping() {
  const target = document.getElementById('hero-typing');
  if (!target) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const phrases = [
    'Shopify Developer'
  ];

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let isDeleting = true;

  const tick = () => {
    const current = phrases[phraseIndex];

    if (isDeleting) {
      charIndex -= 1;
      target.textContent = current.slice(0, charIndex);

      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(tick, 500);
        return;
      }
      setTimeout(tick, 50);
    } else {
      charIndex += 1;
      target.textContent = current.slice(0, charIndex);

      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(tick, 2000);
        return;
      }
      setTimeout(tick, 100);
    }
  };

  setTimeout(tick, 2000);
}

/* 3. Mobile Off-Canvas Navigation Drawer
   ========================================================================== */
function initMobileNav() {
  const hamburger = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('navLinks');
  if (!hamburger || !navLinks) return;

  const icon = hamburger.querySelector('i');

  const setOpen = (isOpen) => {
    hamburger.classList.toggle('active', isOpen);
    navLinks.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    if (icon) {
      icon.classList.toggle('fa-bars', !isOpen);
      icon.classList.toggle('fa-times', isOpen);
    }
  };

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.contains('active');
    setOpen(!isOpen);
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navLinks.classList.contains('active')) {
      setOpen(false);
      hamburger.focus();
    }
  });
}

/* 5. Active Navigation Link Highlight on Scroll
   ========================================================================== */
function initActiveNavHighlight() {
  const navItems = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  if (!navItems.length) return;

  const sections = navItems
    .map((link) => document.getElementById(link.getAttribute('href').slice(1)))
    .filter(Boolean);

  const updateActive = () => {
    const scrollPos = window.scrollY + 160;
    let activeId = '';

    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        activeId = section.id;
      }
    });

    navItems.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${activeId}`;
      link.classList.toggle('active', isMatch);
    });
  };

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
}

/* 6. One-Way Scroll Reveal
   ========================================================================== */
function initScrollReveal() {
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  if (!reveals.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    reveals.forEach((el) => el.classList.add('active'));
    return;
  }

  const checkReveal = () => {
    const triggerBottom = window.innerHeight - 150;
    reveals.forEach((el) => {
      if (!el.classList.contains('active') && el.getBoundingClientRect().top < triggerBottom) {
        el.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', checkReveal, { passive: true });
  window.addEventListener('resize', checkReveal, { passive: true });
  checkReveal();
}

/* 7. Work Experience "View Past Experience" Toggle
   ========================================================================== */
function initExperienceToggle() {
  const toggleBtn = document.getElementById('experienceToggleBtn');
  const hiddenJobs = document.getElementById('experienceHiddenJobs');
  if (!toggleBtn || !hiddenJobs) return;

  const labelEl = toggleBtn.querySelector('.toggle-btn-label');

  toggleBtn.addEventListener('click', () => {
    const nextActive = !toggleBtn.classList.contains('active');
    toggleBtn.classList.toggle('active', nextActive);
    hiddenJobs.classList.toggle('active', nextActive);
    toggleBtn.setAttribute('aria-expanded', String(nextActive));
    hiddenJobs.setAttribute('aria-hidden', String(!nextActive));
    if (labelEl) {
      labelEl.textContent = nextActive ? 'Hide Past Experience' : 'View Past Experience';
    }
  });
}

/* 8. Project "Read More" Accordion Toggle (delegated so cloned loop slides also work)
   ========================================================================== */
function initProjectReadMore() {
  const track = document.getElementById('projectsTrack');
  if (!track) return;

  track.addEventListener('click', (event) => {
    const button = event.target.closest('.read-more-btn');
    if (!button) return;

    const wrapper = button.closest('.project-details-wrapper');
    const content = wrapper ? wrapper.querySelector('.project-details-content') : null;
    const label = button.querySelector('.read-more-label');
    if (!content) return;

    const nextActive = !button.classList.contains('active');
    button.classList.toggle('active', nextActive);
    content.classList.toggle('active', nextActive);
    button.setAttribute('aria-expanded', String(nextActive));
    if (label) {
      label.textContent = nextActive ? 'Read Less' : 'Read More';
    }
  });
}

/* 9. Vanilla JS Infinite-Looping Projects Carousel (3 / 2 / 1.2 slides)
   ========================================================================== */
function initProjectsCarousel() {
  const viewport = document.getElementById('projectsViewport');
  const track = document.getElementById('projectsTrack');
  const prevBtn = document.getElementById('sliderPrev');
  const nextBtn = document.getElementById('sliderNext');
  const pagination = document.getElementById('sliderPagination');
  if (!viewport || !track) return;

  const originals = Array.from(track.querySelectorAll('.project-slide'));
  const total = originals.length;
  if (!total) return;

  const cloneCount = Math.min(3, total);
  const preClones = originals.slice(-cloneCount).map((el) => {
    const clone = el.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    return clone;
  });
  const postClones = originals.slice(0, cloneCount).map((el) => {
    const clone = el.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    return clone;
  });

  preClones.forEach((clone) => track.insertBefore(clone, originals[0]));
  postClones.forEach((clone) => track.appendChild(clone));

  const allSlides = Array.from(track.querySelectorAll('.project-slide'));
  let trackIndex = cloneCount;
  let slideWidth = 0;
  let gap = 30;
  let slidesPerView = 3;
  let isTransitioning = false;

  const getConfig = () => {
    const w = window.innerWidth;
    if (w >= 1024) return { perView: 3, gap: 30 };
    if (w >= 768) return { perView: 2, gap: 30 };
    if (w >= 640) return { perView: 1, gap: 20 };
    return { perView: 1.2, gap: 10 };
  };

  const realIndex = () => ((trackIndex - cloneCount) % total + total) % total;

  const updateDots = () => {
    if (!pagination) return;
    const active = realIndex();
    pagination.querySelectorAll('.slider-dot').forEach((dot, idx) => {
      dot.classList.toggle('active', idx === active);
    });
  };

  const renderDots = () => {
    if (!pagination) return;
    pagination.innerHTML = '';
    for (let i = 0; i < total; i += 1) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'slider-dot' + (i === realIndex() ? ' active' : '');
      dot.setAttribute('aria-label', `Go to project slide ${i + 1}`);
      dot.addEventListener('click', () => goToReal(i));
      pagination.appendChild(dot);
    }
  };

  const setTransform = (animate) => {
    track.style.transition = animate ? 'transform 0.45s cubic-bezier(0.25, 0.8, 0.25, 1)' : 'none';
    const offset = trackIndex * (slideWidth + gap);
    track.style.transform = `translate3d(-${offset}px, 0, 0)`;
    updateDots();
  };

  const layout = () => {
    const cfg = getConfig();
    slidesPerView = cfg.perView;
    gap = cfg.gap;

    const viewportWidth = viewport.clientWidth;
    slideWidth = (viewportWidth - gap * (slidesPerView - 1)) / slidesPerView;

    track.style.gap = `${gap}px`;
    allSlides.forEach((slide) => {
      slide.style.width = `${slideWidth}px`;
    });

    setTransform(false);
  };

  let transitionTimer = null;

  const finishTransition = () => {
    clearTimeout(transitionTimer);
    isTransitioning = false;
    if (trackIndex >= cloneCount + total) {
      trackIndex -= total;
      setTransform(false);
    } else if (trackIndex < cloneCount) {
      trackIndex += total;
      setTransform(false);
    }
  };

  const step = (delta) => {
    if (isTransitioning) return;
    isTransitioning = true;
    trackIndex += delta;
    setTransform(true);
    clearTimeout(transitionTimer);
    transitionTimer = setTimeout(finishTransition, 520);
  };

  const goToReal = (targetRealIdx) => {
    const nextTrackIndex = cloneCount + targetRealIdx;
    if (isTransitioning || nextTrackIndex === trackIndex) return;
    isTransitioning = true;
    trackIndex = nextTrackIndex;
    setTransform(true);
    clearTimeout(transitionTimer);
    transitionTimer = setTimeout(finishTransition, 520);
  };

  track.addEventListener('transitionend', (event) => {
    if (event.target !== track) return;
    finishTransition();
  });

  if (prevBtn) prevBtn.addEventListener('click', () => step(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => step(1));

  let startX = 0;
  let isSwiping = false;

  viewport.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    isSwiping = true;
  }, { passive: true });

  viewport.addEventListener('touchend', (e) => {
    if (!isSwiping) return;
    isSwiping = false;
    const diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 40) {
      step(diff < 0 ? 1 : -1);
    }
  }, { passive: true });

  window.addEventListener('resize', layout, { passive: true });
  renderDots();
  layout();
}

/* 10. Back to Top Button
   ========================================================================== */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  const toggleVisibility = () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  };

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  toggleVisibility();

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* 11. Contact Form Validation & Formspree AJAX Submission
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameInput = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const phoneInput = document.getElementById('contactPhone');
  const messageInput = document.getElementById('contactMessage');
  const submitBtn = document.getElementById('contactSubmit');
  const statusEl = document.getElementById('formStatus');

  const errors = {
    name: document.getElementById('errorName'),
    email: document.getElementById('errorEmail'),
    phone: document.getElementById('errorPhone'),
    message: document.getElementById('errorMessage')
  };

  const setError = (input, key, text) => {
    if (errors[key]) errors[key].textContent = text;
    if (input) input.setAttribute('aria-invalid', text ? 'true' : 'false');
  };

  const validate = () => {
    let valid = true;
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRe = /^[+\d\s()-]{7,20}$/;

    if (nameInput.value.trim().length < 2) {
      setError(nameInput, 'name', 'Please enter your name (at least 2 characters).');
      valid = false;
    } else {
      setError(nameInput, 'name', '');
    }

    if (!emailRe.test(emailInput.value.trim())) {
      setError(emailInput, 'email', 'Please enter a valid email address.');
      valid = false;
    } else {
      setError(emailInput, 'email', '');
    }

    const phoneVal = phoneInput.value.trim();
    if (!phoneVal || !phoneRe.test(phoneVal)) {
      setError(phoneInput, 'phone', 'Please enter a valid phone number.');
      valid = false;
    } else {
      setError(phoneInput, 'phone', '');
    }

    if (messageInput.value.trim().length < 10) {
      setError(messageInput, 'message', 'Please enter your project details (at least 10 characters).');
      valid = false;
    } else {
      setError(messageInput, 'message', '');
    }

    return valid;
  };

  [nameInput, emailInput, phoneInput, messageInput].forEach((input) => {
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') validate();
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    statusEl.textContent = '';
    statusEl.className = 'form-status';

    if (!validate()) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const actionUrl = form.getAttribute('action') || '';
    if (actionUrl.includes('YOUR_FORM_ID')) {
      statusEl.textContent = 'Formspree endpoint not configured yet. Replace YOUR_FORM_ID in index.html.';
      statusEl.classList.add('is-error');
      return;
    }

    submitBtn.disabled = true;
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';

    try {
      const res = await fetch(actionUrl, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });

      if (res.ok) {
        form.reset();
        statusEl.textContent = 'Thank you! Your message has been sent successfully.';
        statusEl.classList.add('is-success');
      } else {
        const data = await res.json().catch(() => null);
        statusEl.textContent =
          data && Array.isArray(data.errors) && data.errors.length
            ? data.errors.map((e) => e.message).join(', ')
            : 'Unable to send message right now. Please try again or email directly.';
        statusEl.classList.add('is-error');
      }
    } catch {
      statusEl.textContent = 'Network error. Please email vishaldarji183@gmail.com directly.';
      statusEl.classList.add('is-error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
}
