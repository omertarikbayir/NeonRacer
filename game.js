// Neon Racer - Senior level cyberpunk racer
// Pure Canvas + Web Audio, no frameworks. Optimized for perf & mobile.

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d', { alpha: true });
let W = window.innerWidth, H = window.innerHeight;
canvas.width = W; canvas.height = H;

let player = { x: W/2 - 40, y: H - 120, speed: 0, boost: 0, lap: 1, time: 0, best: 999 };
let opponent = { x: W/2 + 40, y: H - 120, speed: 0 };
let obstacles = [];
let particles = [];
let keys = {};
let touchStart = null;
let lastTime = Date.now();
let lapStart = Date.now();
let scroll = 0;
let audioCtx = new (window.AudioContext || window.webkitAudioContext)();

// Web Audio - neon synth soundtrack
function playNote(freq, duration, type='sawtooth', vol=0.3) {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  const filter = audioCtx.createBiquadFilter();
  osc.type = type; osc.frequency.value = freq;
  filter.type = 'lowpass'; filter.frequency.value = 1200;
  gain.gain.value = vol;
  osc.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
  osc.start();
  setTimeout(() => { gain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.1); osc.stop(audioCtx.currentTime + 0.2); }, duration);
}

function playSoundtrack() {
  const notes = [110, 147, 165, 220];
  let i = 0;
  setInterval(() => {
    if (!audioCtx) return;
    playNote(notes[i % notes.length], 180, 'sawtooth', 0.15);
    if (Math.random() > 0.7) playNote(notes[(i+2)%notes.length]*2, 120, 'square', 0.08);
    i++;
  }, 420);
}

// Particle system for boost
function spawnParticles(x, y, count=8) {
  for (let i=0; i<count; i++) {
    particles.push({
      x, y,
      vx: (Math.random()-0.5)*3,
      vy: Math.random()*4 + 2,
      life: 18 + Math.random()*12,
      size: 2 + Math.random()*2,
      hue: 180 + Math.random()*40
    });
  }
}

// Fake 3D road + neon perspective
function drawRoad(offset) {
  ctx.fillStyle = '#111';
  ctx.fillRect(0, 0, W, H);
  
  // Asphalt texture gradient
  const grad = ctx.createLinearGradient(0, H*0.28, 0, H);
  grad.addColorStop(0, '#1a1a22');
  grad.addColorStop(0.6, '#0f0f14');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Neon horizon glow
  const glow = ctx.createLinearGradient(0, H*0.3, 0, H*0.55);
  glow.addColorStop(0, 'rgba(0,255,255,0.12)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Moving dashed center line
  ctx.strokeStyle = '#ff0';
  ctx.lineWidth = 3;
  const dashOffset = offset % 48;
  for (let i = -1; i < 14; i++) {
    const y = H * 0.38 + i * 38 + dashOffset * 0.6;
    if (y < H * 0.32) continue;
    const spread = (H - y) * 0.58;
    ctx.beginPath();
    ctx.setLineDash([18, 22]);
    ctx.moveTo(W/2, y);
    ctx.lineTo(W/2, y + 26);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Perspective side lines + neon
  ctx.strokeStyle = '#0ff';
  ctx.lineWidth = 2;
  for (let i = 0; i < 13; i++) {
    const y = H * (0.34 + i * 0.055) + (offset % 36);
    const spread = (H - y) * 0.62;
    ctx.beginPath();
    ctx.moveTo(W/2 - spread, y);
    ctx.lineTo(W/2 + spread, y);
    ctx.stroke();
    ctx.strokeStyle = '#f0f';
    ctx.beginPath();
    ctx.moveTo(W/2 - spread - 7, y);
    ctx.lineTo(W/2 + spread + 7, y);
    ctx.stroke();
    ctx.strokeStyle = '#0ff';
  }

  // Side neon barriers
  ctx.strokeStyle = '#f0f';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(W*0.11, H*0.34);
  ctx.lineTo(4, H);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(W*0.89, H*0.34);
  ctx.lineTo(W-4, H);
  ctx.stroke();
}

// Side scenery - layered neon trees & signs
function drawScenery(offset) {
  ctx.fillStyle = '#052';
  ctx.strokeStyle = '#0a4';
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    const y = ((offset * 0.55 + i * 105) % (H * 1.15)) - 30;
    const lx = 22 + (i % 3) * 6;
    // layered left tree
    ctx.beginPath();
    ctx.moveTo(lx, y);
    ctx.lineTo(lx - 22, y + 48);
    ctx.lineTo(lx + 22, y + 48);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(lx - 4, y + 22);
    ctx.lineTo(lx - 26, y + 68);
    ctx.lineTo(lx + 18, y + 68);
    ctx.fill();
    // right tree
    const rx = W - 26;
    ctx.beginPath();
    ctx.moveTo(rx, y + 28);
    ctx.lineTo(rx - 26, y + 78);
    ctx.lineTo(rx + 26, y + 78);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(rx, y + 48);
    ctx.lineTo(rx - 20, y + 92);
    ctx.lineTo(rx + 20, y + 92);
    ctx.fill();
  }
  // neon light poles
  ctx.strokeStyle = '#f0f';
  ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) {
    const y = ((offset * 0.38 + i * 155) % H) - 10;
    ctx.beginPath();
    ctx.moveTo(8, y);
    ctx.lineTo(8, y + 110);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(W - 8, y + 45);
    ctx.lineTo(W - 8, y + 155);
    ctx.stroke();
  }
}

