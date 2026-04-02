/* ============================================
   Summit Studios — Main JavaScript
   ============================================ */

(function () {
  'use strict';

  // ---------- Header Scroll Effect ----------
  const header = document.querySelector('.header');
  if (header) {
    let lastScroll = 0;
    window.addEventListener('scroll', function () {
      const current = window.scrollY;
      header.classList.toggle('header--scrolled', current > 20);
      lastScroll = current;
    }, { passive: true });
  }

  // ---------- Mobile Navigation ----------
  const menuBtn = document.querySelector('.header__menu-btn');
  const mobileNav = document.querySelector('.mobile-nav');

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      const isOpen = mobileNav.classList.toggle('active');
      menuBtn.setAttribute('aria-expanded', isOpen);
      menuBtn.innerHTML = isOpen
        ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
        : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.remove('active');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
        document.body.style.overflow = '';
      });
    });
  }

  // ---------- Testimonials Carousel ----------
  // translateX(%) is relative to the track width, not one slide — use (100/n)*index
  (function initTestimonialsCarousel() {
    var track = document.querySelector('.testimonials-track');
    var viewport = document.querySelector('.testimonials-viewport');
    var dots = document.querySelectorAll('.testimonials-dots button');
    if (!track || !viewport || dots.length === 0) return;

    var slides = track.querySelectorAll('.testimonial');
    var n = slides.length;
    if (n === 0) return;

    track.style.width = (n * 100) + '%';
    var slidePct = 100 / n;
    slides.forEach(function (s) {
      s.style.flex = '0 0 ' + slidePct + '%';
      s.style.width = slidePct + '%';
      s.style.maxWidth = slidePct + '%';
    });

    var currentSlide = 0;
    var autoplayTimer;

    function goToSlide(index) {
      currentSlide = ((index % n) + n) % n;
      track.style.transform = 'translateX(-' + (slidePct * currentSlide) + '%)';
      track.style.transition = 'transform 0.5s cubic-bezier(.4,0,.2,1)';
      dots.forEach(function (dot, i) {
        dot.classList.toggle('active', i === currentSlide);
      });
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        goToSlide(i);
        resetAutoplay();
      });
    });

    function startAutoplay() {
      autoplayTimer = setInterval(function () {
        goToSlide(currentSlide + 1);
      }, 5000);
    }

    function resetAutoplay() {
      clearInterval(autoplayTimer);
      startAutoplay();
    }

    var startX = 0;
    var isDragging = false;

    viewport.addEventListener('touchstart', function (e) {
      startX = e.touches[0].clientX;
      isDragging = true;
    }, { passive: true });

    viewport.addEventListener('touchend', function (e) {
      if (!isDragging) return;
      isDragging = false;
      var diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
        resetAutoplay();
      }
    }, { passive: true });

    goToSlide(0);
    startAutoplay();
  })();

  // ---------- Hero canvas (subtle interactive background) ----------
  (function initHeroCanvas() {
    var canvas = document.getElementById('heroCanvas');
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var ctx = canvas.getContext('2d');
    var section = canvas.closest('.hero');
    if (!section || !ctx) return;

    var w = 0;
    var h = 0;
    var rafId = 0;
    var particles = [];
    var i;
    var count = 42;
    var pointer = { x: null, y: null };

    for (i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * 800,
        y: Math.random() * 600,
        r: 1.2 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        phase: Math.random() * Math.PI * 2,
        hue: Math.random() > 0.45 ? 'teal' : 'lime'
      });
    }

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = section.offsetWidth;
      h = section.offsetHeight;
      if (w < 1 || h < 1) return;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    section.addEventListener('mousemove', function (e) {
      var rect = section.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    }, { passive: true });

    section.addEventListener('mouseleave', function () {
      pointer.x = null;
      pointer.y = null;
    }, { passive: true });

    function draw(t) {
      var time = t * 0.00035;
      ctx.clearRect(0, 0, w, h);

      particles.forEach(function (p) {
        p.x += p.vx + Math.sin(time + p.phase) * 0.06;
        p.y += p.vy + Math.cos(time * 0.65 + p.phase) * 0.06;
        if (pointer.x !== null && pointer.y !== null) {
          var gdx = p.x - pointer.x;
          var gdy = p.y - pointer.y;
          var gdist = Math.sqrt(gdx * gdx + gdy * gdy) || 1;
          if (gdist < 160) {
            var push = (1 - gdist / 160) * 0.055;
            p.x += (gdx / gdist) * push;
            p.y += (gdy / gdist) * push;
          }
        }
        if (p.x < -30) p.x = w + 30;
        if (p.x > w + 30) p.x = -30;
        if (p.y < -30) p.y = h + 30;
        if (p.y > h + 30) p.y = -30;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        if (p.hue === 'teal') {
          ctx.fillStyle = 'rgba(8, 145, 178, 0.11)';
        } else {
          ctx.fillStyle = 'rgba(132, 204, 22, 0.09)';
        }
        ctx.fill();
      });

      var maxDist = Math.min(140, Math.max(w, h) * 0.18);
      var a;
      var b;
      var dx;
      var dy;
      var dist;
      var alpha;
      for (i = 0; i < particles.length; i++) {
        for (var j = i + 1; j < particles.length; j++) {
          a = particles[i];
          b = particles[j];
          dx = a.x - b.x;
          dy = a.y - b.y;
          dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            alpha = (1 - dist / maxDist) * 0.07;
            ctx.strokeStyle = 'rgba(8, 145, 178, ' + alpha + ')';
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    }

    function start() {
      resize();
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(start);
    } else {
      start();
    }
  })();

  // ---------- Scroll Animations ----------
  var animateElements = document.querySelectorAll('.animate-in');

  if (animateElements.length > 0 && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    animateElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    animateElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // ---------- Cookie Consent ----------
  var cookieBanner = document.querySelector('.cookie-banner');
  var acceptBtn = document.querySelector('#acceptCookies');
  var manageBtn = document.querySelector('#manageCookies');

  if (cookieBanner) {
    var consent = localStorage.getItem('cookie-consent');

    if (!consent) {
      setTimeout(function () {
        cookieBanner.classList.add('active');
      }, 1500);
    }

    if (acceptBtn) {
      acceptBtn.addEventListener('click', function () {
        localStorage.setItem('cookie-consent', 'accepted');
        cookieBanner.classList.remove('active');
      });
    }

    if (manageBtn) {
      manageBtn.addEventListener('click', function () {
        localStorage.setItem('cookie-consent', 'managed');
        cookieBanner.classList.remove('active');
      });
    }
  }

  // ---------- Contact Form Handling ----------
  var contactForm = document.querySelector('.contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = contactForm.querySelector('.btn');
      var originalText = btn.textContent;

      btn.textContent = 'Sending...';
      btn.disabled = true;

      setTimeout(function () {
        btn.textContent = 'Message Sent ✓';
        btn.style.background = 'linear-gradient(135deg, #059669, #84CC16)';

        setTimeout(function () {
          btn.textContent = originalText;
          btn.style.background = '';
          btn.disabled = false;
          contactForm.reset();
        }, 3000);
      }, 1500);
    });
  }

  // ---------- Smooth Scroll for Anchor Links ----------
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ---------- Counter Animation ----------
  var statNumbers = document.querySelectorAll('.stat__number');

  if (statNumbers.length > 0 && 'IntersectionObserver' in window) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(function (el) {
      counterObserver.observe(el);
    });
  }

  function animateCounter(el) {
    var text = el.textContent.trim();
    var match = text.match(/^([\d.]+)/);
    if (!match) return;

    var target = parseFloat(match[1]);
    var suffix = text.replace(match[1], '');
    var isDecimal = text.includes('.');
    var duration = 2000;
    var start = performance.now();

    function update(now) {
      var elapsed = now - start;
      var progress = Math.min(elapsed / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = isDecimal
        ? (target * eased).toFixed(1)
        : Math.floor(target * eased);

      el.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = text;
      }
    }

    requestAnimationFrame(update);
  }

})();
