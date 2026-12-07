/**
 * Mohamed Saeed — "Calm Control Room" Portfolio Engine
 * Powered by Vite, GSAP, ScrollTrigger & Lenis.
 */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
window.ScrollTrigger = ScrollTrigger;

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Initialize Smooth Scroll with Lenis (if motion is allowed)
  let lenis = null;
  if (!prefersReducedMotion) {
    lenis = initLenis();
    window.lenis = lenis;
  }

  // 2. Page Intro Curtain
  initIntroCurtain(prefersReducedMotion);

  // 3. Top Scroll Progress Bar
  initScrollProgressBar();

  // 4. Live Decorative Network Topology Canvas (Thicker 1.5-2px lines, larger nodes & pulses)
  initTopologyCanvas(prefersReducedMotion);

  // 5. Hero Animations (immediate on page load, not on scroll)
  initHeroMotion(prefersReducedMotion);

  // 6. Unified Scroll-Reveal System (data-reveal, data-stagger, data-reveal-delay)
  initUnifiedScrollReveals(prefersReducedMotion);

  // 7. Section Navigation & Active Spy
  initActiveIndexSpy(lenis);

  // 8. Counters Count-Up in About Section
  initCounters(prefersReducedMotion);

  // 9. Experience Timeline Drawing
  initExperienceTimeline(prefersReducedMotion);

  // 10. Pinned Horizontal Scroll for Projects (Desktop only: 4 projects exact)
  initHorizontalProjects(prefersReducedMotion);

  // 11. Magnetic Buttons Physics
  if (!prefersReducedMotion) {
    initMagneticButtons();
  }

  // 12. Custom Cursor
  if (!prefersReducedMotion) {
    initCustomCursor();
  }

  // 13. Copy to Clipboard & Interactive Placeholders
  initInteractions();

  // 14. Mobile Navigation Drawer
  initMobileNav();

  // 15. Refresh ScrollTrigger after WebFonts load
  if ('fonts' in document) {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  }
  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });
});

/**
 * Smooth Scroll with Lenis synced to GSAP ScrollTrigger
 */
function initLenis() {
  const lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.5
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);
  return lenis;
}

/**
 * Page-load 1-second intro curtain with monogram
 */
function initIntroCurtain(reducedMotion) {
  const curtain = document.querySelector('.intro-curtain');
  const monogram = document.querySelector('.intro-curtain-monogram');
  if (!curtain || !monogram) return;

  if (reducedMotion) {
    curtain.style.display = 'none';
    return;
  }

  const tl = gsap.timeline({
    onComplete: () => {
      curtain.style.display = 'none';
    }
  });

  tl.fromTo(monogram, 
    { scale: 0.85, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.5, ease: 'power3.out', delay: 0.1 }
  )
  .to(curtain, {
    yPercent: -100,
    duration: 0.75,
    ease: 'power3.inOut',
    delay: 0.25
  });
}

/**
 * Scroll Progress Bar
 */
function initScrollProgressBar() {
  const progressBar = document.getElementById('scroll-progress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  }, { passive: true });
}

/**
 * Hero Line-by-Line Split Masked Reveals & Initial Immediate Animation
 * Triggered on page load, not on scroll.
 */
function initHeroMotion(reducedMotion) {
  const lines = document.querySelectorAll('.hero-name-line');
  const fadeElements = document.querySelectorAll('.hero-reveal-init');

  if (reducedMotion) {
    gsap.set(lines, { y: 0 });
    gsap.set(fadeElements, { opacity: 1, y: 0 });
    fadeElements.forEach(el => el.classList.add('is-revealed'));
    return;
  }

  if (lines.length > 0) {
    gsap.fromTo(lines, 
      { yPercent: 110 },
      { yPercent: 0, duration: 1.05, stagger: 0.12, ease: 'power3.out', delay: 0.85 }
    );
  }

  if (fadeElements.length > 0) {
    gsap.fromTo(fadeElements,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.95,
        onComplete: () => {
          fadeElements.forEach(el => {
            el.classList.add('is-revealed');
            el.style.willChange = 'auto';
          });
        }
      }
    );
  }
}

