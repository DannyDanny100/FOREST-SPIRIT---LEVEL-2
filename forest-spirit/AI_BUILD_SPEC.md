# AI_BUILD_SPEC.md

Everything needed to rebuild this game from scratch.

---

## Key rule

Every visual uses `ctx.drawImage()`. No `fillRect`, `arc`, or other canvas drawing commands for game graphics.

---

## File structure

```
index.html
css/style.css
js/constants.js
js/rng.js
js/audio.js
js/map.js
js/assets.js
js/draw.js
js/game.js
assets/map/dead_ground.png
assets/map/alive_ground.png
assets/dead/tree.png
assets/dead/tree2.png
assets/dead/bush.png
assets/dead/flower.png
assets/alive/tree.png
assets/alive/tree2.png
assets/alive/bush.png
assets/alive/flower.png
assets/alive/flower2.png
assets/alive/restore_flash.png
assets/alive/particle.png
assets/alive/aura.png
assets/images/ghost.png
```

---

## Script load order

```
constants.js → rng.js → audio.js → map.js → assets.js → draw.js → game.js
```

---

## Constants

```js
const TILE = 32, COLS = 20, ROWS = 16;
const W = 640, H = 512, RESTORE_RADIUS = 2;
```

---

## Image loading (assets.js)

```js
const IMGS = {};
const ASSET_LIST = [ { key: 'ground_dead', src: 'assets/map/dead_ground.png' }, ... ];

function preloadAssets(onDone) {
  let loaded = 0;
  ASSET_LIST.forEach(({ key, src }) => {
    const img = new Image();
    img.src = src;
    IMGS[key] = img;
    img.onload = () => { if (++loaded === ASSET_LIST.length) onDone(); };
    img.onerror = () => { if (++loaded === ASSET_LIST.length) onDone(); };
  });
}
```

---

## Drawing (draw.js)

All drawing uses drawImage:

```js
function drawAt(img, c, r) {
  ctx.drawImage(img, c * TILE, r * TILE, TILE, TILE);
}

// tree example
function drawTree(c, r, alive, restoreT) {
  drawGround(c, r, alive);
  const img = alive
    ? (tileVars[r][c] > 0.5 ? IMGS.alive_tree : IMGS.alive_tree2)
    : (tileVars[r][c] > 0.5 ? IMGS.dead_tree  : IMGS.dead_tree2);
  drawAt(img, c, r);
  if (restoreT > 0) {
    ctx.save();
    ctx.globalAlpha = restoreT * 0.85;
    drawAt(IMGS.flash, c, r);
    ctx.restore();
  }
}
```

Ghost uses screen blend to remove black background:

```js
ctx.save();
ctx.globalCompositeOperation = 'screen';
ctx.drawImage(IMGS.ghost, px, drawY, TILE, TILE);
ctx.restore();
```

---

## Map (map.js)

```js
let tiles = [], tileVars = [], restored = [];

function generateMap() {
  // fill grid as 'ground'
  // place trees (max 28, spaced 2 tiles apart, clear zone around (2,2))
  // place bushes (80 attempts, 50% chance each)
  // place flowers (8% chance per remaining ground tile)
  // assign tileVars: one rng() float per tile
}
```

---

## Game loop (game.js)

```js
function gameLoop() {
  ctx.fillStyle = '#0a0f0c';
  ctx.fillRect(0, 0, W, H);
  // draw all tiles with drawImage
  // update + draw particles with drawImage
  // draw ghost with drawImage + screen blend
  // check win condition
  requestAnimationFrame(gameLoop);
}

// boot
preloadAssets(() => { gameLoop(); });
```

---

## Restore logic

```js
function tryRestore() {
  for each tile:
    if not ground and not restored:
      dist = sqrt((c-px)^2 + (r-py)^2)
      if dist <= RESTORE_RADIUS:
        restored[r][c] = true
        spawnEffect(c, r)
}
```

---

## Sounds (real files, not synthesized)

```js
const sndChime = new Audio("https://gamesounds.xyz/Kenney%27s%20Sound%20Pack/Interface%20Sounds/confirmation_001.ogg");
// play with .cloneNode() so sounds can overlap
```
