# Forest Spirit — PRD

A simple browser game. Ghost floats around a dead forest healing plants. No enemies, no fail state.

---

## What changed in this version

The big change was moving from code-drawn graphics to real image files. Before, every tree and flower was drawn using canvas commands like `fillRect` and custom loops. Now everything uses `drawImage()` from actual PNG files.

This makes the code easier to read and means you can swap out any visual just by replacing the image file.

---

## How it works

### Grid

20 columns × 16 rows, each tile is 32×32 pixels. Canvas is 640×512.

### Player

Ghost sprite from `assets/images/ghost.png`. Moves one tile per keypress. Spawns at tile (2, 2). Can't leave the grid.

The black background on the sprite disappears because we draw it with `screen` blend mode — black becomes invisible that way.

### Restoring plants

Restore radius is 2 tiles (measured as a straight line, not up/down/left/right). On every move, every unrestored plant within that distance gets healed.

When a tile heals:
- It swaps to its alive image
- A flash overlay image plays on top for about a second
- Particles shoot out from the tile center
- A chime sound plays

### Plant images

Each plant type has a dead image and an alive image. Trees and flowers also have two variants (tree.png / tree2.png, flower.png / flower2.png) — the game picks which one based on each tile's random variation value.

| Tile type | Dead image | Alive images |
|-----------|------------|--------------|
| Tree | dead/tree.png or dead/tree2.png | alive/tree.png or alive/tree2.png |
| Bush | dead/bush.png | alive/bush.png |
| Flower | dead/flower.png | alive/flower.png or alive/flower2.png |

### Image preloading

All images load before the game starts. `assets.js` has a list of every image. It loads them all with `new Image()` and only calls `gameLoop()` once they're all ready. This stops the game from drawing blank squares on slow connections.

### Map generation

Each grove is randomly generated using a seeded random number generator. Level 1 always uses seed 42 so it's the same map every time. Levels 2+ use a random seed.

Generation order: ground → trees (up to 28) → bushes → flowers. There's always a clear zone around spawn.

### Win condition

Checked every frame. When restored count equals total restorable count, show the win overlay and play the win sound.

---

## File list

| File | What it does |
|------|-------------|
| index.html | The page |
| css/style.css | Layout and styles |
| js/constants.js | Grid size, tile size |
| js/rng.js | Seeded random numbers |
| js/audio.js | Sound effects |
| js/map.js | Generates the map |
| js/assets.js | Preloads all PNG images |
| js/draw.js | Draws everything using drawImage |
| js/game.js | Game loop, movement, win check |

---

## Sounds

Kenney CC0 sound pack via gamesounds.xyz:
- Restore: `confirmation_001.ogg`
- Button: `click_001.ogg`
- Win: `maximize_001.ogg`

---

## Things to add later

- Mobile touch controls
- More plant types (mushrooms, vines)
- Different biomes
- Background ambient sound
