/* eslint-disable react/no-unknown-property -- three.js props */
import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { CREATIVES as ALL_CREATIVES } from '../creatives';

const CREATIVES = ALL_CREATIVES.map((c) => c.web);

const RIBBON = {
  repeat: 1, // each creative appears once (no repeats on the coil)
  cardHeight: 0.65, // world units, before fitting to the screen (the visible frame is ~6.3 tall)
  cardAspect: 0.8, // 4:5 posts
  gap: 0.08,
  segments: 24, // bends per card
  radius: 3.8, // spiral radius around the headline (before fitting to the screen)
  widthShare: 0.78, // the coil's diameter as a share of the screen width
  pitch: 3.4, // vertical rise per full turn: larger = more open coils (must exceed cardHeight)
  bottom: -7, // where the spiral starts (below the screen)
  top: 8, // where it ends (above the screen)
  headY: -1.2, // height of the front card before scrolling
  landY: 0.35, // the showreel lands at the front of the coil nearest this height (just above the middle)
  backOpacity: 0.28, // cards on the far side of the coil fade, so they read as passing behind the text
  smoothing: 6,
};

// Scroll timeline (share of the pinned hero): the band climbs until the showreel lands at the front of
// the coil, then the showreel grows to full screen, then it holds full screen until the section scrolls on.
const PHASE = { landed: 0.68, fullscreen: 0.9 };

// Vertical spiral (helix) centred on the screen, climbing from below the screen to above it
const TURNS = (RIBBON.top - RIBBON.bottom) / RIBBON.pitch;
const PATH_POINTS = (() => {
  const steps = Math.ceil(TURNS * 24);
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * TURNS * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.sin(a) * RIBBON.radius, RIBBON.bottom + (i / steps) * (RIBBON.top - RIBBON.bottom), Math.cos(a) * RIBBON.radius));
  }
  return pts;
})();

const smooth = (t) => t * t * (3 - 2 * t);

