// ─────────────────────────────────────────────────────────
// assets.js
// Preloads every PNG before the game starts.
// All drawing uses drawImage() - never direct canvas calls.
// ─────────────────────────────────────────────────────────

const IMGS = {};

const ASSET_LIST = [
  // ground - two variants each for variety
  { key: 'ground_dead',    src: 'assets/map/dead_ground.png'     },
  { key: 'ground_dead2',   src: 'assets/map/dead_ground2.png'    },
  { key: 'ground_alive',   src: 'assets/map/alive_ground.png'    },
  { key: 'ground_alive2',  src: 'assets/map/alive_ground2.png'   },

  // dead plant tiles
  { key: 'dead_tree',      src: 'assets/dead/tree.png'           },
  { key: 'dead_tree2',     src: 'assets/dead/tree2.png'          },
  { key: 'dead_bush',      src: 'assets/dead/bush.png'           },
  { key: 'dead_bush2',     src: 'assets/dead/bush2.png'          },
  { key: 'dead_flower',    src: 'assets/dead/flower.png'         },

  // alive plant tiles
  { key: 'alive_tree',     src: 'assets/alive/tree.png'          },
  { key: 'alive_tree2',    src: 'assets/alive/tree2.png'         },
  { key: 'alive_bush',     src: 'assets/alive/bush.png'          },
  { key: 'alive_bush2',    src: 'assets/alive/bush2.png'         },
  { key: 'alive_flower',   src: 'assets/alive/flower.png'        },
  { key: 'alive_flower2',  src: 'assets/alive/flower2.png'       },

  // effects
  { key: 'flash',          src: 'assets/alive/restore_flash.png' },
  { key: 'particle',       src: 'assets/alive/particle.png'      },
  { key: 'aura',           src: 'assets/alive/aura.png'          },

  // player
  { key: 'ghost',          src: 'assets/images/ghost.png'        },
];

// show a loading bar while images are coming in
function preloadAssets(onDone) {
  let loaded = 0;
  const total = ASSET_LIST.length;

  // show the loading screen overlay
  const loadingEl = document.getElementById('loading');
  if (loadingEl) loadingEl.style.display = 'flex';

  ASSET_LIST.forEach(({ key, src }) => {
    const img = new Image();
    img.src   = src;
    IMGS[key] = img;

    const finish = () => {
      loaded++;

      // update loading bar
      const bar = document.getElementById('loading-bar');
      if (bar) bar.style.width = `${(loaded / total) * 100}%`;

      if (loaded === total) {
        // hide loading screen and start the game
        if (loadingEl) loadingEl.style.display = 'none';
        onDone();
      }
    };

    img.onload  = finish;
    img.onerror = () => {
      console.warn('Could not load:', src);
      finish();
    };
  });
}
