/**
 * R-Tech Computer Classes - Main JavaScript
 */

(function () {
  'use strict';

  // Animated network constellation background
  function initNetworkBackground() {
    const canvas = document.getElementById('network-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const colors = ['#4ade80', '#22d3ee', '#f472b6', '#facc15', '#60a5fa', '#a78bfa'];
    let nodes = [];
    let width = 0;
    let height = 0;
    const connectionDist = window.innerWidth < 768 ? 120 : 160;

    function createNodes() {
      const count = window.innerWidth < 768 ? 55 : 95;
      nodes = [];

      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          baseRadius: 1 + Math.random() * 2.5,
          pulse: Math.random() * Math.PI * 2,
          pulseSpeed: 0.015 + Math.random() * 0.025,
          color: colors[Math.floor(Math.random() * colors.length)],
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25
        });
      }
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      createNodes();
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDist) {
            const alpha = (1 - dist / connectionDist) * 0.18;
            ctx.strokeStyle = 'rgba(120, 160, 220, ' + alpha + ')';
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      nodes.forEach(function (node) {
        node.pulse += node.pulseSpeed;
        const scale = 0.4 + (Math.sin(node.pulse) + 1) * 0.6;
        const radius = node.baseRadius * scale;

        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        const glow = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, radius * 5);
        glow.addColorStop(0, node.color);
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.globalAlpha = 0.35;
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius * 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        ctx.fillStyle = node.color;
        ctx.shadowColor = node.color;
        ctx.shadowBlur = 8 * scale;
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener('resize', resize);
  }

  initNetworkBackground();

  // DOM Elements
  const header = document.getElementById('header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav__link');
  const scrollUp = document.getElementById('scroll-up');
  const scrollMiddle = document.getElementById('scroll-middle');
  const scrollDown = document.getElementById('scroll-down');
  const contactForm = document.getElementById('contact-form');

  // Mobile Navigation Toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      const isActive = navMenu.classList.toggle('active');
      navToggle.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', isActive);
      document.body.style.overflow = isActive ? 'hidden' : '';
    });

    // Close menu when clicking a link
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // Header scroll effect
  function handleScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Floating scroll buttons: top / middle / bottom
  function getScrollMax() {
    return Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
  }

  function scrollPageTo(y) {
    window.scrollTo({ top: y, left: 0, behavior: 'smooth' });
  }

  if (scrollUp) {
    scrollUp.addEventListener('click', function () {
      scrollPageTo(0);
    });
  }

  if (scrollMiddle) {
    scrollMiddle.addEventListener('click', function () {
      scrollPageTo(getScrollMax() / 2);
    });
  }

  if (scrollDown) {
    scrollDown.addEventListener('click', function () {
      scrollPageTo(getScrollMax());
    });
  }

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');

  function highlightNavLink() {
    const scrollY = window.scrollY + 100;

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNavLink, { passive: true });

  // Contact form submission
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const course = document.getElementById('course');
      const courseText = course.options[course.selectedIndex].text;
      const message = document.getElementById('message').value.trim();

      const subject = encodeURIComponent('Course Inquiry - ' + courseText);
      const body = encodeURIComponent(
        'Name: ' + name + '\n' +
        'Phone: ' + phone + '\n' +
        'Interested Course: ' + courseText + '\n\n' +
        'Message:\n' + (message || 'No additional message.')
      );

      window.location.href = 'mailto:rtechcomputerclasses2019@gmail.com?subject=' + subject + '&body=' + body;
    });
  }

  // FAQ - close other items when one opens (optional accordion behavior)
  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item && other.open) {
            other.open = false;
          }
        });
      }
    });
  });

  // Animate elements on scroll
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const animateOnScroll = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        animateOnScroll.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll(
    '.why-us__card, .course-card, .training__item, .career-tag, .about__feature'
  ).forEach(function (el) {
    const inZigzag = el.closest('.zigzag');
    el.style.opacity = '0';

    if (!inZigzag) {
      el.classList.add('scroll-fade-up');
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    } else {
      el.style.transition = 'opacity 0.5s ease';
    }

    animateOnScroll.observe(el);
  });

  // Add animate-in styles dynamically
  const style = document.createElement('style');
  style.textContent = '.animate-in { opacity: 1 !important; } .animate-in.scroll-fade-up { transform: translateY(0) !important; }';
  document.head.appendChild(style);

  // Running number counter animation (replays on every scroll into view)
  const counterAnimations = new WeakMap();
  let statsTimeoutIds = [];

  function clearStatsTimeouts() {
    statsTimeoutIds.forEach(clearTimeout);
    statsTimeoutIds = [];
  }

  function resetCounter(element) {
    const frameId = counterAnimations.get(element);
    if (frameId) {
      cancelAnimationFrame(frameId);
      counterAnimations.delete(element);
    }

    const suffix = element.getAttribute('data-suffix') || '';
    element.textContent = '0' + suffix;
    element.classList.remove('counting');
  }

  function animateCounter(element, duration) {
    const target = parseInt(element.getAttribute('data-count'), 10);
    const suffix = element.getAttribute('data-suffix') || '';
    const startTime = performance.now();

    element.classList.add('counting');

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);

      element.textContent = value + suffix;

      if (progress < 1) {
        const frameId = requestAnimationFrame(update);
        counterAnimations.set(element, frameId);
      } else {
        element.textContent = target + suffix;
        element.classList.remove('counting');
        counterAnimations.delete(element);
      }
    }

    const frameId = requestAnimationFrame(update);
    counterAnimations.set(element, frameId);
  }

  function startStatsAnimation(counters) {
    clearStatsTimeouts();

    counters.forEach(function (counter, index) {
      resetCounter(counter);
      const timeoutId = setTimeout(function () {
        animateCounter(counter, 2000);
      }, index * 150);
      statsTimeoutIds.push(timeoutId);
    });
  }

  function stopStatsAnimation(counters) {
    clearStatsTimeouts();
    counters.forEach(resetCounter);
  }

  const heroStats = document.getElementById('hero-stats');

  if (heroStats) {
    const statCounters = heroStats.querySelectorAll('[data-count]');

    const statsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          startStatsAnimation(statCounters);
        } else {
          stopStatsAnimation(statCounters);
        }
      });
    }, { threshold: 0.3 });

    statsObserver.observe(heroStats);
  }

  // Zigzag wave stagger — each tag gets a delay for flowing wave effect
  document.querySelectorAll('.zigzag').forEach(function (container) {
    container.querySelectorAll(':scope > *').forEach(function (el, index) {
      el.style.setProperty('--wave-order', index);
    });
  });
})();
