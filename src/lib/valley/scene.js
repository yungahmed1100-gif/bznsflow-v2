/**
 * Block Valley — the three.js scene. Loaded only through a dynamic import from
 * BlockValley.jsx, after hydration, on devices that can afford it.
 */
import {
  BoxGeometry,
  Color,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three';
import { buildField, stackTargets, PALETTE, FIELD_HALF_WIDTH } from './field.js';
import { blockVertex, blockFragment, groundVertex, groundFragment } from './shaders.js';

const INK = '#1A1A1A';
const PAPER = '#F6EFDF';
const THEME_RATE = 3.5; // per-second ease between night and day

/** Ground and ledger-rule colours for each theme (linear working space). */
const NIGHT = { ground: new Color(INK), rule: new Color(PAPER).multiplyScalar(0.11) };
// How far blocks behind the copy fade into the ground: pale ghosts read as smudges by day.
const QUIET = { night: 0.9, day: 0.985 };
const DAY = { ground: new Color(PAPER), rule: new Color(PAPER).lerp(new Color(INK), 0.14) };
const DRIFT_SPEED = 2.2; // units per second while idle
const SCROLL_TRAVEL = 0.05; // units per scrolled pixel
const EASE = 4; // per-second rate for every eased value

/** Frame-rate independent exponential approach. */
const approach = (from, to, dt, rate = EASE) => from + (to - from) * (1 - Math.exp(-rate * dt));

function blockMesh(blocks, uniforms) {
  const geometry = new InstancedBufferGeometry().copy(new BoxGeometry(1, 1, 1));
  geometry.instanceCount = blocks.length;
  const origin = new Float32Array(blocks.length * 3);
  const size = new Float32Array(blocks.length * 3);
  const colour = new Float32Array(blocks.length * 3);
  const palette = PALETTE.map(p => new Color(p.hex));
  blocks.forEach((b, i) => {
    origin.set([b.x, b.y, b.z], i * 3);
    size.set([b.w, b.h, b.d], i * 3);
    const c = palette[b.colour];
    colour.set([c.r, c.g, c.b], i * 3);
  });
  geometry.setAttribute('aOrigin', new InstancedBufferAttribute(origin, 3));
  geometry.setAttribute('aSize', new InstancedBufferAttribute(size, 3));
  geometry.setAttribute('aColor', new InstancedBufferAttribute(colour, 3));
  const target = new InstancedBufferAttribute(new Float32Array(blocks.length * 4), 4);
  geometry.setAttribute('aTarget', target);

  const material = new ShaderMaterial({ vertexShader: blockVertex, fragmentShader: blockFragment, uniforms });
  const mesh = new Mesh(geometry, material);
  mesh.frustumCulled = false; // positions are computed in the shader
  return { mesh, target };
}

function groundMesh(uniforms) {
  const geometry = new PlaneGeometry(FIELD_HALF_WIDTH * 2.4, 260, 96, 130);
  geometry.translate(0, -110, 0); // mostly ahead of the camera (plane y maps to world z)
  const material = new ShaderMaterial({ vertexShader: groundVertex, fragmentShader: groundFragment, uniforms });
  const mesh = new Mesh(geometry, material);
  mesh.frustumCulled = false;
  return mesh;
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ lite: boolean, theme?: 'dark' | 'light', onReady?: () => void }} options lite = phone budget
 */