/**
 * Prominent Network Topology Canvas
 * Clear infrastructure aesthetic: thicker 1.75px forest-green lines, larger 7px nodes,
 * visible 8px traveling pulses across the right half.
 * Pauses rendering when scrolled offscreen.
 */
function initTopologyCanvas(reducedMotion) {
  const canvas = document.getElementById('topology-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationFrameId = null;
  let isVisible = true;
  let width = 0;
  let height = 0;

  const nodes = [];
  const links = [];
  const pulses = [];
  const nodeCount = 20;

  function resize() {
    width = canvas.parentElement.offsetWidth;
    height = canvas.parentElement.offsetHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
    createTopology();
  }

  function createTopology() {
    nodes.length = 0;
    links.length = 0;
    pulses.length = 0;

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * (width - 60) + 30,
        y: Math.random() * (height - 60) + 30,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35
      });
    }

    // Connect nodes with proximity
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < 240) {
          links.push({ a: nodes[i], b: nodes[j], dist });
        }
      }
    }

    // Generate traveling telemetry pulses
    if (!reducedMotion) {
      for (let i = 0; i < 8; i++) {
        const randomLink = links[Math.floor(Math.random() * links.length)];
        if (randomLink) {
          pulses.push({
            link: randomLink,
            progress: Math.random(),
            speed: Math.random() * 0.005 + 0.003
          });
        }
      }
    }
  }

  function draw() {
    if (!isVisible) return;
    ctx.clearRect(0, 0, width, height);

    // Thicker 1.75px forest-green lines
    ctx.strokeStyle = 'rgba(31, 63, 43, 0.32)';
    ctx.lineWidth = 1.75;
    for (let i = 0; i < links.length; i++) {
      const { a, b } = links[i];
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }

    // Larger 7px square nodes
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (!reducedMotion) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 20 || n.x > width - 20) n.vx *= -1;
        if (n.y < 20 || n.y > height - 20) n.vy *= -1;
      }

      ctx.fillStyle = 'rgba(31, 63, 43, 0.75)';
      ctx.beginPath();
      ctx.rect(n.x - 3.5, n.y - 3.5, 7, 7);
      ctx.fill();
    }

    // Visible 8px moving pulses
    if (!reducedMotion) {
      ctx.fillStyle = '#1F3F2B';
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        p.progress += p.speed;
        if (p.progress > 1) {
          p.progress = 0;
          p.link = links[Math.floor(Math.random() * links.length)];
        }
        if (p.link) {
          const px = p.link.a.x + (p.link.b.x - p.link.a.x) * p.progress;
          const py = p.link.a.y + (p.link.b.y - p.link.a.y) * p.progress;
          ctx.beginPath();
          ctx.rect(px - 4, py - 4, 8, 8);
          ctx.fill();
        }
      }
      animationFrameId = requestAnimationFrame(draw);
    }
  }

  // Optimize performance: pause canvas when scrolled away
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      isVisible = entry.isIntersecting;
      if (isVisible && !reducedMotion && !animationFrameId) {
        animationFrameId = requestAnimationFrame(draw);
      } else if (!isVisible && animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    });
  }, { threshold: 0.05 });

  observer.observe(canvas);

  window.addEventListener('resize', resize, { passive: true });
  resize();
  if (reducedMotion) {
    draw();
  }
}

/**
 * Unified Scroll-Reveal Engine
 * Single reusable system driven by HTML data-attributes:
 * - data-reveal="up|fade|left|right|scale|mask"
 * - data-reveal-delay="0.1"
 * - data-stagger on parent container
 * Trigger: start: "top 85%", once: true, duration 0.85s (0.65s mobile), ease power3.out.
 * Hardware accelerated with will-change during motion only, then cleared.
 */