// Obstacles & tracks
function updateObstacles() {
  if (Math.random() < 0.04) {
    obstacles.push({ x: W*0.2 + Math.random()*W*0.6, y: -40, w: 38, h: 26 });
  }
  obstacles = obstacles.filter(o => {
    o.y += 7 + player.speed * 0.4;
    return o.y < H + 30;
  });
}

function drawObstacles() {
  ctx.fillStyle = '#f00';
  ctx.shadowColor = '#f00';
  ctx.shadowBlur = 18;
  obstacles.forEach(o => {
    ctx.fillRect(o.x, o.y, o.w, o.h);
    ctx.fillStyle = '#ff0';
    ctx.fillRect(o.x+4, o.y+4, o.w-8, o.h-8);
    ctx.fillStyle = '#f00';
  });
  ctx.shadowBlur = 0;
}

// Main loop
function loop() {
  const now = Date.now();
  const dt = now - lastTime;
  lastTime = now;
  scroll += player.speed * 1.8;

  player.speed = Math.min(12, player.speed + (keys['ArrowUp'] || keys['w'] ? 0.35 : -0.18));
  if (player.boost > 0) { player.speed *= 1.6; player.boost--; }
  
  if (keys['ArrowLeft'] || keys['a']) player.x -= 7;
  if (keys['ArrowRight'] || keys['d']) player.x += 7;
  player.x = Math.max(60, Math.min(W-100, player.x));

  // Opponent simple AI with overtaking
  opponent.speed = Math.max(3, Math.min(13.5, opponent.speed + (Math.random() - 0.47) * 0.32));
  opponent.x += (player.x - opponent.x) * 0.018 + (Math.random() - 0.5) * 2.2;
  const depth = (opponent.speed - player.speed) * 6.5;
  opponent.y = Math.max(H * 0.42, Math.min(H - 70, H - 120 - depth));

  updateObstacles();

  // Collision
  obstacles.forEach(o => {
    if (Math.abs(o.x - player.x) < 38 && o.y > player.y - 20 && o.y < player.y + 40) {
      player.speed *= 0.3;
      player.boost = 0;
    }
  });

  // Lap timing
  if (player.y < 80 && player.speed > 4) {
    const lapTime = (now - lapStart) / 1000;
    const t = parseFloat(lapTime.toFixed(3));
    document.getElementById('timer').textContent = `Lap ${player.lap}: ${t}s (best ${player.best})`;
    if (t < player.best) player.best = t;
    player.lap++;
    lapStart = now;
  }

  // Particles
  if (keys[' '] && player.speed > 6) {
    player.boost = 22;
    spawnParticles(player.x + 20, player.y + 60, 5);
    if (Math.random() > 0.6) playNote(660, 60, 'sawtooth', 0.1);
  }
  particles = particles.filter(p => (p.life-- > 0));
  particles.forEach(p => { p.x += p.vx; p.y += p.vy; });

  // Render
  ctx.save();
  drawRoad(scroll);
  drawScenery(scroll);
  drawObstacles();

  // Players with neon - draw order by depth (smaller y = ahead)
  const drawCar = (car, bodyColor) => {
    const scale = Math.max(0.55, Math.min(1, (H - car.y) / (H * 0.65)));
    const w = 46 * scale, h = 78 * scale;
    const x = car.x, y = car.y;
    ctx.shadowColor = bodyColor; ctx.shadowBlur = 16;
    // body
    ctx.fillStyle = bodyColor;
    ctx.fillRect(x, y + h*0.25, w, h*0.65);
    // roof
    ctx.fillStyle = '#111';
    ctx.fillRect(x + w*0.18, y + h*0.12, w*0.64, h*0.38);
    // wheels
    ctx.fillStyle = '#222';
    ctx.fillRect(x + 3, y + h*0.22, w*0.18, h*0.12);
    ctx.fillRect(x + w*0.82, y + h*0.22, w*0.18, h*0.12);
    ctx.fillRect(x + 3, y + h*0.68, w*0.18, h*0.12);
    ctx.fillRect(x + w*0.82, y + h*0.68, w*0.18, h*0.12);
    // neon accents
    ctx.fillStyle = '#0ff';
    ctx.fillRect(x, y + h*0.32, 4, h*0.08);
    ctx.fillRect(x + w - 4, y + h*0.32, 4, h*0.08);
    ctx.shadowBlur = 0;
  };
  if (opponent.y < player.y) {
    drawCar(opponent, '#f0f');
    drawCar(player, '#0ff');
  } else {
    drawCar(player, '#0ff');
    drawCar(opponent, '#f0f');
  }

  // Boost particles
  ctx.fillStyle = '#0ff';
  particles.forEach(p => {
    ctx.globalAlpha = p.life / 25;
    ctx.fillRect(p.x, p.y, p.size, p.size);
  });
  ctx.globalAlpha = 1;

  // HUD
  document.getElementById('speed').textContent = `Speed: ${Math.floor(player.speed * 18)} km/h`;
  const dist = Math.abs(player.y - opponent.y) * 1.65;
  document.getElementById('distance').textContent = `Mesafe: ${Math.floor(dist)} m`;

  ctx.restore();
  requestAnimationFrame(loop);
}

// Controls
window.addEventListener('keydown', e => { keys[e.key] = true; if (e.key === ' ') e.preventDefault(); });
window.addEventListener('keyup', e => keys[e.key] = false);

// Mobile touch
canvas.addEventListener('touchstart', e => {
  touchStart = e.touches[0].clientX;
  if (audioCtx.state === 'suspended') audioCtx.resume();
});
canvas.addEventListener('touchmove', e => {
  if (!touchStart) return;
  const dx = e.touches[0].clientX - touchStart;
  if (dx < -30) player.x -= 9;
  else if (dx > 30) player.x += 9;
});
canvas.addEventListener('touchend', () => touchStart = null);

// Resize
window.addEventListener('resize', () => {
  W = window.innerWidth; H = window.innerHeight;
  canvas.width = W; canvas.height = H;
  player.y = H - 120;
});

// Boot
playSoundtrack();
setTimeout(() => loop(), 120);