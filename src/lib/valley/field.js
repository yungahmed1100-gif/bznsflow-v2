/**
 * Block Valley — the data behind the scene, with no three.js dependency so it
 * stays testable and out of the WebGL chunk's critical path.
 *
 * The field is periodic along z (period FIELD_LENGTH): the shader wraps every
 * block around the camera, so the valley never ends and the terrain height
 * function repeats with the same period.
 */

export const FIELD_LENGTH = 240;
export const FIELD_HALF_WIDTH = 48;
const CELL = 2;
const TAU = Math.PI * 2;

/** Meaning Rule accents plus paper. Weights set how often each appears. */
export const PALETTE = [
  { hex: '#F6EFDF', weight: 0.3 }, // paper
  { hex: '#5C95C6', weight: 0.17 }, // blue — the customer
  { hex: '#51A47B', weight: 0.17 }, // green — Layla, done
  { hex: '#EEB462', weight: 0.12 }, // yellow — in progress
  { hex: '#F28C54', weight: 0.13 }, // orange — the record
  { hex: '#E16B71', weight: 0.11 }, // coral — a problem
];

/** Ground height. Kept identical to `terrainHeight` in shaders.js. */
export function terrainHeight(x, z) {
  const side = x / FIELD_HALF_WIDTH;
  return (
    6 * side * side +
    0.8 * Math.sin((TAU * z * 3) / FIELD_LENGTH) * Math.cos(x * 0.08) +
    0.5 * Math.sin((TAU * z * 5) / FIELD_LENGTH + x * 0.21)
  );
}

/** Small deterministic PRNG so the valley is the same on every visit. */
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickColour(r) {
  let acc = 0;
  for (let i = 0; i < PALETTE.length; i++) {
    acc += PALETTE[i].weight;
    if (r <= acc) return i;
  }
  return 0;
}

/**
 * Lay blocks on a 2-unit grid with a little jitter, so the valley reads as an
 * ordered isometric field rather than noise.
 * @param {{ density: number, seed?: number }} options density = cell occupancy 0..1
 */
export function buildField({ density, seed = 7 }) {
  const rand = mulberry32(seed);
  const cols = Math.floor((FIELD_HALF_WIDTH * 2) / CELL);
  const rows = Math.floor(FIELD_LENGTH / CELL);
  const blocks = [];

  for (let c = 0; c <= cols; c++) {
    for (let r = 0; r < rows; r++) {
      if (rand() > density) continue;
      const x = -FIELD_HALF_WIDTH + c * CELL + (rand() - 0.5) * 0.3;
      const z = r * CELL + (rand() - 0.5) * 0.3;
      const corridor = Math.abs(x) < 3.5;
      const tall = !corridor && rand() < 0.06;
      const w = 0.8 + rand() * 0.6;
      const d = 0.8 + rand() * 0.6;
      const h = corridor ? 0.4 + rand() * 0.8 : tall ? 1.8 + rand() * 1.8 : 0.4 + rand() * 0.8;
      blocks.push({ x, z, y: terrainHeight(x, z) + h / 2, w, h, d, colour: pickColour(rand()) });
    }
  }
  return blocks;
}

const STACK = { cols: 13, rows: 5, xStep: 2.5, zStep: 3.4, zFirst: -15, slab: 0.5, gap: 0.08, maxHeight: 5 };

/**
 * Choose the blocks in front of the camera and give each a slot in a column of
 * flat slabs, columns grouped by colour: scattered inquiries, filed as records.
 * Returns [{ index, x, y, z }] with x and z relative to the camera.
 * @param {Array} blocks buildField() output
 * @param {{ camX: number, camZ: number }} camera
 */
export function stackTargets(blocks, { camX, camZ }) {
  const near = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const rel = wrapRel(b.z - camZ);
    if (rel < -55 || rel > -8 || Math.abs(b.x - camX) > 30) continue;
    near.push(i);
  }
  near.sort((a, b) => blocks[a].colour - blocks[b].colour);

  const targets = [];
  let cursor = 0;
  for (let row = 0; row < STACK.rows && cursor < near.length; row++) {
    for (let col = 0; col < STACK.cols && cursor < near.length; col++) {
      const height = 2 + ((col * 7 + row * 3) % (STACK.maxHeight - 1));
      const x = (col - (STACK.cols - 1) / 2) * STACK.xStep;
      const z = STACK.zFirst - row * STACK.zStep;
      const ground = terrainHeight(camX + x, camZ + z);
      for (let level = 0; level < height && cursor < near.length; level++) {
        targets.push({
          index: near[cursor++],
          x,
          y: ground + STACK.slab / 2 + level * (STACK.slab + STACK.gap),
          z,
        });
      }
    }
  }
  return targets;
}

/** The same wrap the shader applies: keep a block within the window around the camera. */
export function wrapRel(rel) {
  const behind = FIELD_LENGTH * 0.15;
  const m = (((rel + FIELD_LENGTH - behind) % FIELD_LENGTH) + FIELD_LENGTH) % FIELD_LENGTH;
  return m - (FIELD_LENGTH - behind);
}
