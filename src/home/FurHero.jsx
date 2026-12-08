/* eslint-disable react/no-unknown-property -- three.js props (position, intensity, ...) */
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { MeshSurfaceSampler } from 'three/examples/jsm/math/MeshSurfaceSampler.js';
import * as THREE from 'three';
import './FurHero.css';

const MODEL_URL = '/3d%20models/buzziwah-word.glb';
const DRACO_URL = '/draco/';

const IS_MOBILE = typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches;
const REDUCED_MOTION =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Fur look. Lengths are relative to the letter height (1.0).
const FUR = {
  strands: IS_MOBILE ? 70000 : 240000, // shared across all letters by surface area
  segments: 5,
  length: 0.05,
  width: 0.0042,
  // Vertical gradient across the letter (bottom -> top), each strand lightens toward its tip
  bottomColor: '#5b21b6',
  topColor: '#7c3aed',
  tipColor: '#a78bfa',
  baseColor: '#8b5cf6',
  gravity: 0.35,
  clump: 0.85, // 0 = every strand points its own way, 1 = strands lean together in soft locks
};


// Lighting, in camera space (+x right, +y up, +z toward the viewer)
const LIGHTING = {
  // Rembrandt key: high and to the right, ~45° in front
  keyDir: [0.75, 0.6, 0.45],
  keyColor: '#fff4ec',
  keyIntensity: 1.35,
  // Backlight: behind the letter on the left, angled up — rims the left edges
  backDir: [-0.85, 0.35, -0.55],
  backColor: '#e4d9ff',
  backIntensity: 0.75,
  // Fill on the shadow side; low keeps the Rembrandt contrast
  fill: 0.22,
};

// Spring physics. Lower damping = more bounce.
const LETTER_SPRING = { stiffness: 70, damping: 5.5 };
const TILT_SPRING = { stiffness: 55, damping: 5 };
const FUR_SPRING = { stiffness: 90, damping: 7, inertia: 0.018 };
// Word intro: seconds to show the joined word, how long each letter takes to separate, stagger between letters
// Scroll-driven separation. Progress 0..1 is how far the pinned hero has been scrolled.
// Each letter separates over `span` of that progress, starting `stagger` later per step out from the centre;
// `start` keeps the word joined for the first bit of scroll. `smoothing` eases the letters toward the scroll.
const SEPARATE = { start: 0.04, span: 0.5, stagger: 0.05, smoothing: 7 };

// Where each letter of B-U-Z-Z-I-W-A-H flies to: x/y as a fraction of the viewport (0 = centre),
// size as a fraction of the viewport height, and its resting tilt [x, y, z] in radians.
const SCATTER_DESKTOP = [
  { x: -0.38, y: 0.25, size: 0.19, rot: [0.15, 0.35, 0.12] },
  { x: -0.4, y: -0.13, size: 0.16, rot: [-0.2, 0.5, -0.25] },
  { x: -0.22, y: -0.33, size: 0.17, rot: [0.1, 0.2, 0.08] },
  { x: -0.16, y: 0.3, size: 0.1, rot: [0.3, -0.4, -0.2] },
  { x: 0.06, y: 0.34, size: 0.13, rot: [0.1, -0.3, -0.18] },
  { x: 0.36, y: 0.34, size: 0.14, rot: [-0.1, -0.5, 0.1] },
  { x: 0.08, y: -0.35, size: 0.12, rot: [0.9, -0.2, 0.35] },
  { x: 0.37, y: -0.33, size: 0.14, rot: [0.1, -0.35, -0.05] },
];
const SCATTER_MOBILE = [
  { x: -0.3, y: 0.21, size: 0.1, rot: [0.15, 0.35, 0.12] },
  { x: -0.07, y: 0.28, size: 0.08, rot: [-0.2, 0.5, -0.25] },
  { x: 0.14, y: 0.19, size: 0.09, rot: [0.1, 0.2, 0.08] },
  { x: 0.32, y: 0.27, size: 0.07, rot: [0.3, -0.4, -0.2] },
  { x: -0.32, y: -0.27, size: 0.08, rot: [0.1, -0.3, -0.18] },
  { x: -0.1, y: -0.35, size: 0.09, rot: [-0.1, -0.5, 0.1] },
  { x: 0.13, y: -0.26, size: 0.08, rot: [0.9, -0.2, 0.35] },
  { x: 0.32, y: -0.34, size: 0.09, rot: [0.1, -0.35, -0.05] },
];
const MOUSE = { reach: 0.75, push: 3.5, spin: 0.8, squash: 0.6, furParting: 1.2 };

