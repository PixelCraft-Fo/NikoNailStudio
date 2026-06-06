/* ============================================================
   NIKO NAIL STUDIO — Script principal
   Navbar, meniu mobil, slider, animații, lightbox, filtre
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ----- 1. Navbar — devine opac la scroll ----- */
  const navbar = document.querySelector('.navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  if (navbar) {
    handleNavbarScroll();
    window.addEventListener('scroll', handleNavbarScroll);
  }

  /* ----- 2. Meniu mobil — hamburger (Fix anti-îngheț) ----- */
  // HTML-ul folosește butonul .nav-toggle și DOUĂ grupuri .nav-menu
  // (.nav-left + .nav-right), deci adaptăm logica la structura reală.
  const hamburger = document.querySelector('.nav-toggle');
  const navMenus = document.querySelectorAll('.nav-menu');

  function isMenuOpen() {
    return document.body.classList.contains('menu-open');
  }

  function openMenu() {
    document.body.classList.add('menu-open');
    hamburger.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    document.body.classList.remove('menu-open');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (hamburger && navMenus.length) {
    // Deschide / închide la click pe hamburger
    hamburger.addEventListener('click', function (e) {
      e.stopPropagation();
      if (isMenuOpen()) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Închide la click pe un link din meniu
    navMenus.forEach(function (menu) {
      menu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', closeMenu);
      });
    });

    // Închide la click în afara meniului
    document.addEventListener('click', function (e) {
      if (!isMenuOpen()) return;
      var clickInMenu = Array.prototype.some.call(navMenus, function (menu) {
        return menu.contains(e.target);
      });
      if (!clickInMenu && !hamburger.contains(e.target)) {
        closeMenu();
      }
    });

    // Închide la apăsare ESC
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isMenuOpen()) {
        closeMenu();
      }
    });
  }

  /* ----- 3. Hero slider ----- */
  const slides = document.querySelectorAll('.hero-slider .slide');

  if (slides.length > 0) {
    const dots = document.querySelectorAll('.slider-dots .dot');
    const prevBtn = document.querySelector('.slider-arrow.prev');
    const nextBtn = document.querySelector('.slider-arrow.next');
    let currentSlide = 0;
    let slideTimer;

    function showSlide(index) {
      // Asigură ciclul (wrap-around)
      if (index >= slides.length) index = 0;
      if (index < 0) index = slides.length - 1;

      slides.forEach(function (slide) {
        slide.classList.remove('active');
      });
      dots.forEach(function (dot) {
        dot.classList.remove('active');
      });

      slides[index].classList.add('active');
      if (dots[index]) dots[index].classList.add('active');
      currentSlide = index;
    }

    function nextSlide() {
      showSlide(currentSlide + 1);
    }

    function prevSlide() {
      showSlide(currentSlide - 1);
    }

    function startAutoplay() {
      stopAutoplay();
      slideTimer = setInterval(nextSlide, 5000); // auto-play 5 secunde
    }

    function stopAutoplay() {
      clearInterval(slideTimer);
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        nextSlide();
        startAutoplay();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        prevSlide();
        startAutoplay();
      });
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        showSlide(i);
        startAutoplay();
      });
    });

    showSlide(0);
    startAutoplay();
  }

  /* ----- 4. Animații la scroll (Intersection Observer) ----- */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback: arată tot
    revealElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ----- 5. Numere animate (statistici) ----- */
  const counters = document.querySelectorAll('.stat-number');

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      // Ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = value + suffix;
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target + suffix;
      }
    }

    requestAnimationFrame(update);
  }

  if (counters.length > 0 && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );

    counters.forEach(function (c) {
      counterObserver.observe(c);
    });
  }

  /* ----- 6. Filtre galerie lucrări ----- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workItems = document.querySelectorAll('.work-item');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) {
        b.classList.remove('active');
      });
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      workItems.forEach(function (item) {
        const category = item.getAttribute('data-category');
        if (filter === 'toate' || category === filter) {
          item.classList.remove('hide');
        } else {
          item.classList.add('hide');
        }
      });
    });
  });

  /* ----- 7. Lightbox galerie ----- */
  const lightbox = document.querySelector('.lightbox');

  if (lightbox) {
    const lightboxImg = lightbox.querySelector('img');
    const lbClose = lightbox.querySelector('.lightbox-close');
    const lbPrev = lightbox.querySelector('.lb-prev');
    const lbNext = lightbox.querySelector('.lb-next');

    // Toate imaginile care pot fi deschise în lightbox
    const lbTriggers = document.querySelectorAll('[data-lightbox]');
    let lbCurrent = 0;

    function visibleTriggers() {
      // Doar elementele vizibile (respectă filtrele)
      return Array.prototype.filter.call(lbTriggers, function (t) {
        return !t.classList.contains('hide');
      });
    }

    function openLightbox(index) {
      const list = visibleTriggers();
      lbCurrent = index;
      const src = list[index].getAttribute('data-src');
      lightboxImg.setAttribute('src', src);
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }

    function showLbImage(step) {
      const list = visibleTriggers();
      lbCurrent = (lbCurrent + step + list.length) % list.length;
      const src = list[lbCurrent].getAttribute('data-src');
      lightboxImg.setAttribute('src', src);
    }

    lbTriggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        const list = visibleTriggers();
        const index = Array.prototype.indexOf.call(list, trigger);
        if (index !== -1) openLightbox(index);
      });
    });

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', function () { showLbImage(-1); });
    if (lbNext) lbNext.addEventListener('click', function () { showLbImage(1); });

    // Click pe fundal închide
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    // Navigare cu tastatura
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showLbImage(-1);
      if (e.key === 'ArrowRight') showLbImage(1);
    });
  }

  /* ----- 8. Anul curent în footer ----- */
  const yearEl = document.querySelectorAll('.current-year');
  yearEl.forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

});
