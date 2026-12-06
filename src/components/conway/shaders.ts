// Shared analytical topography & custom GLSL shaders for "The Informational Substrate"

/**
 * Analytical multi-octave domain-warped heightfield.
 * Matches GLSL `terrainHeight(vec2 p, float t)` bit-for-bit so raindrop splashes,
 * 3D beacons, contour mesh, and Conway particles share the exact same elevation surface.
 */
export function sampleTerrainHeight(worldX: number, worldZ: number, time: number): number {
  const wx = worldX * 0.055;
  const wz = worldZ * 0.055;

  const warpX =
    Math.sin(wz * 1.3 + time * 0.22) * 0.65 +
    Math.cos(wx * 0.8 - time * 0.17) * 0.45;
  const warpZ =
    Math.cos(wx * 1.1 - time * 0.19) * 0.65 +
    Math.sin(wz * 0.9 + time * 0.25) * 0.45;

  const qx = wx + warpX * 0.45;
  const qz = wz + warpZ * 0.45;

  let h = 0;
  h += Math.sin(qx * 1.2 + qz * 0.8 + time * 0.32) * 1.55;
  h += Math.cos(qx * 0.7 - qz * 1.45 - time * 0.24) * 1.25;
  h += Math.sin(qx * 2.3 - qz * 1.9 + time * 0.48) * 0.55;
  h += Math.cos(qx * 3.1 + qz * 2.7 - time * 0.36) * 0.28;
  return h;
}

const SHARED_TERRAIN_GLSL = /* glsl */ `
float terrainHeight(vec2 p, float t) {
  vec2 w = p * 0.055;
  float warpX = sin(w.y * 1.3 + t * 0.22) * 0.65 + cos(w.x * 0.8 - t * 0.17) * 0.45;
  float warpZ = cos(w.x * 1.1 - t * 0.19) * 0.65 + sin(w.y * 0.9 + t * 0.25) * 0.45;
  vec2 q = w + vec2(warpX, warpZ) * 0.45;

  float h = 0.0;
  h += sin(q.x * 1.2 + q.y * 0.8 + t * 0.32) * 1.55;
  h += cos(q.x * 0.7 - q.y * 1.45 - t * 0.24) * 1.25;
  h += sin(q.x * 2.3 - q.y * 1.9 + t * 0.48) * 0.55;
  h += cos(q.x * 3.1 + q.y * 2.7 - t * 0.36) * 0.28;
  return h;
}

void evalRipples(
  vec2 worldXZ,
  float time,
  vec4 ripples[6],
  out float disp,
  out float glow
) {
  disp = 0.0;
  glow = 0.0;
  for (int i = 0; i < 6; i++) {
    vec4 r = ripples[i];
    if (r.w > 0.001) {
      float age = time - r.z;
      if (age > 0.0 && age < 4.5) {
        float d = length(worldXZ - r.xy);
        float radius = age * 9.5;
        float band = abs(d - radius);
        float env = exp(-band * 0.42) * exp(-age * 0.95) * r.w;
        disp += sin((d - radius) * 2.2) * env * 1.45;
        glow += env * 1.15;
      }
    }
  }
}
`;