// ---------------------------------------------------------------------------
// Fur strands: one camera-facing ribbon per strand, all drawn in a single instanced call.
// Each strand bends as root + normal*len*t + bend*len*t², where bend = gravity + inertia + mouse.

const furVertexShader = /* glsl */ `
  uniform float uLength;
  uniform float uWidth;
  uniform vec3 uGravity;
  uniform vec3 uLag;
  uniform vec3 uSpin;
  uniform vec3 uRayOrigin;
  uniform vec3 uRayDir;
  uniform float uPush;
  uniform float uPushRadius;

  attribute float aT;
  attribute float aSide;
  attribute vec3 iRoot;
  attribute vec3 iNormal;
  attribute vec2 iRand;
  attribute vec3 iLean;

  varying float vT;
  varying vec3 vTangent;
  varying vec3 vViewPos;
  varying float vShade;
  varying float vHeight;
  varying float vSeed;
  varying vec3 vNormal;
  varying vec2 vLocal;

  void main() {
    vLocal = iRoot.xy;
    vHeight = clamp(iRoot.y + 0.5, 0.0, 1.0);
    vSeed = iRand.y;
    // Each strand leans a little in its own direction, so the fur looks fluffy instead of combed
    vec3 n = normalize(normalize(iNormal) + iLean);
    float len = uLength * (0.65 + 0.7 * iRand.y);
    float flex = 0.6 + 0.8 * iRand.x;

    // Inertia from the letter's motion, plus swing from its spin
    vec3 bend = uGravity + (uLag - cross(uSpin, iRoot)) * flex;

    // Mouse parts the fur: push strands away from the pointer ray
    vec3 toRoot = iRoot - uRayOrigin;
    vec3 away = toRoot - uRayDir * dot(toRoot, uRayDir);
    float dist = length(away);
    float m = uPush * (1.0 - smoothstep(0.0, uPushRadius, dist));
    bend += (away / max(dist, 1e-4)) * m;

    // Keep strands from folding into the surface
    bend -= n * min(dot(bend, n), 0.0) * 0.7;

    vec3 p = iRoot + n * len * aT + bend * len * aT * aT;
    vec3 tangent = normalize(n + 2.0 * bend * aT);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vec3 tView = normalize((modelViewMatrix * vec4(tangent, 0.0)).xyz);
    vec3 side = normalize(cross(tView, normalize(-mv.xyz)));
    float scale = length(modelViewMatrix[0].xyz);
    mv.xyz += side * aSide * uWidth * scale * (1.0 - aT * 0.9) * 0.5;

    // How much the skin under this strand faces the light: darkens holes and inner edges
    vNormal = normalize((modelViewMatrix * vec4(normalize(iNormal), 0.0)).xyz);
    vT = aT;
    vTangent = tView;
    vViewPos = mv.xyz;
    vShade = 0.85 + 0.3 * iRand.x;
    gl_Position = projectionMatrix * mv;
  }
`;

