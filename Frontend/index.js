  // ===== Sticky Navbar on Scroll =====
      const nav = document.querySelector('nav');
      window.addEventListener('scroll', () => {
        nav.classList.toggle('sticky', window.scrollY > 50);
      });

      // ===== Active Menu Highlight on Scroll =====
      const sections = document.querySelectorAll("section");
      const navLinks = document.querySelectorAll(".nav-menu a");

      window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach((section) => {
          const sectionTop = section.offsetTop - 100;
          if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
          }
        });

        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
          }
        });
      });


      // ================ Stars =============
  // ================ Stars =============
  (function () {
    const canvas = document.getElementById('page-particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });

    function pxPerMM() {
      const test = document.createElement('div');
      test.style.width = '6mm';
      test.style.position = 'absolute';
      test.style.left = '-9999px';
      document.body.appendChild(test);
      const px = test.getBoundingClientRect().width / 10;
      document.body.removeChild(test);
      return px;
    }

    let dpr = Math.max(window.devicePixelRatio || 1, 1);
    let pxmm = pxPerMM();

    const PARTICLE_COUNT = 150;   // a bit more since full page
    const MIN_SIZE_MM = 0.5;
    const MAX_SIZE_MM = 1.2;
    const MAX_SPEED = 6;
    const TWINKLE_SPEED_MIN = 0.3;
    const TWINKLE_SPEED_MAX = 0.9;

    let particles = [];
    let lastTime = performance.now();

    function resize() {
      dpr = Math.max(window.devicePixelRatio || 1, 1);
      pxmm = pxPerMM();
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function rand(min, max) {
      return Math.random() * (max - min) + min;
    }

    function createParticles() {
      particles = [];
      const width = window.innerWidth;
      const height = window.innerHeight;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const sizeMM = rand(MIN_SIZE_MM, MAX_SIZE_MM);
        const speed = rand(0.05, 0.25) * (MAX_SPEED * pxmm);
        const angle = Math.random() * Math.PI * 2;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: sizeMM * pxmm / 2,
          baseAlpha: rand(0.4, 0.9),
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: rand(TWINKLE_SPEED_MIN, TWINKLE_SPEED_MAX),
          hue: rand(200, 220)
        });
      }
    }

    function update(dt) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      for (const p of particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x < -p.r) p.x = w + p.r;
        if (p.x > w + p.r) p.x = -p.r;
        if (p.y < -p.r) p.y = h + p.r;
        if (p.y > h + p.r) p.y = -p.r;
        p.twinklePhase += dt * p.twinkleSpeed * Math.PI * 2;
        p.alpha = p.baseAlpha * (0.6 + 0.4 * Math.sin(p.twinklePhase) * 0.5 + 0.6);
        p.vx += (Math.random() - 0.5) * 0.02;
        p.vy += (Math.random() - 0.5) * 0.02;
      }
    }

    function draw() {
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        ctx.beginPath();
        ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, ${Math.max(0, Math.min(1, p.alpha))})`;
        ctx.shadowColor = `hsla(${p.hue}, 80%, 60%, ${Math.max(0, Math.min(0.6, p.alpha))})`;
        ctx.shadowBlur = Math.max(1, p.r * 2.5);
        ctx.arc(p.x, p.y, Math.max(0.15, p.r), 0, Math.PI * 2);
        ctx.fill();
        ctx.closePath();

        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${0.4 * p.alpha})`;
        ctx.arc(p.x, p.y, Math.max(0.1, p.r * 0.35), 0, Math.PI * 2);
        ctx.fill();
        ctx.closePath();
      }
    }

    function loop(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      update(dt);
      draw();
      requestAnimationFrame(loop);
    }

    function init() {
      resize();
      createParticles();
      lastTime = performance.now();
      requestAnimationFrame(loop);
    }

    window.addEventListener('resize', () => {
      resize();
      createParticles();
    });

    if (document.readyState === 'complete' || document.readyState === 'interactive') {
      init();
    } else {
      window.addEventListener('DOMContentLoaded', init);
    }

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      particles = [];
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  })();