export const CONWAY_POINTS_VERTEX_SHADER = /* glsl */ `
attribute vec2 aGridUv;

uniform float uTime;
uniform float uPixelRatio;
uniform float uFieldRadius;
uniform vec2 uSnapOffset;
uniform vec3 uPointerWorld;
uniform vec4 uRipples[6];
uniform sampler2D uStateTex;

varying float vEnergy;
varying float vBirth;
varying float vPhase;
varying float vRippleGlow;
varying float vEdgeFade;
varying float vPointerGlow;
varying float vElevation;

${SHARED_TERRAIN_GLSL}

void main() {
  vec4 state = texture2D(uStateTex, aGridUv);
  float energy = state.r;
  float birth = state.g;
  float phase = state.b;

  vec2 worldXZ = position.xz + uSnapOffset;
  float baseH = terrainHeight(worldXZ, uTime);

  float rippleDisp = 0.0;
  float rippleGlow = 0.0;
  evalRipples(worldXZ, uTime, uRipples, rippleDisp, rippleGlow);

  // Subtle 3D magnetic wake under pointer
  float pointerGlow = 0.0;
  float pointerDisp = 0.0;
  if (uPointerWorld.z > 0.01) {
    float pd = length(worldXZ - uPointerWorld.xy);
    float pInfluence = smoothstep(9.0, 0.0, pd) * uPointerWorld.z;
    pointerGlow = pInfluence;
    pointerDisp = -pInfluence * 1.25 + sin(pd * 1.6 - uTime * 4.0) * pInfluence * 0.25;
  }

  float conwayLift = energy * 1.15 + birth * 0.65;
  float finalY = baseH + rippleDisp + pointerDisp + conwayLift;

  vec3 displaced = vec3(position.x, finalY, position.z);
  vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);

  // Smooth circular horizon fade
  float localDist = length(position.xz);
  float edgeFade = 1.0 - smoothstep(uFieldRadius * 0.56, uFieldRadius * 0.98, localDist);

  // Perspective-attenuated point size scaled cleanly for retina & mobile
  float baseSize = 2.6 + energy * 4.8 + birth * 3.4 + rippleGlow * 3.0 + pointerGlow * 2.2;
  float depthScale = 52.0 / max(8.0, -mvPosition.z);
  gl_PointSize = clamp(baseSize * depthScale * uPixelRatio * (0.35 + 0.65 * edgeFade), 1.0, 42.0);

  gl_Position = projectionMatrix * mvPosition;

  vEnergy = energy;
  vBirth = birth;
  vPhase = phase;
  vRippleGlow = clamp(rippleGlow, 0.0, 1.5);
  vEdgeFade = edgeFade;
  vPointerGlow = pointerGlow;
  vElevation = baseH;
}
`;

export const CONWAY_POINTS_FRAGMENT_SHADER = /* glsl */ `
uniform vec3 uPrimaryColor;
uniform vec3 uSecondaryColor;
uniform float uTime;
uniform float uFlightBoost;

varying float vEnergy;
varying float vBirth;
varying float vPhase;
varying float vRippleGlow;
varying float vEdgeFade;
varying float vPointerGlow;
varying float vElevation;

void main() {
  if (vEdgeFade < 0.01) discard;

  vec2 c = gl_PointCoord - vec2(0.5);
  float r = length(c);
  if (r > 0.5) discard;

  // Soft exponential halo + crisp luminous diamond/orb core
  float halo = exp(-r * r * 14.0);
  float core = smoothstep(0.24, 0.03, r);
  float diamond = smoothstep(0.32, 0.04, abs(c.x) + abs(c.y));

  // Blend primary and secondary domain colors with gentle spectral wave
  float mixFactor = 0.5 + 0.5 * sin(vPhase * 6.28318 + vElevation * 0.45 + uTime * 0.4);
  vec3 activeCol = mix(uPrimaryColor, uSecondaryColor, mixFactor * 0.65);

  // Dormant lattice node tint
  vec3 dormantCol = mix(vec3(0.08, 0.14, 0.17), uPrimaryColor, 0.22);

  float activity = clamp(vEnergy + vRippleGlow * 0.55 + vPointerGlow * 0.45, 0.0, 1.0);
  vec3 color = mix(dormantCol, activeCol, smoothstep(0.02, 0.45, activity));

  // White-hot incandescent burst on fresh cell births & shockwave crests
  float hotCore = (vBirth * 0.85 + vRippleGlow * 0.45) * core;
  color += vec3(0.85, 0.96, 1.0) * hotCore;

  // Slightly boost luminous presence during cinematic flight
  color *= 1.0 + uFlightBoost * 0.25;

  float dormantAlpha = (0.14 + 0.06 * smoothstep(-2.0, 2.5, vElevation)) * core;
  float activeAlpha = (halo * 0.72 + core * 0.55 + diamond * 0.22) * activity;
  float alpha = (dormantAlpha + activeAlpha) * vEdgeFade;

  if (alpha < 0.008) discard;
  gl_FragColor = vec4(color * (0.95 + activity * 0.65), clamp(alpha, 0.0, 0.95));
}
`;

