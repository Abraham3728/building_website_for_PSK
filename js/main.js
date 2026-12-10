const portfolio = document.querySelector('#portfolio');

if (portfolio) {
  const filterButtons = portfolio.querySelectorAll('[data-filter]');
  const projectCards = portfolio.querySelectorAll('[data-category]');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedFilter = button.dataset.filter;

      filterButtons.forEach((filterButton) => {
        filterButton.setAttribute(
          'aria-pressed',
          String(filterButton === button),
        );
      });

      projectCards.forEach((card) => {
        const matchesFilter =
          selectedFilter === 'all' ||
          card.dataset.category === selectedFilter;

        card.classList.toggle('hidden', !matchesFilter);
      });
    });
  });

  const lightbox = document.querySelector('#project-lightbox');
  const lightboxImage = lightbox?.querySelector('img');
  const lightboxVideo = lightbox?.querySelector('#lightbox-video');
  const videoFrame = lightboxVideo?.querySelector('iframe');
  const lightboxTitle = lightbox?.querySelector('#lightbox-title');

  const openLightbox = (card, image) => {
    if (!card || !image || !lightbox || !lightboxImage || !lightboxTitle) {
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
      if (videoFrame) {
        videoFrame.removeAttribute('src');
      }

      if (lightboxVideo) {
        lightboxVideo.hidden = true;
      }

      lightboxImage.hidden = false;
      lightboxImage.src = image.currentSrc || image.src;
      lightboxImage.alt = image.alt || title;
    }

    lightbox.showModal();
  };

  portfolio.querySelectorAll('article img').forEach((image) => {
    const title = image.closest('article')?.querySelector('h3')?.textContent.trim();

    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.setAttribute('aria-haspopup', 'dialog');

    if (title) {
      image.setAttribute('aria-label', `View ${title} project`);
    }
  });

  portfolio.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }

    const image = event.target.closest('article img');
    const viewControl = event.target.closest('article details summary');
    const card = event.target.closest('article');

    if (card && (image || viewControl)) {
      if (viewControl) {
        event.preventDefault();
      }

      openLightbox(card, card.querySelector('img'));
    }
  });

  portfolio.addEventListener('keydown', (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }

    const image = event.target.closest('article img');

    if (image && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      openLightbox(image.closest('article'), image);
    }
  });

  lightbox?.querySelector('[data-lightbox-close]')?.addEventListener('click', () => {
    lightbox.close();
  });

  lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });

  lightbox?.addEventListener('close', () => {
    videoFrame?.removeAttribute('src');

    if (lightboxVideo) {
      lightboxVideo.hidden = true;
    }

    if (lightboxImage) {
      lightboxImage.hidden = false;
    }
  });
}

const menuButton = document.querySelector(
  'body > header > button[aria-controls="primary-navigation"]',
);
const primaryNavigation = document.querySelector('#primary-navigation');

if (menuButton && primaryNavigation) {
  const setMenuOpen = (isOpen) => {
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu',
    );
    primaryNavigation.classList.toggle('is-open', isOpen);
  };

  menuButton.addEventListener('click', () => {
    setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  primaryNavigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });
}