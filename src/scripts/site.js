// Everything that moves on the page: the walking man at the bottom, the stars, and the boat that follows the cursor.
// All three stop when the visitor asks for reduced motion.

const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- the story strip: a man leaves a tower, sails, and lands somewhere with mountains ---------- */

const SEA = '~~-~~~^~~~-~~^~~~~-~~~^~';
const V = 44, L = 204, C = 10, SEA_A = 44, SEA_B = 100;
const PROPS = [
    { x: 16, art: ['  |  ', ' /|\\ ', ' /=\\ ', '/_ _\\'] },
    { x: 83, art: ['    |\\        /|    ', "   /| '.____.' |\\   ", '__/_|__________|_\\__'] },
    { x: 110, art: [' [_] ', '[___]', ' ] [ '] },
    { x: 126, art: ['   /\\  /\\    ', '  /  \\/  \\   ', ' /        \\  ', '/          \\ '] },
    { x: 148, art: [' ^ ', '/^\\', '/^\\', ' | '] },
    { x: 160, art: [' _=_ ', '  |  ', ' |"| ', ' |"| '] },
    { x: 176, art: ['/\\/\\/\\/\\/\\', '|________|'] },
  ];

// Each step is [scroll offset, standing still?]. He pauses once, in front of the city.
const PATH = [];
for (let x = 0; x < L; x++) {
  PATH.push([x, false]);
  if (x + C === 170) for (let k = 0; k < 30; k++) PATH.push([x, true]);
}

function frame(f) {
  const [off, held] = PATH[f % PATH.length];
  const me = (off + C) % L, atSea = me >= SEA_A && me < SEA_B;
  const g = [0, 1, 2, 3, 4].map(() => Array(V).fill(' '));
  for (let c = 0; c < V; c++) {
    const wx = (off + c) % L;
    g[4][c] = wx >= SEA_A - 2 && wx < SEA_B + 2 ? SEA[(wx + f) % SEA.length] : '_';
  }
  for (const p of PROPS) {
    p.art.forEach((line, r) => {
      for (let k = 0; k < line.length; k++) {
        const c = (((p.x + k - off) % L) + L) % L;
        if (c < V && line[k] !== ' ') g[4 - p.art.length + r][c] = line[k];
      }
    });
  }
  const sprite = atSea
    ? { dx: -4, art: ['     |\\', '     |o\\', '  ___|__\\_', '  \\______/'] }
    : { dx: -1, art: [' o ', '/|\\', held || f % 2 ? '/ \\' : ' | '] };
  sprite.art.forEach((line, r) => {
    for (let k = 0; k < line.length; k++) {
      const c = C + sprite.dx + k;
      if ((line[k] !== ' ' || !atSea) && c >= 0 && c < V) g[4 - sprite.art.length + r][c] = line[k];
    }
  });
  return g.map((row) => row.join('')).join('\n');
}

const story = document.getElementById('story');
if (story) {
  // The frame number survives page changes, so the walk continues instead of restarting.
  let f = 0;
  try { f = Number(sessionStorage.getItem('story-frame')) || 0; } catch (e) {}
  story.textContent = frame(f);
  if (!still) {
    setInterval(() => {
      f += 1;
      story.textContent = frame(f);
      try { sessionStorage.setItem('story-frame', String(f)); } catch (e) {}
    }, 170);
  }
}

/* ---------- the sky: shooting stars and small twinkles in the upper part ---------- */

const sky = document.getElementById('sky');
if (sky && !still) {
  const shoot = () => {
    const st = document.createElement('i');
    st.className = 'star';
    st.style.left = Math.round(sky.clientWidth * (0.25 + Math.random() * 0.7)) + 'px';
    st.style.top = Math.round(20 + Math.random() * Math.min(window.innerHeight * 0.3, 260)) + 'px';
    st.style.width = Math.round(80 + Math.random() * 70) + 'px';
    st.addEventListener('animationend', () => st.remove());
    sky.appendChild(st);
    setTimeout(shoot, 3500 + Math.random() * 6500);
  };
  setTimeout(shoot, 1800);

  const twinkle = () => {
    const t = document.createElement('i');
    t.className = 'tw';
    t.textContent = '+·*+'[Math.floor(Math.random() * 4)];
    t.style.left = Math.round(sky.clientWidth * (0.03 + Math.random() * 0.94)) + 'px';
    t.style.top = Math.round(14 + Math.random() * Math.min(window.innerHeight * 0.42, 380)) + 'px';
    t.style.fontSize = Math.round(11 + Math.random() * 9) + 'px';
    t.addEventListener('animationend', () => t.remove());
    sky.appendChild(t);
    setTimeout(twinkle, 500 + Math.random() * 1900);
  };
  setTimeout(twinkle, 600);
}

/* ---------- the skiff: a small boat follows the cursor and leaves a wake ---------- */

const trail = document.getElementById('trail');
if (trail && !still) {
  const GX = 10, GY = 14, live = new Set(), WAVES = '~~~-^~';
  const skiff = document.createElement('pre');
  skiff.id = 'skiff';
  skiff.textContent = '  |\\\n _|_\\_\n \\___/';
  trail.appendChild(skiff);
  let tx = 0, ty = 0, x = 0, y = 0, dir = 1, bob = 0, idle = null, seen = false;

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const r = trail.getBoundingClientRect();
    const nx = e.clientX - r.left, ny = e.clientY - r.top;
    if (!seen) { x = nx; y = ny; seen = true; }
    if (Math.abs(nx - tx) > 2) dir = nx > tx ? 1 : -1;
    tx = nx; ty = ny;
    skiff.style.opacity = '.75';
    clearTimeout(idle);
    idle = setTimeout(() => { skiff.style.opacity = '0'; }, 1800);
  });

  const loop = () => {
    requestAnimationFrame(loop);
    if (!seen) return;
    const px = x, py = y;
    x += (tx - x) * 0.07; y += (ty - y) * 0.07; bob += 0.08;
    const tilt = Math.max(-8, Math.min(8, (x - px) * 1.5));
    skiff.style.transform = `translate(${x - 28}px,${y - 44 + Math.sin(bob) * 2}px) scaleX(${dir}) rotate(${tilt}deg)`;
    if (Math.hypot(x - px, y - py) < 0.35) return;
    const cx = Math.floor((x - dir * 26) / GX), cy = Math.floor((y - 6) / GY), key = cx + '_' + cy;
    if (live.has(key)) return;
    live.add(key);
    const d = document.createElement('span');
    d.className = 'wk';
    d.style.left = cx * GX + 'px'; d.style.top = cy * GY + 'px';
    d.textContent = WAVES[Math.floor(Math.random() * WAVES.length)];
    d.addEventListener('animationend', () => { d.remove(); live.delete(key); });
    trail.appendChild(d);
  };
  loop();
}
