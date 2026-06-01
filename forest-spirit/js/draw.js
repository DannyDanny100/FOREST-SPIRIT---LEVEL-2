// ─────────────────────────────────────────────────────────
// draw.js
// Everything visible is drawn with ctx.drawImage() from PNG files.
// The only ctx calls are ctx.clearRect (reset canvas) and
// ctx.save/restore/globalAlpha/globalCompositeOperation (layer control).
// Zero procedural shapes.
// ─────────────────────────────────────────────────────────

const canvas = document.getElementById('canvas');
const ctx    = canvas.getContext('2d');
canvas.width  = W;
canvas.height = H;

// ghost floating bob
let ghostBob    = 0;
let ghostBobDir = 1;

// helper: draw an image at exact tile position (no stretching)
function drawAt(img, c, r) {
  ctx.drawImage(img, c * TILE, r * TILE, TILE, TILE);
}

// helper: draw at pixel position (for effects that aren't grid-snapped)
function drawAtPx(img, x, y, w, h) {
  ctx.drawImage(img, x, y, w, h);
}

// ── GROUND ─────────────────────────────────────────────────────────
// tileVars picks between two ground tile images for variety
function drawGround(c, r, alive) {
  if (alive) {
    const img = tileVars[r][c] > 0.5 ? IMGS.ground_alive : IMGS.ground_alive2;
    drawAt(img, c, r);
  } else {
    const img = tileVars[r][c] > 0.5 ? IMGS.ground_dead : IMGS.ground_dead2;
    drawAt(img, c, r);
  }
}

// ── TREE ───────────────────────────────────────────────────────────
function drawTree(c, r, alive, restoreT) {
  drawGround(c, r, alive);

  const img = alive
    ? (tileVars[r][c] > 0.5 ? IMGS.alive_tree  : IMGS.alive_tree2)
    : (tileVars[r][c] > 0.5 ? IMGS.dead_tree   : IMGS.dead_tree2);
  drawAt(img, c, r);

  if (restoreT > 0) {
    ctx.save();
    ctx.globalAlpha = restoreT * 0.85;
    drawAt(IMGS.flash, c, r);
    ctx.restore();
  }
}

// ── BUSH ───────────────────────────────────────────────────────────
function drawBush(c, r, alive, restoreT) {
  drawGround(c, r, alive);

  const img = alive
    ? (tileVars[r][c] > 0.5 ? IMGS.alive_bush  : IMGS.alive_bush2)
    : (tileVars[r][c] > 0.5 ? IMGS.dead_bush   : IMGS.dead_bush2);
  drawAt(img, c, r);

  if (restoreT > 0) {
    ctx.save();
    ctx.globalAlpha = restoreT * 0.85;
    drawAt(IMGS.flash, c, r);
    ctx.restore();
  }
}

// ── FLOWER ─────────────────────────────────────────────────────────
function drawFlower(c, r, alive, restoreT) {
  drawGround(c, r, alive);

  const img = alive
    ? (tileVars[r][c] > 0.5 ? IMGS.alive_flower : IMGS.alive_flower2)
    : IMGS.dead_flower;
  drawAt(img, c, r);

  if (restoreT > 0) {
    ctx.save();
    ctx.globalAlpha = restoreT * 0.9;
    drawAt(IMGS.flash, c, r);
    ctx.restore();
  }
}

// ── GHOST ──────────────────────────────────────────────────────────
// Draws the aura glow first (restore-radius indicator using the aura image),
// then draws the ghost sprite with screen blend so its black background
// disappears — only the white/green parts of the sprite are visible.
function drawGhost() {
  const px = player.x * TILE;
  const py = player.y * TILE;

  // gentle bob up and down
  ghostBob += 0.05 * ghostBobDir;
  if (ghostBob >  3) ghostBobDir = -1;
  if (ghostBob < -3) ghostBobDir =  1;

  const drawY = py + ghostBob;

  // draw aura tiles in a 5×5 grid centred on the ghost
  // opacity fades with distance to make a soft radial glow
  for (let dr = -2; dr <= 2; dr++) {
    for (let dc = -2; dc <= 2; dc++) {
      const dist = Math.sqrt(dc * dc + dr * dr);
      const alpha = Math.max(0, 0.28 - dist * 0.08);
      if (alpha <= 0) continue;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.drawImage(IMGS.aura, px + dc * TILE, drawY + dr * TILE, TILE, TILE);
      ctx.restore();
    }
  }

  // ghost sprite — screen blend removes the black background
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.drawImage(IMGS.ghost, px, drawY, TILE, TILE);
  ctx.restore();
}

// ── PARTICLE ───────────────────────────────────────────────────────
function drawParticle(p) {
  const size  = Math.round(p.size);
  const alpha = (p.life / p.maxLife) * 0.9;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(IMGS.particle, Math.round(p.x), Math.round(p.y), size, size);
  ctx.restore();
}
