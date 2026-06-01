// ─────────────────────────────────────────────────────────
// game.js
// Main game loop, movement, restore logic, win condition.
// All drawing goes through draw.js which uses drawImage().
// ─────────────────────────────────────────────────────────

let player = { x: 2, y: 2 };

let particles      = [];
let restoreEffects = [];

let levelCount = 1;
let tick       = 0;

// ── RESTORE LOGIC ─────────────────────────────────────────
// on every move, scan all tiles and heal any within radius
function tryRestore() {
  const { x, y } = player;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (tiles[r][c] === 'ground') continue;
      if (restored[r][c]) continue;
      const dx = c - x;
      const dy = r - y;
      if (Math.sqrt(dx * dx + dy * dy) <= RESTORE_RADIUS) {
        restored[r][c] = true;
        spawnEffect(c, r);
      }
    }
  }
}

// spawn particles + chime when a tile is healed
function spawnEffect(c, r) {
  restoreEffects.push({ x: c, y: r, life: 60, maxLife: 60 });
  queueChime();

  for (let i = 0; i < 8; i++) {
    const angle = rng() * Math.PI * 2;
    const speed = 0.3 + rng() * 0.8;
    particles.push({
      x:       (c + 0.5) * TILE,
      y:       (r + 0.5) * TILE,
      vx:      Math.cos(angle) * speed * 1.6,
      vy:      Math.sin(angle) * speed * 1.6,
      life:    40 + Math.floor(rng() * 20),
      maxLife: 60,
      size:    3 + rng() * 5,   // size in pixels for drawImage
    });
  }
}

// ── MAIN LOOP ─────────────────────────────────────────────
function gameLoop() {
  // clear canvas with dark background color
  ctx.fillStyle = '#0a0f0c';
  ctx.fillRect(0, 0, W, H);

  // draw every tile on the grid
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const type  = tiles[r][c];
      const alive = restored[r][c];

      // get restore flash strength for this tile (0 = no flash)
      let restoreT = 0;
      for (const eff of restoreEffects) {
        if (eff.x === c && eff.y === r) {
          restoreT = eff.life / eff.maxLife;
          break;
        }
      }

      // plain ground tiles just get the ground image
      if (type === 'ground') {
        drawGround(c, r, true);
        continue;
      }

      // plants - draw ground first, then plant image on top
      if (type === 'tree')   drawTree(c, r, alive, restoreT);
      if (type === 'shrub')  drawBush(c, r, alive, restoreT);
      if (type === 'flower') drawFlower(c, r, alive, restoreT);
    }
  }

  // update particles and draw them
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x  += p.vx;
    p.y  += p.vy;
    p.vy -= 0.02;   // float upward slowly
    p.life--;
    if (p.life <= 0) { particles.splice(i, 1); continue; }
    drawParticle(p);
  }

  // tick down restore flash timers
  for (let i = restoreEffects.length - 1; i >= 0; i--) {
    restoreEffects[i].life--;
    if (restoreEffects[i].life <= 0) restoreEffects.splice(i, 1);
  }

  // draw ghost on top of everything
  drawGhost();

  tick++;
  updateHUD();

  // win check - show overlay if all plants are healed
  const winScreen = document.getElementById('win-screen');
  if (!winScreen.classList.contains('show') &&
      getRestoredCount() === getTotalRestorable() &&
      getTotalRestorable() > 0) {
    document.getElementById('win-title').textContent =
      levelCount === 1 ? 'The Forest Lives' : `Grove ${levelCount} Restored`;
    document.getElementById('win-sub').textContent =
      `All ${getTotalRestorable()} plants restored!`;
    winScreen.classList.add('show');
    playWin();
  }

  requestAnimationFrame(gameLoop);
}

// ── HUD ───────────────────────────────────────────────────
function updateHUD() {
  const total = getTotalRestorable();
  const rest  = getRestoredCount();
  document.getElementById('level-count').textContent    = `Grove ${levelCount}`;
  document.getElementById('restored-count').textContent = `Restored: ${rest}`;
  document.getElementById('total-count').textContent    = `Total: ${total}`;
  document.getElementById('progress-bar').style.width   =
    total > 0 ? `${(rest / total) * 100}%` : '0%';
}

// ── INPUT ─────────────────────────────────────────────────
const DIRS = {
  ArrowUp:    [0, -1], ArrowDown:  [0, 1],
  ArrowLeft:  [-1, 0], ArrowRight: [1, 0],
  w: [0,-1], s: [0,1], a: [-1,0], d: [1,0],
  W: [0,-1], S: [0,1], A: [-1,0], D: [1,0],
};

document.addEventListener('keydown', e => {
  if (!DIRS[e.key]) return;
  e.preventDefault();
  const [dx, dy] = DIRS[e.key];
  const nx = player.x + dx;
  const ny = player.y + dy;
  if (nx >= 0 && nx < COLS && ny >= 0 && ny < ROWS) {
    player.x = nx;
    player.y = ny;
    tryRestore();
  }
});

// ── LEVEL BUTTONS ─────────────────────────────────────────
function nextLevel() {
  playClick();
  document.getElementById('win-screen').classList.remove('show');
  levelCount++;
  resetRng();
  generateMap();
  player         = { x: 2, y: 2 };
  particles      = [];
  restoreEffects = [];
  tryRestore();
}

function restartGame() {
  playClick();
  document.getElementById('win-screen').classList.remove('show');
  levelCount = 1;
  resetRng(42);
  generateMap();
  player         = { x: 2, y: 2 };
  particles      = [];
  restoreEffects = [];
  tryRestore();
}

// ── BOOT ──────────────────────────────────────────────────
// preload all image assets first, then start the game loop
resetRng(42);
generateMap();
tryRestore();

preloadAssets(() => {
  gameLoop();
});