export const CONTOUR_TERRAIN_VERTEX_SHADER = /* glsl */ `
uniform float uTime;
uniform float uFieldRadius;
uniform vec2 uSnapOffset;
uniform vec3 uPointerWorld;
uniform vec4 uRipples[6];
uniform sampler2D uStateTex;

varying float vElevation;
varying float vEnergy;
varying float vRippleGlow;
varying float vEdgeFade;
varying vec2 vWorldXZ;

${SHARED_TERRAIN_GLSL}

void main() {
  vec2 worldXZ = position.xz + uSnapOffset;
  vec4 state = texture2D(uStateTex, uv);
  float energy = state.r;

  float baseH = terrainHeight(worldXZ, uTime);
  float rippleDisp = 0.0;
  float rippleGlow = 0.0;
  evalRipples(worldXZ, uTime, uRipples, rippleDisp, rippleGlow);

  float pointerDisp = 0.0;
  if (uPointerWorld.z > 0.01) {
    float pd = length(worldXZ - uPointerWorld.xy);
    pointerDisp = -smoothstep(9.0, 0.0, pd) * uPointerWorld.z * 1.1;
  }

  float finalY = baseH + rippleDisp + pointerDisp - 0.28 + energy * 0.45;
  vec3 displaced = vec3(position.x, finalY, position.z);

  float localDist = length(position.xz);
  vEdgeFade = 1.0 - smoothstep(uFieldRadius * 0.48, uFieldRadius * 0.96, localDist);
  vElevation = baseH + rippleDisp;
  vEnergy = energy;
  vRippleGlow = clamp(rippleGlow, 0.0, 1.5);
  vWorldXZ = worldXZ;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
}
`;

export const CONTOUR_TERRAIN_FRAGMENT_SHADER = /* glsl */ `
uniform vec3 uPrimaryColor;
uniform vec3 uSecondaryColor;
uniform float uTime;

varying float vElevation;
varying float vEnergy;
varying float vRippleGlow;
varying float vEdgeFade;
varying vec2 vWorldXZ;

void main() {
  if (vEdgeFade < 0.005) discard;

  // Anti-aliased topographic elevation contour lines
  float contourFreq = 1.45;
  float coord = vElevation * contourFreq;
  float fw = max(fwidth(coord), 0.002);
  float lineDist = abs(fract(coord - 0.5) - 0.5) / fw;
  float contourLine = 1.0 - smoothstep(0.0, 1.35, lineDist);

  // Ultra-subtle architectural world coordinate grid
  vec2 gridCoord = vWorldXZ * 0.125;
  vec2 gridFw = max(fwidth(gridCoord), vec2(0.002));
  vec2 gridDist = abs(fract(gridCoord - 0.5) - 0.5) / gridFw;
  float gridLine = 1.0 - smoothstep(0.0, 1.25, min(gridDist.x, gridDist.y));

  float crest = smoothstep(-1.5, 2.8, vElevation);
  vec3 lineColor = mix(uPrimaryColor, uSecondaryColor, crest * 0.55);

  // Subtle ambient obsidian base with luminous contours, ripples, and Conway bleed
  vec3 col = lineColor * (contourLine * (0.19 + crest * 0.16) + gridLine * 0.045);
  col += uPrimaryColor * vEnergy * 0.24;
  col += mix(uPrimaryColor, vec3(0.85, 0.97, 1.0), 0.4) * vRippleGlow * (0.28 + contourLine * 0.35);

  float alpha = (contourLine * 0.28 + gridLine * 0.06 + vEnergy * 0.18 + vRippleGlow * 0.28) * vEdgeFade;
  if (alpha < 0.004) discard;

  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.72));
}
`;

export const RAIN_DROP_VERTEX_SHADER = /* glsl */ `
varying float vHeight;
varying vec3 vColor;

void main() {
  // Normalized height along tapered raindrop geometry (0 = bottom tip, 1 = upper tail)
  vHeight = clamp((position.y + 0.1) / 1.15, 0.0, 1.0);
  #ifdef USE_INSTANCING_COLOR
    vColor = instanceColor;
  #else
    vColor = vec3(0.24, 0.85, 0.69);
  #endif

  #ifdef USE_INSTANCING
    vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  #else
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  #endif
  gl_Position = projectionMatrix * mvPosition;
}
`;

export const RAIN_DROP_FRAGMENT_SHADER = /* glsl */ `
varying float vHeight;
varying vec3 vColor;

void main() {
  // Glowing comet tip fading smoothly up the rain streak tail
  float tipGlow = smoothstep(0.45, 0.0, vHeight);
  float tailFade = pow(1.0 - vHeight, 1.6);
  vec3 col = mix(vColor, vec3(0.92, 0.99, 1.0), tipGlow * 0.65);
  float alpha = tailFade * 0.85;
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col * 1.4, alpha);
}
`;
