document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  // Mobile Navigation Toggle
  function setNavOpen(isOpen) {
    navToggle.setAttribute('aria-expanded', String(isOpen));
    primaryNav.classList.toggle('open', isOpen);
  }

  navToggle.addEventListener('click', () => {
    const currentlyOpen = navToggle.getAttribute('aria-expanded') === 'true';
    setNavOpen(!currentlyOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      setNavOpen(false);
    });
  });

  document.addEventListener('click', (event) => {
    if (
      primaryNav.classList.contains('open') &&
      !primaryNav.contains(event.target) &&
      !navToggle.contains(event.target)
    ) {
      setNavOpen(false);
    }
  });

  // Sticky Header Shadow & Active Section Highlight
  function updateOnScroll() {
    header.classList.toggle('scrolled', window.scrollY > 12);

    const scrollMarker = window.scrollY + 120;
    let activeId = sections[0]?.id || 'home';

    for (const section of sections) {
      if (section.offsetTop <= scrollMarker) {
        activeId = section.id;
      }
    }

    navLinks.forEach((link) => {
      const targetId = link.getAttribute('href').slice(1);
      link.classList.toggle('active', targetId === activeId);
    });
  }

  window.addEventListener('scroll', updateOnScroll, { passive: true });
  updateOnScroll();

  // Subtle Scroll Reveal Animation
  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // Building Gallery Lightbox
  const galleryCards = Array.from(document.querySelectorAll('.gallery-card'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  const galleryItems = galleryCards.map((card) => {
    const img = card.querySelector('img');
    const captionEl = card.querySelector('.gallery-caption');
    return {
      src: img.getAttribute('src'),
      alt: img.getAttribute('alt') || '',
      caption: captionEl ? captionEl.textContent.trim() : ''
    };
  });

  let currentIndex = 0;
  let lastTrigger = null;

  function renderLightbox(index) {
    currentIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightboxCounter.textContent = `${currentIndex + 1} / ${galleryItems.length}`;
  }

  function openLightbox(index, triggerEl) {
    lastTrigger = triggerEl || null;
    renderLightbox(index);
    lightbox.hidden = false;
    document.body.classList.add('no-scroll');
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove('no-scroll');
    lightboxImg.src = '';
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  galleryCards.forEach((card, index) => {
    card.addEventListener('click', () => openLightbox(index, card));
  });

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', () => renderLightbox(currentIndex - 1));
  nextBtn.addEventListener('click', () => renderLightbox(currentIndex + 1));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return;

    if (event.key === 'Escape') {
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      renderLightbox(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      renderLightbox(currentIndex + 1);
    }
  });
});