function initUnifiedScrollReveals(reducedMotion) {
  if (reducedMotion) return;

  const isMobile = window.innerWidth <= 768;
  const animDuration = isMobile ? 0.65 : 0.85;

  // 1. Stagger Containers
  const staggerContainers = document.querySelectorAll('[data-stagger]');
  staggerContainers.forEach(container => {
    if (container.closest('.projects-horizontal-track')) return;

    const staggerDelay = parseFloat(container.dataset.stagger) || 0.1;
    const directChildren = Array.from(container.children);

    directChildren.forEach(child => {
      child._handledByStagger = true;
    });

    ScrollTrigger.create({
      trigger: container,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        directChildren.forEach((child, idx) => {
          const delay = idx * staggerDelay;
          const type = child.dataset.reveal || 'up';
          child.style.willChange = 'transform, opacity';

          if (type === 'mask') {
            const lines = child.querySelectorAll('.reveal-line');
            gsap.to(lines, {
              yPercent: 0,
              duration: animDuration,
              stagger: 0.08,
              ease: 'power3.out',
              delay,
              onComplete: () => {
                child.classList.add('is-revealed');
                child.style.willChange = 'auto';
              }
            });
          } else {
            const props = {
              opacity: 1,
              duration: animDuration,
              ease: 'power3.out',
              delay,
              onComplete: () => {
                child.classList.add('is-revealed');
                child.style.willChange = 'auto';
              }
            };

            if (type === 'up') props.y = 0;
            else if (type === 'left' || type === 'right') props.x = 0;
            else if (type === 'scale') props.scale = 1;

            gsap.to(child, props);
          }
        });
      }
    });
  });

  // 2. Standalone Elements
  const standaloneEls = Array.from(document.querySelectorAll('[data-reveal]')).filter(el => {
    return !el._handledByStagger && !el.closest('.projects-horizontal-track');
  });

  standaloneEls.forEach(el => {
    const type = el.dataset.reveal || 'up';
    const manualDelay = parseFloat(el.dataset.revealDelay) || 0;
    const metaLine = el.querySelector('.section-meta-line');

    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        el.style.willChange = 'transform, opacity';

        if (type === 'mask') {
          const lines = el.querySelectorAll('.reveal-line');
          gsap.to(lines, {
            yPercent: 0,
            duration: animDuration,
            stagger: 0.1,
            ease: 'power3.out',
            delay: manualDelay,
            onComplete: () => {
              el.classList.add('is-revealed');
              el.style.willChange = 'auto';
            }
          });
        } else {
          const props = {
            opacity: 1,
            duration: animDuration,
            ease: 'power3.out',
            delay: manualDelay,
            onComplete: () => {
              el.classList.add('is-revealed');
              el.style.willChange = 'auto';
            }
          };

          if (type === 'up') props.y = 0;
          else if (type === 'left' || type === 'right') props.x = 0;
          else if (type === 'scale') props.scale = 1;

          gsap.to(el, props);
        }

        // Section header thin hairline drawing
        if (metaLine) {
          gsap.to(metaLine, {
            scaleX: 1,
            duration: animDuration,
            ease: 'power3.out',
            delay: manualDelay + 0.1,
            onComplete: () => {
              metaLine.classList.add('is-revealed');
            }
          });
        }
      }
    });
  });
}

/**
 * Sticky Left Index Active Link Tracking (14px High-Contrast)
 * Continuous 0.3s glide marker tracking active section without jumping.
 */
