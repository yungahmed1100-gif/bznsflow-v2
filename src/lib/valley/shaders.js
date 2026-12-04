/**
 * Block Valley shaders. Plain GLSL strings so the three.js chunk carries no
 * shader-chunk machinery beyond the colour-space conversion it injects itself.
 */
import { FIELD_LENGTH, FIELD_HALF_WIDTH } from './field.js';

const f = n => n.toFixed(1);

// Same function as terrainHeight() in field.js.
const TERRAIN = /* glsl */ `
  float terrainHeight(float x, float z) {
    float side = x / ${f(FIELD_HALF_WIDTH)};
    return 6.0 * side * side
      + 0.8 * sin(6.2831853 * z * 3.0 / ${f(FIELD_LENGTH)}) * cos(x * 0.08)
      + 0.5 * sin(6.2831853 * z * 5.0 / ${f(FIELD_LENGTH)} + x * 0.21);
  }
`;

const FOG = /* glsl */ `
  uniform float uFogNear;
  uniform float uFogFar;
  float fogAmount(float depth) { return smoothstep(uFogNear, uFogFar, depth); }
`;

export const blockVertex = /* glsl */ `
  attribute vec3 aOrigin;
  attribute vec3 aSize;
  attribute vec3 aColor;
  attribute vec4 aTarget;

  uniform float uCamX;
  uniform float uCamZ;
  uniform vec2 uPointer;
  uniform float uPointerOn;
  uniform float uAspect;
  uniform float uOrder;
  uniform vec2 uQuietAxis;

  varying vec3 vColor;
  varying float vQuiet;
  varying vec3 vNormal;
  varying vec2 vUv;
  varying float vGlow;
  varying float vDepth;

  void main() {
    const float L = ${f(FIELD_LENGTH)};
    float behind = L * 0.15;
    float rel = mod(aOrigin.z - uCamZ + L - behind, L) - (L - behind);
    vec3 center = vec3(aOrigin.x, aOrigin.y, uCamZ + rel);

    // Filed into a ledger stack while the visitor holds the call to action.
    float filed = uOrder * aTarget.w;
    center = mix(center, vec3(uCamX + aTarget.x, aTarget.y, uCamZ + aTarget.z), filed);
    vec3 size = mix(aSize, vec3(1.25, 0.5, 1.25), filed);

    // Blocks grow from small to full as they come toward the camera.
    float ahead = -rel;
    float grow = mix(1.0, mix(0.12, 1.0, smoothstep(L * 0.8, L * 0.3, ahead)), 1.0 - filed);

    // The pointer pushes nearby blocks aside and lifts them.
    vec4 viewCenter = viewMatrix * vec4(center, 1.0);
    vec4 clip = projectionMatrix * viewCenter;
    vec2 ndc = clip.xy / clip.w;
    vec2 d = ndc - uPointer;
    d.x *= uAspect;
    float push = exp(-dot(d, d) / 0.03) * uPointerOn * (1.0 - filed * 0.85);
    vec2 dir = normalize(d + vec2(0.0001));

    vec3 world = center + position * size * grow;
    world.y += push * 1.4;
    vec4 mv = viewMatrix * vec4(world, 1.0);
    mv.xy += vec2(dir.x / uAspect, dir.y) * push * (-viewCenter.z) * 0.1;

    // Blocks behind the copy fade into the ground so the words stay legible.
    vQuiet = smoothstep(-0.25, 0.4, dot(ndc, uQuietAxis)) * (1.0 - filed);

    vColor = aColor;
    vNormal = normal;
    vUv = uv;
    vGlow = push;
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

export const blockFragment = /* glsl */ `
  uniform vec3 uInk;
  uniform vec3 uGround;
  uniform float uQuietMax;
  ${FOG}
  varying vec3 vColor;
  varying vec3 vNormal;
  varying vec2 vUv;
  varying float vGlow;
  varying float vDepth;
  varying float vQuiet;

  void main() {
    // Isometric face tones: lit top, two shaded sides.
    float shade = vNormal.y > 0.5 ? 1.0 : (abs(vNormal.x) > 0.5 ? 0.74 : 0.56);
    vec3 base = vColor * shade;
    base = mix(base, vec3(1.0), vGlow * 0.32);

    // Ink edges, a constant pixel width, faded with distance.
    float e = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
    float w = fwidth(e);
    float line = (1.0 - smoothstep(w * 0.7, w * 1.7, e)) * (1.0 - smoothstep(30.0, 110.0, vDepth));
    vec3 c = mix(base, uInk, line * 0.9);

    c = mix(c, uGround, max(fogAmount(vDepth), vQuiet * uQuietMax));
    gl_FragColor = linearToOutputTexel(vec4(c, 1.0));
  }
`;

export const groundVertex = /* glsl */ `
  uniform float uCamZ;
  ${TERRAIN}
  varying vec2 vWorld;
  varying float vDepth;

  void main() {
    // The plane travels with the camera, snapped to the grid so the rules stay put.
    float snapZ = floor(uCamZ / 2.0) * 2.0;
    vec3 p = vec3(position.x, 0.0, position.y + snapZ);
    p.y = terrainHeight(p.x, p.z) - 0.02;
    vWorld = p.xz;
    vec4 mv = viewMatrix * vec4(p, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

export const groundFragment = /* glsl */ `
  uniform vec3 uGround;
  uniform vec3 uRule;
  ${FOG}
  varying vec2 vWorld;
  varying float vDepth;

  void main() {
    // Ledger rules: one line per 2-unit cell.
    vec2 g = abs(fract(vWorld / 2.0 - 0.5) - 0.5) / fwidth(vWorld / 2.0);
    float rule = 1.0 - min(min(g.x, g.y), 1.0);
    vec3 c = mix(uGround, uRule, rule * (1.0 - smoothstep(20.0, 90.0, vDepth)));
    c = mix(c, uGround, fogAmount(vDepth));
    gl_FragColor = linearToOutputTexel(vec4(c, 1.0));
  }
`;
