  // Custom cursor
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cursor.style.left = mx + 'px'; cursor.style.top = my + 'px'; });
  function animateRing() { rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12; ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; requestAnimationFrame(animateRing); }
  animateRing();
  document.querySelectorAll('a, button, .skill-card, .project-card').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.style.transform = 'translate(-50%,-50%) scale(2)'; ring.style.transform = 'translate(-50%,-50%) scale(1.5)'; ring.style.borderColor = 'var(--accent2)'; });
    el.addEventListener('mouseleave', () => { cursor.style.transform = 'translate(-50%,-50%) scale(1)'; ring.style.transform = 'translate(-50%,-50%) scale(1)'; ring.style.borderColor = 'var(--accent1)'; });
  });

  // Scroll reveal
  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
          // Animate skill bars
          const bar = entry.target.querySelector?.('.skill-bar');
          if (bar) { const level = entry.target.dataset.level || 70; bar.style.width = level + '%'; }
        }, 100);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Stagger reveals in groups
  document.querySelectorAll('.skills-grid .reveal, .projects-grid .reveal').forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 0.1 + 's';
  });

  // Contact form: opens the visitor's email app with the message pre-filled
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value.trim();
    const subject = v('f-subject') || 'Message from your portfolio';
    const body = `Name: ${v('f-name')}\nEmail: ${v('f-email')}\n\n${v('f-message')}`;
    window.location.href = `mailto:fathymostafa10024@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const btn = form.querySelector('.btn-submit');
    btn.textContent = '✓ Opening your email app…';
    setTimeout(() => { btn.textContent = 'Send Message ✦'; }, 3000);
  });

  // Parallax shapes

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    document.querySelector('.shape-1').style.transform = `translateY(${y * 0.15}px)`;
    document.querySelector('.shape-2').style.transform = `translateY(${-y * 0.1}px)`;
  });

  // Active nav
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 200) current = s.getAttribute('id'); });
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.style.color = a.getAttribute('href') === '#' + current ? 'var(--text)' : '';
    });
  });
