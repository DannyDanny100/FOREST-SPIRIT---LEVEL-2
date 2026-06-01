// map state
let tiles    = []; // what type each tile is: 'ground', 'tree', 'shrub', 'flower'
let tileVars = []; // random variation value per tile (for visual variety)
let restored = []; // true/false - has this tile been healed by the ghost?

function generateMap() {
  tiles    = [];
  tileVars = [];
  restored = [];

  // start everything as ground
  const grid = Array.from({ length: ROWS }, () => Array(COLS).fill('ground'));

  // place trees first - keep them spaced out so it doesnt look cramped
  const treePlaced = [];
  for (let attempt = 0; attempt < 120; attempt++) {
    const c = 1 + Math.floor(rng() * (COLS - 2));
    const r = 1 + Math.floor(rng() * (ROWS - 2));
    // leave a clear zone around where the ghost spawns (tile 2,2)
    if (Math.abs(c - 2) < 2 && Math.abs(r - 2) < 2) continue;
    // dont stack trees too close together
    let ok = true;
    for (const [tc, tr] of treePlaced) {
      if (Math.abs(tc - c) < 2 && Math.abs(tr - r) < 2) { ok = false; break; }
    }
    if (ok && treePlaced.length < 28) {
      grid[r][c] = 'tree';
      treePlaced.push([c, r]);
    }
  }

  // scatter some shrubs in the gaps
  for (let attempt = 0; attempt < 80; attempt++) {
    const c = 1 + Math.floor(rng() * (COLS - 2));
    const r = 1 + Math.floor(rng() * (ROWS - 2));
    if (grid[r][c] !== 'ground') continue;
    if (Math.abs(c - 2) < 2 && Math.abs(r - 2) < 2) continue;
    if (rng() < 0.5) grid[r][c] = 'shrub';
  }

  // sprinkle flowers on whatever ground is left
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (grid[r][c] === 'ground' && rng() < 0.08) grid[r][c] = 'flower';
    }
  }

  // build the final arrays
  for (let r = 0; r < ROWS; r++) {
    tiles.push([]);
    tileVars.push([]);
    restored.push([]);
    for (let c = 0; c < COLS; c++) {
      tiles[r].push(grid[r][c]);
      tileVars[r].push(rng());
      restored[r].push(false);
    }
  }
}

function getTotalRestorable() {
  let n = 0;
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++)
      if (tiles[r][c] !== 'ground') n++;
  return n;
}

function getRestoredCount() {
  let n = 0;
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++)
      if (tiles[r][c] !== 'ground' && restored[r][c]) n++;
  return n;
}