const furFragmentShader = /* glsl */ `
  uniform vec3 uBottomColor;
  uniform vec3 uTopColor;
  uniform vec3 uTipColor;
  uniform vec3 uKeyDir;
  uniform vec3 uKeyColor;
  uniform vec3 uBackDir;
  uniform vec3 uBackColor;
  uniform float uFill;

  varying float vT;
  varying vec3 vTangent;
  varying vec3 vViewPos;
  varying float vShade;
  varying float vHeight;
  varying float vSeed;
  varying vec3 vNormal;
  varying vec2 vLocal;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }

  void main() {
    // Wispy tips: thin strands out toward the end with a dither, so the silhouette looks soft
    float fade = smoothstep(0.55, 1.0, vT);
    if (hash(gl_FragCoord.xy + vSeed * 91.0) < fade * 0.85) discard;

    vec3 T = normalize(vTangent);
    vec3 V = normalize(-vViewPos);
    vec3 N = normalize(vNormal);
    vec3 Lk = normalize(uKeyDir);
    vec3 Lb = normalize(uBackDir);

    vec3 letterColor = mix(uBottomColor, uTopColor, vHeight);
    vec3 base = mix(letterColor, uTipColor, vT * vT * 0.5) * vShade;
    float ao = mix(0.5, 1.0, vT);

    // Key (Rembrandt): high on the right; wrapped falloff across the form, deep shadow side
    float keyForm = smoothstep(-0.15, 0.85, dot(N, Lk));
    // Pool of light toward the key side, falling off across the face into shadow
    float pool = smoothstep(-0.55, 0.45, dot(vLocal, normalize(Lk.xy)));
    keyForm *= mix(0.3, 1.15, pool);
    float TL = dot(T, Lk);
    float keyStrand = sqrt(max(0.0, 1.0 - TL * TL));
    vec3 H = normalize(Lk + V);
    float TH = dot(T, H);
    float spec = pow(sqrt(max(0.0, 1.0 - TH * TH)), 80.0) * keyForm;
    vec3 key = base * uKeyColor * keyForm * (0.55 + 0.45 * keyStrand);

    // Backlight: from behind-left. Lights the silhouette edges facing it and glows through the tips
    float edge = pow(1.0 - saturate(dot(N, V)), 2.2);
    float facing = saturate(dot(normalize(N.xy + 1e-4), normalize(Lb.xy)) * 0.5 + 0.5);
    facing = pow(facing, 3.0);
    float behind = saturate(dot(-V, Lb) * 0.5 + 0.75);
    // Only the outer left edge gets rimmed; inner walls of the B's holes also face left but sit in shadow
    float outerLeft = smoothstep(-0.12, -0.3, vLocal.x);
    float rim = edge * facing * behind * outerLeft;
    // Light from behind also catches the strand tips along the left side of the face
    float leftSide = smoothstep(0.1, -0.45, vLocal.x);
    float glow = (facing * outerLeft + leftSide * 0.15) * vT * vT * 0.3; // light passing through strand tips on the lit side
    vec3 back = uBackColor * (rim * 0.8 + glow) * mix(0.6, 1.0, vT);

    vec3 color = base * uFill * ao + key * ao + back + vec3(spec * 0.08 * vT);

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

// Smooth pseudo-random direction field over the letter: nearby points get similar directions
function clumpDirection(p) {
  const f = 22;
  return new THREE.Vector3(
    Math.sin(p.x * f + Math.sin(p.y * f * 0.7) * 2.1) + Math.sin(p.z * f * 1.3),
    Math.sin(p.y * f * 1.1 + Math.sin(p.z * f * 0.9) * 1.7) * 0.6,
    Math.sin(p.z * f + Math.sin(p.x * f * 1.2) * 1.9) + Math.sin(p.y * f * 0.8)
  ).multiplyScalar(0.5);
}

function buildStrandGeometry(sampleMesh, count, segments) {
  const geometry = new THREE.InstancedBufferGeometry();

  // Base ribbon: (segments + 1) rows of two vertices, t = 0 at the root, 1 at the tip
  const t = [];
  const side = [];
  const index = [];
  for (let i = 0; i <= segments; i++) {
    t.push(i / segments, i / segments);
    side.push(-1, 1);
    if (i < segments) {
      const a = i * 2;
      index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(new Array(t.length * 3).fill(0), 3));
  geometry.setAttribute('aT', new THREE.Float32BufferAttribute(t, 1));
  geometry.setAttribute('aSide', new THREE.Float32BufferAttribute(side, 1));
  geometry.setIndex(index);

  const sampler = new MeshSurfaceSampler(sampleMesh).build();
  const roots = new Float32Array(count * 3);
  const normals = new Float32Array(count * 3);
  const rand = new Float32Array(count * 2);
  const lean = new Float32Array(count * 3);
  const p = new THREE.Vector3();
  const n = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    sampler.sample(p, n);
    p.toArray(roots, i * 3);
    n.normalize().toArray(normals, i * 3);
    rand[i * 2] = Math.random();
    rand[i * 2 + 1] = Math.random();
    // Neighbouring strands share a lean direction (soft locks), plus a little individual jitter
    const lock = clumpDirection(p);
    lean[i * 3] = (lock.x * FUR.clump + (Math.random() * 2 - 1) * (1 - FUR.clump)) * 0.9;
    lean[i * 3 + 1] = (lock.y * FUR.clump + (Math.random() * 2 - 1) * (1 - FUR.clump)) * 0.9 - 0.25;
    lean[i * 3 + 2] = (lock.z * FUR.clump + (Math.random() * 2 - 1) * (1 - FUR.clump)) * 0.9;
  }
  geometry.setAttribute('iRoot', new THREE.InstancedBufferAttribute(roots, 3));
  geometry.setAttribute('iNormal', new THREE.InstancedBufferAttribute(normals, 3));
  geometry.setAttribute('iRand', new THREE.InstancedBufferAttribute(rand, 2));
  geometry.setAttribute('iLean', new THREE.InstancedBufferAttribute(lean, 3));
  geometry.instanceCount = count;
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 2);
  return geometry;
}

// Split the word mesh into letters: each letter is its own connected surface.
// Vertices are welded by position first (Draco splits them at hard edges), then triangles are grouped
// with union-find. Small loose pieces that sit inside a bigger letter's bounds are merged into it.
function splitIntoLetters(geometry) {
  const pos = geometry.attributes.position;
  const nor = geometry.attributes.normal;
  const index = geometry.index ? geometry.index.array : [...Array(pos.count).keys()];

  const keyToId = new Map();
  const vertId = new Int32Array(pos.count);
  for (let i = 0; i < pos.count; i++) {
    const key = `${Math.round(pos.getX(i) * 1e4)},${Math.round(pos.getY(i) * 1e4)},${Math.round(pos.getZ(i) * 1e4)}`;
    if (!keyToId.has(key)) keyToId.set(key, keyToId.size);
    vertId[i] = keyToId.get(key);
  }
  const parent = Int32Array.from({ length: keyToId.size }, (_, i) => i);
  const find = (a) => {
    while (parent[a] !== a) a = parent[a] = parent[parent[a]];
    return a;
  };
  for (let t = 0; t < index.length; t += 3) {
    const a = find(vertId[index[t]]);
    parent[find(vertId[index[t + 1]])] = a;
    parent[find(vertId[index[t + 2]])] = a;
  }

  const groups = new Map();
  for (let t = 0; t < index.length; t += 3) {
    const root = find(vertId[index[t]]);
    if (!groups.has(root)) groups.set(root, { tris: [], box: new THREE.Box3() });
    const g = groups.get(root);
    g.tris.push(t);
    for (let k = 0; k < 3; k++) g.box.expandByPoint(new THREE.Vector3().fromBufferAttribute(pos, index[t + k]));
  }

  // Merge pieces enclosed by a bigger piece (e.g. separate inner walls of B / A holes)
  let parts = [...groups.values()].sort((a, b) => b.box.getSize(new THREE.Vector3()).x - a.box.getSize(new THREE.Vector3()).x);
  const letters = [];
  for (const part of parts) {
    const host = letters.find((l) =>
      part.box.min.x >= l.box.min.x - 1e-3 && part.box.max.x <= l.box.max.x + 1e-3 &&
      part.box.min.y >= l.box.min.y - 1e-3 && part.box.max.y <= l.box.max.y + 1e-3);
    if (host) {
      host.tris.push(...part.tris);
      host.box.union(part.box);
    } else {
      letters.push(part);
    }
  }
  letters.sort((a, b) => a.box.getCenter(new THREE.Vector3()).x - b.box.getCenter(new THREE.Vector3()).x);

  return letters.map(({ tris, box }) => {
    const positions = new Float32Array(tris.length * 9);
    const normals = new Float32Array(tris.length * 9);
    tris.forEach((t, i) => {
      for (let k = 0; k < 3; k++) {
        const v = index[t + k];
        positions.set([pos.getX(v), pos.getY(v), pos.getZ(v)], i * 9 + k * 3);
        normals.set([nor.getX(v), nor.getY(v), nor.getZ(v)], i * 9 + k * 3);
      }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    return { geometry: g, box };
  });
}

// Letters centred on their own origin, scaled so the word is 1 unit tall; offsets place them in the word
function useWordLetters() {
  const { scene } = useGLTF(MODEL_URL, DRACO_URL);
  return useMemo(() => {
    scene.updateMatrixWorld(true);
    let source;
    scene.traverse((obj) => {
      if (obj.isMesh && !source) source = obj;
    });
    const word = source.geometry.clone().applyMatrix4(source.matrixWorld);
    word.computeBoundingBox();
    const wordBox = word.boundingBox;
    const wordCenter = wordBox.getCenter(new THREE.Vector3());
    const height = wordBox.max.y - wordBox.min.y;

    const letters = splitIntoLetters(word).map(({ geometry, box }) => {
      const c = box.getCenter(new THREE.Vector3());
      geometry.translate(-c.x, -c.y, -c.z);
      geometry.scale(1 / height, 1 / height, 1 / height);
      geometry.computeBoundingSphere();
      const sampler = new MeshSurfaceSampler(new THREE.Mesh(geometry));
      sampler.build();
      return { geometry, offset: c.sub(wordCenter).divideScalar(height), area: sampler.distribution.at(-1) };
    });
    const totalArea = letters.reduce((sum, l) => sum + l.area, 0);
    letters.forEach((l) => {
      l.strands = Math.round((FUR.strands * l.area) / totalArea);
    });
    return { letters, width: (wordBox.max.x - wordBox.min.x) / height };
  }, [scene]);
}

// Damped spring step for a Vector3 value/velocity pair toward zero
function springStep(value, velocity, { stiffness, damping }, dt) {
  velocity.addScaledVector(value, -stiffness * dt).multiplyScalar(Math.max(0, 1 - damping * dt));
  value.addScaledVector(velocity, dt);
}

function FurLetter({ geometry: letterGeometry, strands, index, count, layout, scroll, pointer }) {
  const { camera, viewport, invalidate } = useThree();
  const group = useRef();
  const furMesh = useRef();

  const furGeometry = useMemo(
    () => buildStrandGeometry(new THREE.Mesh(letterGeometry), strands, FUR.segments),
    [letterGeometry, strands]
  );

  const furMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: furVertexShader,
        fragmentShader: furFragmentShader,
        side: THREE.DoubleSide,
        uniforms: {
          uLength: { value: FUR.length },
          uWidth: { value: FUR.width },
          uGravity: { value: new THREE.Vector3() },
          uLag: { value: new THREE.Vector3() },
          uSpin: { value: new THREE.Vector3() },
          uRayOrigin: { value: new THREE.Vector3(0, 0, 100) },
          uRayDir: { value: new THREE.Vector3(0, 0, -1) },
          uPush: { value: 0 },
          uPushRadius: { value: 0.18 },
          uBottomColor: { value: new THREE.Color(FUR.bottomColor) },
          uTopColor: { value: new THREE.Color(FUR.topColor) },
          uTipColor: { value: new THREE.Color(FUR.tipColor) },
          uKeyDir: { value: new THREE.Vector3(...LIGHTING.keyDir) },
          uKeyColor: { value: new THREE.Color(LIGHTING.keyColor).multiplyScalar(LIGHTING.keyIntensity) },
          uBackDir: { value: new THREE.Vector3(...LIGHTING.backDir) },
          uBackColor: { value: new THREE.Color(LIGHTING.backColor).multiplyScalar(LIGHTING.backIntensity) },
          uFill: { value: LIGHTING.fill },
        },
      }),
    []
  );

  // Physics state (offsets from the resting pose)
  const sim = useMemo(
    () => ({
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      tilt: new THREE.Vector3(),
      tiltVel: new THREE.Vector3(),
      squash: new THREE.Vector3(),
      squashVel: new THREE.Vector3(),
      lag: new THREE.Vector3(),
      lagVel: new THREE.Vector3(),
      prevVel: new THREE.Vector3(),
      prevNdc: new THREE.Vector2(),
      push: 0,
      spread: 0,
      ray: new THREE.Raycaster(),
      inverse: new THREE.Matrix4(),
      tmp: new THREE.Vector3(),
      tmp2: new THREE.Vector3(),
      down: new THREE.Vector3(),
    }),
    []
  );

  const { joined, scattered } = layout;
  let letterHeight = joined.size;
  let restX = joined.x;
  let restY = joined.y;
  const restRot = [0, 0, 0];

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 1 / 30);
    const g = group.current;
    if (!g) return;
    const ptr = pointer.current;

    // --- Scroll: letters move from the joined word to their scattered spots, from the centre outward
    const fromCenter = Math.abs(index - (count - 1) / 2);
    const target = REDUCED_MOTION
      ? 1
      : Math.min(Math.max((scroll.current - SEPARATE.start - fromCenter * SEPARATE.stagger) / SEPARATE.span, 0), 1);
    sim.spread = THREE.MathUtils.damp(sim.spread, target, SEPARATE.smoothing, dt);
    if (Math.abs(sim.spread - target) > 1e-4) invalidate();
    else sim.spread = target;
    const s = sim.spread;
    const move = s * s * (3 - 2 * s); // smoothstep
    restX = joined.x + (scattered.x - joined.x) * move;
    restY = joined.y + (scattered.y - joined.y) * move;
    letterHeight = joined.size + (scattered.size - joined.size) * move;
    for (let k = 0; k < 3; k++) restRot[k] = scattered.rot[k] * move;

    // --- Mouse near the letter: bump it in the direction the mouse is moving
    sim.ray.setFromCamera(ptr.ndc, camera);
    const center = sim.tmp.set(restX, restY, 0).add(sim.pos);
    const distToRay = sim.ray.ray.distanceToPoint(center);
    const reach = letterHeight * MOUSE.reach;
    const near = ptr.active ? Math.max(0, 1 - distToRay / reach) : 0;

    // How far the mouse moved since last frame, in world units
    const moved = sim.tmp2.set(
      (ptr.ndc.x - sim.prevNdc.x) * viewport.width * 0.5,
      (ptr.ndc.y - sim.prevNdc.y) * viewport.height * 0.5,
      0
    );
    sim.prevNdc.copy(ptr.ndc);
    if (moved.lengthSq() > 4) moved.set(0, 0, 0); // ignore jumps (pointer entering the page)

    if (near > 0 && !REDUCED_MOTION && moved.lengthSq() > 0) {
      // Push the letter along the mouse's path; stronger the closer the pointer passes
      sim.vel.addScaledVector(moved, MOUSE.push * near);
      // Tip it over in the push direction, and spin it when brushed off-centre
      const hitOffset = sim.ray.ray.closestPointToPoint(center, new THREE.Vector3()).sub(center).divideScalar(letterHeight);
      sim.tiltVel.x += -moved.y * MOUSE.spin * near;
      sim.tiltVel.y += moved.x * MOUSE.spin * near;
      sim.tiltVel.z += (hitOffset.x * moved.y - hitOffset.y * moved.x) * MOUSE.spin * 2 * near;
      // A little squash in the direction of the hit
      sim.squashVel.x += Math.abs(moved.x) * MOUSE.squash * near;
      sim.squashVel.y += Math.abs(moved.y) * MOUSE.squash * near;
      sim.vel.clampLength(0, letterHeight * 2.5);
      sim.tiltVel.clampLength(0, 6);
    }

    // --- Letter springs back to rest (underdamped, so it bounces)
    springStep(sim.pos, sim.vel, LETTER_SPRING, dt);
    springStep(sim.tilt, sim.tiltVel, TILT_SPRING, dt);
    springStep(sim.squash, sim.squashVel, LETTER_SPRING, dt);
    sim.tilt.clampScalar(-0.6, 0.6);

    g.position.set(restX + sim.pos.x, restY + sim.pos.y, sim.pos.z);
    g.rotation.set(restRot[0] + sim.tilt.x, restRot[1] + sim.tilt.y, restRot[2] + sim.tilt.z);
    const sx = 1 + sim.squash.x - sim.squash.y * 0.5;
    const sy = 1 + sim.squash.y - sim.squash.x * 0.5;
    g.scale.set(letterHeight * sx, letterHeight * sy, letterHeight);

    // --- Fur: inertia spring driven by the letter's acceleration (fur trails behind the motion)
    const accel = sim.tmp2.copy(sim.vel).sub(sim.prevVel).divideScalar(Math.max(dt, 1e-4) * letterHeight);
    sim.prevVel.copy(sim.vel);
    sim.lagVel.addScaledVector(accel, -FUR_SPRING.inertia);
    springStep(sim.lag, sim.lagVel, FUR_SPRING, dt);

    g.updateMatrixWorld();
    sim.inverse.copy(g.matrixWorld).invert();
    const u = furMaterial.uniforms;
    // World vectors -> letter space (rotation only)
    const toLocal = (v, out) => out.copy(v).transformDirection(sim.inverse).multiplyScalar(v.length());
    toLocal(sim.lag, u.uLag.value);
    toLocal(sim.tiltVel, u.uSpin.value).multiplyScalar(0.05);
    u.uGravity.value.copy(toLocal(sim.down.set(0, -FUR.gravity, 0), sim.down));

    // Mouse ray in letter space, for parting the fur
    u.uRayOrigin.value.copy(sim.ray.ray.origin).applyMatrix4(sim.inverse);
    u.uRayDir.value.copy(sim.ray.ray.direction).transformDirection(sim.inverse);
    const pushTarget = REDUCED_MOTION ? 0 : near > 0 ? MOUSE.furParting : 0;
    sim.push += (pushTarget - sim.push) * Math.min(1, dt * 8);
    u.uPush.value = sim.push;

    // Keep rendering only while something is still moving
    const energy =
      sim.vel.lengthSq() + sim.pos.lengthSq() + sim.tiltVel.lengthSq() + sim.tilt.lengthSq() +
      sim.lagVel.lengthSq() + sim.squashVel.lengthSq() + Math.abs(sim.push - pushTarget);
    if (energy > 1e-6 || near > 0) invalidate();
  });

  return (
    <group ref={group} position={[joined.x, joined.y, 0]} scale={joined.size}>
      <mesh geometry={letterGeometry}>
        <meshStandardMaterial color={FUR.baseColor} roughness={0.9} />
      </mesh>
      <mesh ref={furMesh} geometry={furGeometry} material={furMaterial} frustumCulled={false} />
    </group>
  );
}

function Word({ pointer, scroll, scatterOverride, density = 1 }) {
  const { letters, width } = useWordLetters();
  const { viewport } = useThree();

  // Joined: the whole word across the middle. Scattered: letters framing the headline.
  const portrait = viewport.width < viewport.height;
  const unit = Math.min((viewport.width * (portrait ? 0.9 : 0.8)) / (width + 0.15), viewport.height * 0.3);
  const scatter = scatterOverride || (portrait ? SCATTER_MOBILE : SCATTER_DESKTOP);

  return letters.map((letter, i) => (
    <FurLetter
      key={i}
      index={i}
      count={letters.length}
      geometry={letter.geometry}
      strands={Math.round(letter.strands * density)}
      scroll={scroll}
      pointer={pointer}
      layout={{
        joined: { x: letter.offset.x * unit, y: letter.offset.y * unit, size: unit },
        scattered: {
          x: scatter[i % scatter.length].x * viewport.width,
          y: scatter[i % scatter.length].y * viewport.height,
          size: scatter[i % scatter.length].size * viewport.height,
          rot: scatter[i % scatter.length].rot,
        },
      }}
    />
  ));
}

function Scene({ visible, scroll, scrollListeners, scatter, density }) {
  const { invalidate, gl } = useThree();

  useEffect(() => {
    if (visible) invalidate();
  }, [visible, invalidate]);

  // Redraw when the page scrolls (the letters follow scroll progress)
  useEffect(() => {
    const listeners = scrollListeners.current;
    listeners.add(invalidate);
    return () => listeners.delete(invalidate);
  }, [invalidate, scrollListeners]);
  const pointer = useRef({ ndc: new THREE.Vector2(9, 9), active: false });

  // Track the mouse over the whole hero (the canvas itself sits under the text)
  useEffect(() => {
    const canvas = gl.domElement;
    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      const p = pointer.current;
      p.ndc.set(x, y);
      p.active = y > -1 && y < 1;
      invalidate();
    };
    const onLeave = () => {
      pointer.current.active = false;
      invalidate();
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [gl, invalidate]);

  return (
    <>
      {/* Solid core under the fur: same key/back setup as the strands */}
      <ambientLight intensity={0.25} />
      <directionalLight position={[6, 5, 4]} intensity={1.6} color="#fff4ec" />
      <directionalLight position={[-6, 2, -4]} intensity={1.2} color="#e4d9ff" />
      <Word pointer={pointer} scroll={scroll} scatterOverride={scatter} density={density} />
    </>
  );
}

// Headline split around the O in each line: [text before the O, text after it]
// Ring-chain geometry in 1/1000 em, for Montserrat (ascent 0.968, cap height 0.70) at line-height 0.84
const CHAIN = (() => {
  const lineHeight = 840;
  const baseline = (lineHeight - 1219) / 2 + 968;
  const capH = 700;
  return { rowH: lineHeight, capTop: baseline - capH, capH, gap: lineHeight - capH, rx: 345, ry: 290 };
})();

const HEADLINE = [
  ['WE’RE THE PE', 'PLE'],
  ['WH', ' THINK SHARP'],
  ['AND M', 'VE WITH SWAG.'],
];

const FurHero = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const [visible, setVisible] = useState(true);
  const scroll = useRef(REDUCED_MOTION ? 1 : 0);
  const scrollListeners = useRef(new Set());

  // Don't render while the hero is scrolled out of view
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Scroll progress through the pinned hero drives the letters and the headline
  useEffect(() => {
    const update = () => {
      const section = sectionRef.current;
      const scrollable = section.offsetHeight - window.innerHeight;
      const p = REDUCED_MOTION ? 1 : Math.min(Math.max(-section.getBoundingClientRect().top / scrollable, 0), 1);
      scroll.current = p;
      // Headline fades in once the letters have mostly cleared the middle
      const reveal = Math.min(Math.max((p - 0.38) / 0.25, 0), 1);
      titleRef.current.style.opacity = reveal;
      titleRef.current.style.translate = `0 ${(1 - reveal) * 4}%`; // small rise as it fades in
      scrollListeners.current.forEach((fn) => fn());
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section className="fur-hero" ref={sectionRef}>
      <div className="fur-hero-sticky">
        <div className="fur-hero-canvas" aria-hidden="true">
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0, 10], fov: 35 }}
            gl={{ antialias: true, alpha: true }}
            frameloop={visible ? 'demand' : 'never'}
          >
            <Suspense fallback={null}>
              <Scene visible={visible} scroll={scroll} scrollListeners={scrollListeners} />
            </Suspense>
          </Canvas>
        </div>
        <h1 className="fur-hero-title" ref={titleRef}>
          <span className="sr-only">
            Buzziwah, a digital marketing agency in Bengaluru: We&rsquo;re the people who think sharp and move with swag.
          </span>
          {/* Lines are aligned on their O, and the O's are drawn as one linked chain of rings */}
          <span className="fur-hero-lines" aria-hidden="true">
            {HEADLINE.map(([before, after], i) => (
              <span className="fur-hero-line" key={i}>
                <span className="fur-hero-before" style={{ gridRow: i + 1 }}>{before}</span>
                <span className="fur-hero-after" style={{ gridRow: i + 1 }}>{after}</span>
              </span>
            ))}
            <svg className="fur-hero-chain" viewBox={`0 0 880 ${CHAIN.rowH * HEADLINE.length}`} preserveAspectRatio="none">
              <defs>
                {/* Only the letter bands of each line show; the gaps between lines cut the rings */}
                <clipPath id="fur-hero-chain-clip">
                  {HEADLINE.map((_, i) => (
                    <rect key={i} x="-100" y={i * CHAIN.rowH + CHAIN.capTop} width="1080" height={CHAIN.capH} />
                  ))}
                </clipPath>
              </defs>
              <g clipPath="url(#fur-hero-chain-clip)">
                {/* Rings sit on the gaps between lines, so each O is the bottom of one ring + the top of the next */}
                {Array.from({ length: HEADLINE.length + 1 }, (_, k) => (
                  <ellipse key={k} cx="440" cy={k * CHAIN.rowH + CHAIN.capTop - CHAIN.gap / 2} rx={CHAIN.rx} ry={CHAIN.ry} />
                ))}
              </g>
            </svg>
          </span>
        </h1>
      </div>
    </section>
  );
};

useGLTF.preload(MODEL_URL, DRACO_URL);

export default FurHero;

// Letter spots for a tall panel (contact page): x/y as a share of the panel from its centre, size as a share
// of its height, resting tilt [x, y, z]. B-U-Z-Z-I-W-A-H.
const PANEL_SCATTER = [
  { x: -0.25, y: 0.3, size: 0.149, rot: [0.15, 0.35, 0.12] },
  { x: 0.23, y: 0.33, size: 0.13, rot: [-0.2, 0.5, -0.25] },
  { x: -0.02, y: 0.1, size: 0.118, rot: [0.1, 0.2, 0.08] },
  { x: 0.3, y: 0.04, size: 0.099, rot: [0.3, -0.4, -0.2] },
  { x: -0.32, y: -0.06, size: 0.118, rot: [0.1, -0.3, -0.18] },
  { x: 0.07, y: -0.17, size: 0.155, rot: [-0.1, -0.5, 0.1] },
  { x: -0.24, y: -0.33, size: 0.13, rot: [0.25, -0.2, 0.2] }, // A: tilted only slightly, so it faces the viewer
  { x: 0.27, y: -0.32, size: 0.13, rot: [0.1, -0.35, -0.05] },
];

// The furry BUZZIWAH letters on their own, filling a panel: they burst from the joined word into a scatter
// and bounce when the mouse brushes them. Lighter than the hero: about half the fur, lower pixel ratio.
// Calls onReady once the model has loaded and the letters are on screen.
function Ready({ onReady }) {
  useEffect(() => {
    onReady?.();
  }, [onReady]);
  return null;
}

export function FurLettersPanel({ onReady }) {
  const scroll = useRef(1);
  const listeners = useRef(new Set());
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 10], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
      frameloop="demand"
    >
      <Suspense fallback={null}>
        <Scene visible scroll={scroll} scrollListeners={listeners} scatter={PANEL_SCATTER} density={0.45} />
        <Ready onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}
