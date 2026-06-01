// seeded random number generator so level 1 is always the same map
// uses mulberry32 algorithm - found this online, works great
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let currentSeed = 42;
let rng = mulberry32(currentSeed);

function resetRng(newSeed) {
  currentSeed = (newSeed !== undefined)
    ? newSeed
    : (Math.floor(Math.random() * 0xFFFFFF) + 1);
  rng = mulberry32(currentSeed);
}