function Ribbon({ progress, video, reelEl }) {
  const textures = useTexture(CREATIVES);
  const { viewport, size, camera, invalidate } = useThree();
  const meshes = useRef([]);
  const state = useRef({ s: null });
  const reelTexture = useMemo(() => {
    const t = new THREE.VideoTexture(video);
    t.colorSpace = THREE.SRGBColorSpace;
    // Same 4:5 card as the creatives: crop the 16:9 video to its centre (like object-fit: cover)
    t.repeat.x = RIBBON.cardAspect / (16 / 9);
    t.offset.x = (1 - t.repeat.x) / 2;
    return t;
  }, [video]);

  useEffect(() => {
    textures.forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
    });
  }, [textures]);

  const { curve, length } = useMemo(() => {
    const c = new THREE.CatmullRomCurve3(PATH_POINTS);
    return { curve: c, length: c.getLength() };
  }, []);

  // The band: every creative `repeat` times, then the showreel as the very last card
  const cards = useMemo(() => {
    const list = [];
    for (let r = 0; r < RIBBON.repeat; r++) {
      CREATIVES.forEach((_, i) => list.push({ tex: i, h: RIBBON.cardHeight, w: RIBBON.cardHeight * RIBBON.cardAspect }));
    }
    list.push({ reel: true, h: RIBBON.cardHeight, w: RIBBON.cardHeight * RIBBON.cardAspect });
    let offset = 0;
    return list.map((card) => {
      const c = { ...card, offset: offset + card.w / 2, geometry: new THREE.PlaneGeometry(1, 1, RIBBON.segments, 1) };
      offset += card.w + RIBBON.gap;
      return c;
    });
  }, []);

  const reelIndex = cards.length - 1;
  const headStart = (RIBBON.headY - RIBBON.bottom) / (RIBBON.top - RIBBON.bottom);
  // Scale the spiral so its diameter spans `widthShare` of the screen (never below half size on phones)
  const fit = Math.max((viewport.width * RIBBON.widthShare) / (RIBBON.radius * 2), 0.5);
  // Where the showreel lands: a point on the front of the coil (facing the viewer), nearest `landY`
  const landT = useMemo(() => {
    let best = 0.5;
    let bestD = Infinity;
    for (let k = 0; k <= TURNS; k++) {
      const t = k / TURNS;
      const d = Math.abs(RIBBON.bottom + t * (RIBBON.top - RIBBON.bottom) - RIBBON.landY);
      if (d < bestD) {
        bestD = d;
        best = t;
      }
    }
    return best;
  }, []);
  const travel = landT + cards[reelIndex].offset / length - headStart;

  const p = new THREE.Vector3();
  const up = new THREE.Vector3();
  const tan = new THREE.Vector3();
  const corner = new THREE.Vector3();
  const UP = new THREE.Vector3(0, 1, 0);

  // Ribbon "up" at t: vertical, minus the slope of the coil, so cards wrap the spiral like a band
  const upAt = (t, out) => {
    curve.getTangentAt(t, tan);
    return out.copy(UP).addScaledVector(tan, -tan.dot(UP)).normalize();
  };

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 1 / 30);
    const st = state.current;
    const target = progress.current;
    st.s = st.s === null ? target : THREE.MathUtils.damp(st.s, target, RIBBON.smoothing, dt);
    if (Math.abs(st.s - target) > 1e-4) invalidate();

    const climb = Math.min(st.s / PHASE.landed, 1);
    const grow = smooth(Math.min(Math.max((st.s - PHASE.landed) / (PHASE.fullscreen - PHASE.landed), 0), 1));
    const head = headStart + climb * travel;

    cards.forEach((card, k) => {
      const mesh = meshes.current[k];
      if (!mesh) return;
      const center = head - card.offset / length;
      const span = card.w / length;
      const t0 = center - span / 2;
      const t1 = center + span / 2;
      const onPath = t0 > 0.002 && t1 < 0.998;
      mesh.visible = onPath && !(card.reel && grow > 0);
      if (!onPath) return;
      const pos = card.geometry.attributes.position;
      const cols = RIBBON.segments + 1;
      for (let c = 0; c < cols; c++) {
        const t = t0 + (c / RIBBON.segments) * span;
        curve.getPointAt(t, p);
        upAt(t, up);
        // row 0 is the top edge of the image, row 1 the bottom
        pos.setXYZ(c, p.x + up.x * card.h * 0.5, p.y + up.y * card.h * 0.5, p.z + up.z * card.h * 0.5);
        pos.setXYZ(cols + c, p.x - up.x * card.h * 0.5, p.y - up.y * card.h * 0.5, p.z - up.z * card.h * 0.5);
      }
      pos.needsUpdate = true;
      card.geometry.computeBoundingSphere();
      // Fade cards on the back of the coil, and everything else while the showreel takes over
      curve.getPointAt(center, p);
      const front = THREE.MathUtils.smoothstep(p.z, -RIBBON.radius * 0.35, RIBBON.radius * 0.35);
      const base = RIBBON.backOpacity + (1 - RIBBON.backOpacity) * front;
      mesh.material.opacity = base * (1 - grow);
      mesh.renderOrder = Math.round(p.z * 100);
    });

    // Keep drawing while the showreel card is on screen, so its video plays inside the coil
    const reelMesh = meshes.current[reelIndex];
    if (reelMesh && reelMesh.visible && !video.paused) invalidate();

    // Showreel takeover: a flat video grows from the card's on-screen rectangle to full screen
    const el = reelEl.current;
    if (!el) return;
    if (grow > 0) {
      const pos = cards[reelIndex].geometry.attributes.position;
      const cols = RIBBON.segments + 1;
      let left = Infinity;
      let top = Infinity;
      let right = -Infinity;
      let bottom = -Infinity;
      for (const idx of [0, RIBBON.segments, cols, cols + RIBBON.segments]) {
        corner.fromBufferAttribute(pos, idx).multiplyScalar(fit).project(camera);
        const x = ((corner.x + 1) / 2) * size.width;
        const y = ((1 - corner.y) / 2) * size.height;
        left = Math.min(left, x);
        right = Math.max(right, x);
        top = Math.min(top, y);
        bottom = Math.max(bottom, y);
      }
      const w = (right - left) * (1 - grow) + size.width * grow;
      const h = (bottom - top) * (1 - grow) + size.height * grow;
      el.style.transform = `translate3d(${(left * (1 - grow)).toFixed(1)}px, ${(top * (1 - grow)).toFixed(1)}px, 0)`;
      el.style.width = `${w.toFixed(1)}px`;
      el.style.height = `${h.toFixed(1)}px`;
      el.style.borderRadius = `${(12 * (1 - grow)).toFixed(1)}px`;
      el.style.opacity = '1';
    } else {
      el.style.opacity = '0';
    }
    // Navbar switches back to its light-on-dark look while the video fills the screen
    document.body.classList.toggle('nav-over-reel', grow > 0.6);
  });

  useEffect(() => () => document.body.classList.remove('nav-over-reel'), []);

  return (
    <group scale={fit}>
      {cards.map((card, k) => (
        <mesh key={k} ref={(m) => { meshes.current[k] = m; }} geometry={card.geometry} frustumCulled={false}>
          <meshBasicMaterial
            map={card.reel ? reelTexture : textures[card.tex]}
            side={THREE.DoubleSide}
            toneMapped={false}
            transparent
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function Scene({ progress, video, reelEl }) {
  const { invalidate } = useThree();
  useEffect(() => {
    const onScroll = () => invalidate();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [invalidate]);
  return <Ribbon progress={progress} video={video} reelEl={reelEl} />;
}

// 3D ribbon of creatives coiling in a vertical spiral around the hero headline, ending with the showreel,
// which then grows to full screen. `progress` (0..1) is driven by scroll; `video` is the DOM <video>.
const HeroRibbon = ({ progress, video, reelEl }) => (
  // z-2: cards pass over the headline
  <div className="absolute inset-0 z-[2] pointer-events-none" aria-hidden="true">
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 10], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
      frameloop="demand"
      style={{ pointerEvents: 'none' }}
      eventSource={null}
    >
      <Suspense fallback={null}>
        {video && <Scene progress={progress} video={video} reelEl={reelEl} />}
      </Suspense>
    </Canvas>
  </div>
);

export default HeroRibbon;
