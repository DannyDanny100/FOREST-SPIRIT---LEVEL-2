# Forest Spirit 🌿

A pixel art browser game where you play as a ghost floating through a dead forest. Float near dead trees, shrubs, and flowers to bring them back to life. Restore everything to complete the grove.

No enemies. No timer. Just vibes.

---

## How to play

Open `index.html` in a browser. No install, no npm, no build step.

```bash
git clone https://github.com/your-username/forest-spirit
cd forest-spirit
open index.html
```

**Controls:** Arrow keys or WASD. Each press moves one tile. Get within 2 tiles of dead plants and they bloom.

---

## How the rendering works

Everything on screen is drawn using `ctx.drawImage()` from PNG files. There is no canvas drawing code — no `fillRect`, no `arc`, no custom shapes. Every tile, plant, and the player is a real image file.

```js
// example from draw.js
ctx.drawImage(IMGS.alive_tree, c * TILE, r * TILE, 32, 32);
```

Images are preloaded before the game loop starts using `preloadAssets()` in `assets.js`.

---

## Asset structure

```
assets/
  map/
    dead_ground.png     ← dark ashen ground tile
    alive_ground.png    ← green grassy ground tile
  dead/
    tree.png            ← bare dead tree (variant 1)
    tree2.png           ← bare dead tree (variant 2)
    bush.png            ← dried out shrub
    flower.png          ← wilted flower (all types look same dead)
  alive/
    tree.png            ← leafy tree (variant 1)
    tree2.png           ← leafy tree (variant 2)
    bush.png            ← full green bush
    flower.png          ← pink flower
    flower2.png         ← white/yellow flower
    restore_flash.png   ← green glow overlay on heal
    particle.png        ← sparkle particle dot
    aura.png            ← soft glow tile under ghost
  images/
    ghost.png           ← the player sprite (made in Piskel)
```

All tiles are exactly 32×32 pixels.

---

## File structure

```
forest-spirit/
├── index.html
├── css/style.css
├── js/
│   ├── constants.js   ← tile size, grid size
│   ├── rng.js         ← seeded random numbers
│   ├── audio.js       ← sound effects
│   ├── map.js         ← map generation
│   ├── assets.js      ← preloads all images
│   ├── draw.js        ← draws everything with drawImage()
│   └── game.js        ← game loop, movement, win condition
├── assets/
│   ├── map/
│   ├── dead/
│   ├── alive/
│   └── images/
└── content/lore.md
```

---

## Sounds

From Kenney's free sound pack (CC0) at gamesounds.xyz:
- Restore chime: `confirmation_001.ogg`
- Button click: `click_001.ogg`
- Win: `maximize_001.ogg`

---

## License

MIT.