export function createValley(canvas, { lite, theme = 'dark', onReady }) {
  const renderer = new WebGLRenderer({ canvas, antialias: !lite, powerPreference: 'high-performance' });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lite ? 1.25 : 1.75));

  const scene = new Scene();
  const camera = new PerspectiveCamera(55, 1, 0.5, 260);
  const blocks = buildField({ density: lite ? 0.17 : 0.42 });

  const shared = {
    uCamX: { value: 0 },
    uCamZ: { value: 0 },
    uInk: { value: new Color(INK) },
    uGround: { value: new Color(INK) },
    uFogNear: { value: 70 },
    uFogFar: { value: 190 },
  };
  const blockUniforms = {
    ...shared,
    uPointer: { value: [9, 9] },
    uPointerOn: { value: 0 },
    uAspect: { value: 1 },
    uOrder: { value: 0 },
    uQuietAxis: { value: [0, 0] },
    uQuietMax: { value: 0.9 },
  };
  const { mesh: blocksMesh, target } = blockMesh(blocks, blockUniforms);
  const rule = { value: new Color() };
  scene.add(groundMesh({ ...shared, uRule: rule }));
  scene.add(blocksMesh);

  const state = {
    drift: 0, // accumulated idle travel
    speed: DRIFT_SPEED,
    scroll: 0,
    scrollEased: 0,
    pointer: { x: 0, y: 0, on: 0 },
    pointerEased: { x: 0, y: 0, on: 0 },
    order: 0,
    ordering: false,
    day: theme === 'light' ? 1 : 0, // 0 night, 1 day
    dayTarget: theme === 'light' ? 1 : 0,
    running: false,
    last: 0,
    frame: 0,
  };
  const look = new Vector3();

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < h ? 68 : 55;
    camera.updateProjectionMatrix();
    blockUniforms.uAspect.value = w / h;
    // Copy sits on the start side on wide screens and along the bottom on phones.
    const rtl = document.documentElement.dir === 'rtl';
    blockUniforms.uQuietAxis.value = w < 769 ? [0, -1] : [rtl ? 1 : -1, 0];
  }

  function paint() {
    shared.uGround.value.copy(NIGHT.ground).lerp(DAY.ground, state.day);
    blockUniforms.uQuietMax.value = QUIET.night + (QUIET.day - QUIET.night) * state.day;
    rule.value.copy(NIGHT.rule).lerp(DAY.rule, state.day);
    renderer.setClearColor(shared.uGround.value, 1);
  }

  function step(dt) {
    state.day = approach(state.day, state.dayTarget, dt, THEME_RATE);
    paint();
    state.speed = approach(state.speed, state.ordering ? 0 : DRIFT_SPEED, dt, 2.5);
    state.drift += state.speed * dt;
    state.scrollEased = approach(state.scrollEased, state.scroll, dt, 6);
    state.order = approach(state.order, state.ordering ? 1 : 0, dt, state.ordering ? 3.2 : 4.5);
    const p = state.pointerEased;
    p.x = approach(p.x, state.pointer.x, dt, 6);
    p.y = approach(p.y, state.pointer.y, dt, 6);
    p.on = approach(p.on, state.pointer.on, dt, 3);

    const z = -(state.drift + state.scrollEased * SCROLL_TRAVEL);
    const x = Math.sin(z * 0.021) * 4;
    camera.position.set(x, 8.6 + Math.sin(z * 0.013), z);
    look.set(x * 0.5 + p.x * 2.2 * p.on, (camera.aspect < 1 ? -9 : 0.6) + p.y * 1.2 * p.on, z - 26);
    camera.lookAt(look);

    shared.uCamX.value = x;
    shared.uCamZ.value = z;
    blockUniforms.uPointer.value = [p.x, p.y];
    blockUniforms.uPointerOn.value = p.on;
    blockUniforms.uOrder.value = state.order;
  }

  function loop(now) {
    if (!state.running) return;
    const dt = Math.min((now - state.last) / 1000 || 0, 0.05);
    state.last = now;
    step(dt);
    renderer.render(scene, camera);
    if (state.frame++ === 1) onReady?.();
    requestAnimationFrame(loop);
  }

  resize();
  paint();

  return {
    start() {
      if (state.running) return;
      state.running = true;
      state.last = performance.now();
      requestAnimationFrame(loop);
    },
    stop() {
      state.running = false;
    },
    resize,
    /** @param {number} px page scroll in pixels */
    setScroll(px) {
      state.scroll = px;
    },
    /** @param {number} x NDC -1..1  @param {number} y NDC -1..1 */
    setPointer(x, y) {
      state.pointer = { x, y, on: 1 };
    },
    clearPointer() {
      state.pointer = { ...state.pointer, on: 0 };
    },
    /** Snap the blocks in view into ledger stacks, or release them. */
    setOrder(on) {
      if (on && !state.ordering) {
        const data = target.array;
        data.fill(0);
        for (const t of stackTargets(blocks, { camX: shared.uCamX.value, camZ: shared.uCamZ.value })) {
          data.set([t.x, t.y, t.z, 1], t.index * 4);
        }
        target.needsUpdate = true;
      }
      state.ordering = on;
    },
    /**
     * Ease to the daylight or night valley. Jump straight there while paused, or
     * when a view transition is revealing the change.
     */
    setTheme(next, { instant = false } = {}) {
      state.dayTarget = next === 'light' ? 1 : 0;
      if (state.running && !instant) return;
      state.day = state.dayTarget;
      step(0);
      renderer.render(scene, camera);
    },
    dispose() {
      state.running = false;
      scene.traverse(obj => {
        obj.geometry?.dispose();
        obj.material?.dispose();
      });
      renderer.dispose();
    },
  };
}
