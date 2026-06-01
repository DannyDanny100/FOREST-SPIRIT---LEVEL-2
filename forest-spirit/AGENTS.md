# AGENTS.md

Notes for AI coding tools (Copilot, Cursor, Claude, etc.) working on this repo.

---

## What this project is

Browser game. No build system. Open index.html and it runs.

---

## Most important thing: all rendering uses drawImage()

There is NO canvas drawing code for visuals. No `ctx.arc()`, no `ctx.fillRect()` for game graphics. Every tile, plant, and character is drawn with:

```js
ctx.drawImage(IMGS.some_key, c * TILE, r * TILE, 32, 32);
```

The `IMGS` object is populated by `assets.js` which preloads every PNG before the game starts.

Do not add `fillRect` or `arc` calls for game visuals. If you want a new visual element, add a PNG to the assets folder and add it to the ASSET_LIST in `assets.js`.

---

## Load order (do not change)

```
constants.js → rng.js → audio.js → map.js → assets.js → draw.js → game.js
```

---

## Asset naming

| Key in IMGS | File |
|-------------|------|
| ground_dead | assets/map/dead_ground.png |
| ground_alive | assets/map/alive_ground.png |
| dead_tree | assets/dead/tree.png |
| dead_tree2 | assets/dead/tree2.png |
| dead_bush | assets/dead/bush.png |
| dead_flower | assets/dead/flower.png |
| alive_tree | assets/alive/tree.png |
| alive_tree2 | assets/alive/tree2.png |
| alive_bush | assets/alive/bush.png |
| alive_flower | assets/alive/flower.png |
| alive_flower2 | assets/alive/flower2.png |
| flash | assets/alive/restore_flash.png |
| particle | assets/alive/particle.png |
| aura | assets/alive/aura.png |
| ghost | assets/images/ghost.png |

All tiles must be exactly 32×32 pixels. Do not stretch them.

---

## Ghost rendering

The ghost PNG has a black background. We use `globalCompositeOperation = 'screen'` so the black disappears:

```js
ctx.save();
ctx.globalCompositeOperation = 'screen';
ctx.drawImage(IMGS.ghost, px, drawY, TILE, TILE);
ctx.restore();
```

Do not remove this or the ghost will have a black box around it.

---

## Adding a new plant type

1. Create dead and alive PNGs at 32×32
2. Add both to ASSET_LIST in `assets.js`
3. Add a draw function in `draw.js` that uses drawAt()
4. Add the draw call in the tile loop in `game.js`
5. Add placement logic in `map.js`

---

## Things not to change

- `globalCompositeOperation = 'screen'` on ghost — removes black background
- `preloadAssets()` call at bottom of `game.js` — must wrap `gameLoop()`
- All tiles at exactly 32×32 pixels
- Script load order in index.html