function initActiveIndexSpy(lenis) {
  const sections = document.querySelectorAll('section[id]');
  const indexLinks = document.querySelectorAll('.side-index-link, .mobile-nav-link');
  const marker = document.querySelector('.side-nav-marker');
  const sideNav = document.querySelector('.side-nav');

  sections.forEach(section => {
    ScrollTrigger.create({
      trigger: section,
      start: 'top 50%',
      end: 'bottom 50%',
      onEnter: () => setActive(section.id),
      onEnterBack: () => setActive(section.id)
    });
  });

  function setActive(id) {
    indexLinks.forEach(link => {
      if (link.getAttribute('href') === `#${id}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    const activeDesktopLink = document.querySelector(`.side-index-link[href="#${id}"]`);
    if (activeDesktopLink && marker && sideNav) {
      const linkRect = activeDesktopLink.getBoundingClientRect();
      const navRect = sideNav.getBoundingClientRect();
      const offset = linkRect.top - navRect.top;
      marker.style.transform = `translateY(${offset}px)`;
      marker.style.height = `${linkRect.height}px`;
      marker.classList.add('is-active');
    } else if (marker && id === 'hero') {
      marker.classList.remove('is-active');
    }
  }

  // Smooth scroll click handler
  indexLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          if (lenis) {
            lenis.scrollTo(targetEl, { offset: 0, duration: 1.2 });
          } else {
            targetEl.scrollIntoView({ behavior: 'smooth' });
          }
          // Close mobile drawer if open
          document.querySelector('.mobile-nav-drawer')?.classList.remove('is-open');
          document.querySelector('.mobile-nav-toggle')?.classList.remove('is-open');
        }
      }
    });
  });
}

/**
 * Counters Count-Up in About Section
 */
function initCounters(reducedMotion) {
  const counters = document.querySelectorAll('.counter-val-animate');
  const stack = document.querySelector('.about-counters-stack');
  if (counters.length === 0 || !stack) return;

  if (reducedMotion) {
    counters.forEach(counter => {
      counter.textContent = counter.getAttribute('data-target');
    });
    return;
  }

  ScrollTrigger.create({
    trigger: stack,
    start: 'top 85%',
    once: true,
    onEnter: () => {
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'), 10);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.6,
          ease: 'power3.out',
          onUpdate: () => {
            counter.textContent = Math.floor(obj.val);
          }
        });
      });
    }
  });
}

/**
 * Experience Timeline Drawing Line Scrub
 */
function initExperienceTimeline(reducedMotion) {
  const progressLine = document.querySelector('.timeline-progress-line');
  const timelineTrack = document.querySelector('.timeline-track-container');

  if (progressLine && timelineTrack && !reducedMotion) {
    gsap.to(progressLine, {
      height: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: timelineTrack,
        start: 'top 70%',
        end: 'bottom 80%',
        scrub: true
      }
    });
  } else if (progressLine) {
    progressLine.style.height = '100%';
  }
}

/**
 * Desktop Pinned Horizontal Scroll for Projects with Panel Entrance Reveals
 * Exactly 4 projects: Zabbix, ESXi Home Lab, Infrastructure Dashboard, Barcode Filter.
 * Pinned on desktop (min-width: 992px), stacked vertically on mobile.
 */
function initHorizontalProjects(reducedMotion) {
  const track = document.querySelector('.projects-horizontal-track');
  const section = document.querySelector('.projects-pinned-section');
  if (!track || !section) return;

  const mm = gsap.matchMedia();
  const panels = Array.from(track.querySelectorAll('.project-panel-full'));

  // Desktop (min-width: 992px): Pinned Horizontal Scroll
  mm.add('(min-width: 992px)', () => {
    if (reducedMotion) {
      panels.forEach(panel => {
        panel.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-revealed'));
      });
      return;
    }

    const getScrollAmount = () => track.scrollWidth - section.clientWidth;

    const horizontalTween = gsap.to(track, {
      x: () => -getScrollAmount(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 1,
        start: 'top top',
        end: () => `+=${getScrollAmount()}`,
        invalidateOnRefresh: true,
        anticipatePin: 1
      }
    });

    // Panel 0 entrance (reveals when project section enters)
    const panel0 = panels[0];
    if (panel0) {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 75%',
        once: true,
        onEnter: () => {
          const header = panel0.querySelector('.project-panel-header');
          const diagram = panel0.querySelector('.project-svg-diagram-wrapper');
          const btn = panel0.querySelector('[data-reveal="up"]:last-child');
          const tl = gsap.timeline({
            onComplete: () => {
              panel0.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-revealed'));
            }
          });
          if (header) tl.to(header, { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' });
          if (diagram) tl.to(diagram, { opacity: 1, scale: 1, duration: 0.85, ease: 'power3.out' }, '-=0.6');
          if (btn) tl.to(btn, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.5');
        }
      });
    }

    // Panels 1, 2, 3 entrance via containerAnimation
    panels.slice(1).forEach(panel => {
      ScrollTrigger.create({
        trigger: panel,
        containerAnimation: horizontalTween,
        start: 'left 75%',
        once: true,
        onEnter: () => {
          const header = panel.querySelector('.project-panel-header');
          const diagram = panel.querySelector('.project-svg-diagram-wrapper');
          const btn = panel.querySelector('[data-reveal="up"]:last-child');
          const tl = gsap.timeline({
            onComplete: () => {
              panel.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-revealed'));
            }
          });
          if (header) tl.to(header, { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' });
          if (diagram) tl.to(diagram, { opacity: 1, scale: 1, duration: 0.85, ease: 'power3.out' }, '-=0.6');
          if (btn) tl.to(btn, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.5');
        }
      });
    });

    return () => {
      horizontalTween.kill();
    };
  });

  // Mobile (max-width: 991px): Clean vertical stack
  mm.add('(max-width: 991px)', () => {
    gsap.set(track, { clearProps: 'all' });
    if (reducedMotion) {
      panels.forEach(panel => {
        panel.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-revealed'));
      });
      return;
    }

    panels.forEach(panel => {
      ScrollTrigger.create({
        trigger: panel,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          const header = panel.querySelector('.project-panel-header');
          const diagram = panel.querySelector('.project-svg-diagram-wrapper');
          const btn = panel.querySelector('[data-reveal="up"]:last-child');
          const tl = gsap.timeline({
            onComplete: () => {
              panel.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-revealed'));
            }
          });
          if (header) tl.to(header, { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' });
          if (diagram) tl.to(diagram, { opacity: 1, scale: 1, duration: 0.65, ease: 'power3.out' }, '-=0.45');
          if (btn) tl.to(btn, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, '-=0.35');
        }
      });
    });
  });
}

/**
 * Magnetic Buttons physics
 */
function initMagneticButtons() {
  const magneticEls = document.querySelectorAll('[data-magnetic]');

  magneticEls.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(el, {
        x: x * 0.25,
        y: y * 0.25,
        duration: 0.3,
        ease: 'power2.out'
      });
    });

    el.addEventListener('mouseleave', () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'power3.out'
      });
    });
  });
}

/**
 * Custom Cursor Tracking
 */
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  if (!cursor) return;

  window.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.12,
      ease: 'power2.out'
    });
  });

  const interactives = document.querySelectorAll('a, button, [role="button"], input, .btn-control, .project-arrow-link');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('is-hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('is-hovering'));
  });
}

/**
 * Copy to Clipboard & Interactive Placeholders
 */
function initInteractions() {
  const emailLink = document.getElementById('copy-email-link');
  const copyFeedback = document.getElementById('email-copy-feedback');

  if (emailLink && copyFeedback) {
    emailLink.addEventListener('click', async (e) => {
      e.preventDefault();
      const email = 'mohamedelkorady94@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        copyFeedback.classList.add('is-shown');
        setTimeout(() => {
          copyFeedback.classList.remove('is-shown');
        }, 2400);
      } catch (err) {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Placeholder button notifications
  const placeholderLinks = document.querySelectorAll('.project-arrow-link');
  placeholderLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const orig = link.innerHTML;
      link.innerHTML = 'REPO LINK COMING SOON';
      setTimeout(() => {
        link.innerHTML = orig;
      }, 2500);
    });
  });
}

/**
 * Mobile Navigation Drawer Toggle
 */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const drawer = document.querySelector('.mobile-nav-drawer');
  if (!toggleBtn || !drawer) return;

  function toggle(open) {
    const isOpen = open !== undefined ? open : !drawer.classList.contains('is-open');
    drawer.classList.toggle('is-open', isOpen);
    toggleBtn.classList.toggle('is-open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  toggleBtn.addEventListener('click', () => toggle());

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      toggle(false);
    }
  });
}
