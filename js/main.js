const menuButton = document.querySelector('.menu-button');
const primaryNavigation = document.querySelector('#primary-navigation');
const mobileNavigation = window.matchMedia('(max-width: 768px)');

if (menuButton && primaryNavigation) {
  const setMenuOpen = (isOpen) => {
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu',
    );
    primaryNavigation.classList.toggle('is-open', isOpen && mobileNavigation.matches);
    primaryNavigation.inert = mobileNavigation.matches && !isOpen;
  };

  setMenuOpen(false);

  menuButton.addEventListener('click', () => {
    setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  primaryNavigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  mobileNavigation.addEventListener('change', () => setMenuOpen(false));
}

const lightbox = document.querySelector('#project-lightbox');

if (lightbox) {
  const lightboxImage = lightbox.querySelector('img');
  const lightboxVideo = lightbox.querySelector('#lightbox-video');
  const videoFrame = lightboxVideo?.querySelector('iframe');
  const lightboxTitle = lightbox.querySelector('#lightbox-title');
  const closeButton = lightbox.querySelector('[data-lightbox-close]');

  const clearLightboxPreview = () => {
    videoFrame?.removeAttribute('src');

    if (lightboxVideo) {
      lightboxVideo.hidden = true;
    }

    if (lightboxImage) {
      lightboxImage.hidden = true;
    }
  };

  const closeLightbox = () => {
    if (lightbox.open) {
      lightbox.close();
    }

    clearLightboxPreview();
  };

  const openLightbox = (card) => {
    const image = card.querySelector('.thumbnail-trigger img');

    if (!image || !lightboxImage || !lightboxTitle) {
      return;
    }

    const title = card.querySelector('h3')?.textContent.trim() || 'Project';
    const videoUrl = card.dataset.videoUrl;

    lightboxTitle.textContent = title;

    if (videoUrl && lightboxVideo && videoFrame) {
      lightboxImage.hidden = true;
      lightboxVideo.hidden = false;
      videoFrame.title = `${title} video`;
      videoFrame.src = videoUrl;
    } else {
      videoFrame?.removeAttribute('src');

      if (lightboxVideo) {
        lightboxVideo.hidden = true;
      }

      lightboxImage.hidden = false;
      lightboxImage.src = image.currentSrc || image.src;
      lightboxImage.alt = image.alt || title;
    }

    lightbox.showModal();
    closeButton?.focus();
  };

  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) {
        return;
      }

      const openControl = event.target.closest('[data-project-open]');

      if (!openControl) {
        return;
      }

      if (openControl instanceof HTMLAnchorElement) {
        event.preventDefault();
      }

      openLightbox(card);
    });
  });

  closeButton?.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  lightbox.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox.open) {
      event.preventDefault();
      closeLightbox();
    }
  });

  lightbox.addEventListener('close', clearLightboxPreview);
}

const canReveal = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

if (canReveal && 'IntersectionObserver' in window) {
  const revealTargets = document.querySelectorAll(
    '.software-section, .project-card, .about-section, .contact-section',
  );
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
  );

  revealTargets.forEach((target) => {
    target.classList.add('reveal-ready');
    revealObserver.observe(target);
  });
}

if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const bounds = card.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / bounds.width) * 100;
      const y = ((event.clientY - bounds.top) / bounds.height) * 100;

      card.style.setProperty('--pointer-x', `${x}%`);
      card.style.setProperty('--pointer-y', `${y}%`);
    });

    card.addEventListener('pointerleave', () => {
      card.style.removeProperty('--pointer-x');
      card.style.removeProperty('--pointer-y');
    });
  });
}
