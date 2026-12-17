// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu
const btn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
btn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});

// Publication filters
document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('is-on'));
    chip.classList.add('is-on');
    const f = chip.dataset.filter;
    document.querySelectorAll('.pub').forEach(p => {
      p.hidden = f !== 'all' && p.dataset.type !== f;
    });
    document.querySelectorAll('h2.year').forEach(h => {
      const list = h.nextElementSibling;
      h.hidden = !list.querySelector('.pub:not([hidden])');
    });
  });
});

// Home hero: a drifting network of points that connects near the cursor
const canvas = document.getElementById('field');
if (canvas) {
  const ctx = canvas.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w, h, pts = [], mouse = { x: -999, y: -999 };

  const color = () => getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();

  function resize() {
    const r = canvas.getBoundingClientRect();
    const dpr = devicePixelRatio || 1;
    w = r.width; h = r.height;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(110, Math.floor(w * h / 12000));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const c = color();
    ctx.fillStyle = c; ctx.strokeStyle = c;
    for (const p of pts) {
      if (!reduce) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      ctx.globalAlpha = .55;
      ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, 6.283); ctx.fill();
    }
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        const near = Math.hypot((a.x + b.x) / 2 - mouse.x, (a.y + b.y) / 2 - mouse.y) < 160;
        const max = near ? 150 : 70;
        if (d < max) {
          ctx.globalAlpha = (1 - d / max) * (near ? .6 : .2);
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    if (!reduce) requestAnimationFrame(draw);
  }

  canvas.parentElement.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    if (reduce) draw();
  });
  addEventListener('resize', () => { resize(); draw(); });
  resize(); draw();
}
