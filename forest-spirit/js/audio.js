// ---- SOUNDS ----
// All sounds are from Kenney's free sound pack (CC0 public domain)
// hosted at gamesounds.xyz - free to use in anything, no credit needed
//
// Chime (tile restore):  Kenney Interface Sounds - confirmation_001.ogg
// Button click:          Kenney Interface Sounds - click_001.ogg
// Win fanfare:           Kenney Interface Sounds - maximize_001.ogg

const BASE = "https://gamesounds.xyz/Kenney%27s%20Sound%20Pack/Interface%20Sounds/";

// preload all three sounds once
const sndChime  = new Audio(BASE + "confirmation_001.ogg");
const sndClick  = new Audio(BASE + "click_001.ogg");
const sndWin    = new Audio(BASE + "maximize_001.ogg");

sndChime.volume = 0.5;
sndClick.volume = 0.6;
sndWin.volume   = 0.5;

// play a quick chime when a plant gets restored
// we clone it so rapid restores can overlap without cutting off
function playChime() {
  const s = sndChime.cloneNode();
  s.volume = 0.45;
  s.play().catch(() => {}); // catch needed for browsers that block autoplay
}

// button press whoosh sound
function playClick() {
  const s = sndClick.cloneNode();
  s.volume = 0.55;
  s.play().catch(() => {});
}

// little fanfare when the whole grove is restored
function playWin() {
  const s = sndWin.cloneNode();
  s.volume = 0.5;
  s.play().catch(() => {});
}

// stagger chimes so a big batch doesnt all fire at once and sound bad
let _chimeQueue = [];
let _chimeTimer = false;

function queueChime() {
  _chimeQueue.push(1);
  if (_chimeTimer) return;
  _chimeTimer = true;
  let count = 0;
  const flush = () => {
    if (!_chimeQueue.length) { _chimeTimer = false; return; }
    _chimeQueue.shift();
    if (count < 5) { playChime(); count++; }
    if (_chimeQueue.length) setTimeout(flush, 80);
    else _chimeTimer = false;
  };
  setTimeout(flush, 0);
}
