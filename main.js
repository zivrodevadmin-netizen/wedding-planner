/* ═══════════════════════════════════════════
   VIVĀHA WEDDINGS — Main JavaScript
   All interactive functionality: nav, gallery,
   lightbox, carousel, builder, modal, forms.
   ═══════════════════════════════════════════ */

;(function () {
  'use strict';

  /* ── Helpers ───────────────────────────────── */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  function formatINR(n) {
    return '₹' + n.toLocaleString('en-IN');
  }

  /* ════════════════════════════════════════════
     1. MOBILE NAV
     ════════════════════════════════════════════ */
  const hamburger = $('#hamburgerBtn');
  const nav       = $('#mainNav');

  hamburger?.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    hamburger.classList.toggle('is-open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Close nav when a link is clicked
  $$('.header__nav-link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      hamburger.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  /* ════════════════════════════════════════════
     2. STICKY HEADER SHADOW
     ════════════════════════════════════════════ */
  const header = $('#header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('header--scrolled', y > 60);
    lastScroll = y;
  }, { passive: true });

  /* ════════════════════════════════════════════
     3. SCROLL ANIMATIONS (fade-in)
     ════════════════════════════════════════════ */
  function initScrollAnimations() {
    // Add fade-in to major elements
    const targets = $$('.service-card, .venue-card, .package-card, .section__title, .section__badge, .gallery__item, .builder__option, .contact__info, .contact__form');
    targets.forEach(el => el.classList.add('fade-in'));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    $$('.fade-in').forEach(el => observer.observe(el));
  }
  initScrollAnimations();

  /* ════════════════════════════════════════════
     4. GALLERY FILTERS
     ════════════════════════════════════════════ */
  const filters    = $$('.gallery__filter');
  const galleryItems = $$('.gallery__item');

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filters.forEach(f => {
        f.classList.remove('active');
        f.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const cat = btn.dataset.filter;
      galleryItems.forEach(item => {
        if (cat === 'all' || item.dataset.category === cat) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  /* ════════════════════════════════════════════
     5. LIGHTBOX
     ════════════════════════════════════════════ */
  const lightbox    = $('#lightbox');
  const lightboxImg = $('#lightboxImg');
  let lightboxIndex = 0;

  function getVisibleGalleryImages() {
    return $$('.gallery__item:not(.hidden) .gallery__img');
  }

  function openLightbox(idx) {
    const images = getVisibleGalleryImages();
    if (!images[idx]) return;
    lightboxIndex = idx;
    lightboxImg.src = images[idx].src;
    lightboxImg.alt = images[idx].alt;
    lightbox.removeAttribute('hidden');
    // Force reflow then animate
    requestAnimationFrame(() => lightbox.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    setTimeout(() => {
      lightbox.setAttribute('hidden', '');
      document.body.style.overflow = '';
    }, 300);
  }

  function navigateLightbox(dir) {
    const images = getVisibleGalleryImages();
    lightboxIndex = (lightboxIndex + dir + images.length) % images.length;
    lightboxImg.src = images[lightboxIndex].src;
    lightboxImg.alt = images[lightboxIndex].alt;
  }

  galleryItems.forEach((item, i) => {
    item.addEventListener('click', () => {
      // Recalculate index based on visible items
      const visibleItems = $$('.gallery__item:not(.hidden)');
      const visIdx = visibleItems.indexOf(item);
      openLightbox(visIdx >= 0 ? visIdx : 0);
    });
  });

  $('.lightbox__close')?.addEventListener('click', closeLightbox);
  $('.lightbox__prev')?.addEventListener('click', () => navigateLightbox(-1));
  $('.lightbox__next')?.addEventListener('click', () => navigateLightbox(1));

  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });

  /* ════════════════════════════════════════════
     6. TESTIMONIALS CAROUSEL
     ════════════════════════════════════════════ */
  const track     = $('#testimonialsTrack');
  const dotsWrap  = $('#testimonialsDots');
  const prevBtn   = $('#prevTestimonial');
  const nextBtn   = $('#nextTestimonial');
  const cards     = $$('.testimonial-card');
  let currentSlide = 0;
  let autoPlayId;

  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'testimonials__dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
      dot.addEventListener('click', () => goToSlide(i));
      dotsWrap.appendChild(dot);
    });
  }

  function goToSlide(idx) {
    currentSlide = idx;
    track.style.transform = `translateX(-${idx * 100}%)`;
    // Update dots
    $$('.testimonials__dot', dotsWrap).forEach((d, i) => {
      d.classList.toggle('active', i === idx);
    });
  }

  function nextSlide() { goToSlide((currentSlide + 1) % cards.length); }
  function prevSlide() { goToSlide((currentSlide - 1 + cards.length) % cards.length); }

  function startAutoPlay() {
    autoPlayId = setInterval(nextSlide, 5000);
  }
  function stopAutoPlay() { clearInterval(autoPlayId); }

  buildDots();
  startAutoPlay();

  prevBtn?.addEventListener('click', () => { stopAutoPlay(); prevSlide(); startAutoPlay(); });
  nextBtn?.addEventListener('click', () => { stopAutoPlay(); nextSlide(); startAutoPlay(); });

  // Touch / swipe support
  let touchStartX = 0;
  track?.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    stopAutoPlay();
  }, { passive: true });

  track?.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextSlide() : prevSlide();
    }
    startAutoPlay();
  }, { passive: true });

  /* ════════════════════════════════════════════
     7. PACKAGE BUILDER
     ════════════════════════════════════════════ */
  const checkboxes   = $$('.builder__checkbox');
  const summaryList  = $('#builderSummaryList');
  const totalDisplay = $('#builderTotal');

  function updateBuilder() {
    if (!summaryList || !totalDisplay) return;
    let total = 0;
    summaryList.innerHTML = '';

    checkboxes.forEach(cb => {
      if (cb.checked) {
        const price = parseInt(cb.dataset.price, 10);
        const label = cb.dataset.label;
        total += price;

        const li = document.createElement('li');
        li.innerHTML = `<span>${label}</span><span>${formatINR(price)}</span>`;
        summaryList.appendChild(li);
      }
    });

    totalDisplay.textContent = formatINR(total);
  }

  checkboxes.forEach(cb => cb.addEventListener('change', updateBuilder));
  updateBuilder(); // initial render

  /* ════════════════════════════════════════════
     8. CUSTOM QUOTE MODAL
     ════════════════════════════════════════════ */
  const modal         = $('#customQuoteModal');
  const modalOpenBtn  = $('#customQuoteBtn');
  const modalClose    = modal ? $('.modal__close', modal) : null;
  const modalBackdrop = modal ? $('.modal__backdrop', modal) : null;

  function openModal() {
    modal?.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal?.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  modalOpenBtn?.addEventListener('click', openModal);
  modalClose?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hasAttribute('hidden')) closeModal();
  });

  // Custom quote form submission
  $('#customQuoteForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    // Simulate sending
    closeModal();
    showConfirmation();
  });

  /* ════════════════════════════════════════════
     9. CONTACT FORM VALIDATION & SUBMIT
     ════════════════════════════════════════════ */
  const form      = $('#contactForm');
  const confirmEl = $('#formConfirmation');

  function validateField(input, errorEl, message) {
    if (!input.value.trim()) {
      input.classList.add('form-input--error');
      if (errorEl) errorEl.textContent = message;
      return false;
    }
    input.classList.remove('form-input--error');
    if (errorEl) errorEl.textContent = '';
    return true;
  }

  function validateEmail(input, errorEl) {
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
    if (!valid) {
      input.classList.add('form-input--error');
      if (errorEl) errorEl.textContent = 'Please enter a valid email address';
      return false;
    }
    input.classList.remove('form-input--error');
    if (errorEl) errorEl.textContent = '';
    return true;
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameOK  = validateField($('#formName'), $('#formNameError'), 'Name is required');
    const emailOK = validateEmail($('#formEmail'), $('#formEmailError'));
    const phoneOK = validateField($('#formPhone'), $('#formPhoneError'), 'Phone is required');

    if (nameOK && emailOK && phoneOK) {
      // Simulate email forwarding
      const btn = $('#formSubmitBtn');
      btn.textContent = 'Sending…';
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = 'Send Enquiry';
        btn.disabled = false;
        form.reset();
        showConfirmation();
      }, 1200);
    }
  });

  // Real-time validation
  ['#formName', '#formEmail', '#formPhone'].forEach(sel => {
    $(sel)?.addEventListener('blur', function () {
      const errSel = sel + 'Error';
      if (sel === '#formEmail') {
        validateEmail(this, $(errSel));
      } else {
        validateField(this, $(errSel), this.previousElementSibling?.textContent?.replace(' *', '') + ' is required');
      }
    });
  });

  /* ════════════════════════════════════════════
     10. CONFIRMATION OVERLAY
     ════════════════════════════════════════════ */
  function showConfirmation() {
    confirmEl?.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }

  $('#confirmationClose')?.addEventListener('click', () => {
    confirmEl?.setAttribute('hidden', '');
    document.body.style.overflow = '';
  });

  /* ════════════════════════════════════════════
     11. FILE UPLOAD DISPLAY
     ════════════════════════════════════════════ */
  const fileInput   = $('#formUpload');
  const filesOutput = $('#uploadedFiles');

  fileInput?.addEventListener('change', () => {
    if (!filesOutput) return;
    filesOutput.innerHTML = '';
    [...fileInput.files].forEach(f => {
      const tag = document.createElement('span');
      tag.className = 'form-upload__file';
      tag.textContent = f.name;
      filesOutput.appendChild(tag);
    });
  });

  /* ════════════════════════════════════════════
     12. NEWSLETTER FORM
     ════════════════════════════════════════════ */
  $('#newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = e.target.querySelector('input');
    if (input && input.value.trim()) {
      input.value = '';
      showConfirmation();
    }
  });

  /* ════════════════════════════════════════════
     13. SMOOTH SCROLL FOR ANCHOR LINKS
     ════════════════════════════════════════════ */
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const headerH = header ? header.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ════════════════════════════════════════════
     14. LAZY LOAD IMAGES (IntersectionObserver)
     ════════════════════════════════════════════ */
  // Modern browsers handle loading="lazy" natively.
  // This adds a nice fade-in effect for lazy-loaded images.
  const lazyImages = $$('img[loading="lazy"]');
  lazyImages.forEach(img => {
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.5s ease';
    if (img.complete) {
      img.style.opacity = '1';
    } else {
      img.addEventListener('load', () => { img.style.opacity = '1'; });
    }
  });

})();
