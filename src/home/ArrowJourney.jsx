/* eslint-disable react/no-unknown-property -- three.js props (position, intensity, ...) */
import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import './ArrowJourney.css';

const MODEL_URL = '/3d%20models/arrow.glb';
const DRACO_URL = '/draco/';

const REDUCED_MOTION =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// The arrow weaves side to side as the page scrolls. Values are fractions of the viewport.
const PATH = {
  amplitude: 0.34, // how far left/right it swings (of viewport width; 0.5 = screen edge)
  wavelength: 1.7, // page scroll (in screen heights) for one full left-right-left swing
  height: 0.08, // vertical position on screen (0 = centre, + = up)
  bob: 0.04, // extra up/down drift along the path
  size: 0.12, // arrow length (of viewport height)
  bank: 0.9, // how much it rolls into each turn
  smoothing: 6, // how closely it follows the scroll (higher = tighter)
};

// The model is a flat arrowhead lying diagonally in its X/Z plane (measured from arrow.glb):
// tip at (1.815, -1.462), barbs at (1.0, 0.988) and (-0.993, -0.998), so "back" = midpoint of the barbs.
const MODEL_TIP = new THREE.Vector3(1.815, 0, -1.462);
const MODEL_BACK = new THREE.Vector3(0.0034, 0, -0.0046);

// Lie it flat on the screen with the tip pointing straight down the page, centred on the middle of its
// tip-to-back axis and scaled so that axis is 1 unit long (so position/size line up with the logo's arrowhead)
function useArrowGeometry() {
  const { scene } = useGLTF(MODEL_URL, DRACO_URL);
  return useMemo(() => {
    let mesh;
    scene.traverse((obj) => {
      if (obj.isMesh && !mesh) mesh = obj;
    });
    const geometry = mesh.geometry.clone();
    const tip = MODEL_TIP.clone();
    const back = MODEL_BACK.clone();
    const apply = (m) => {
      geometry.applyMatrix4(m);
      tip.applyMatrix4(m);
      back.applyMatrix4(m);
    };
    apply(new THREE.Matrix4().makeRotationX(Math.PI / 2)); // model +Y (thickness) -> toward camera
    const dir = tip.clone().sub(back);
    apply(new THREE.Matrix4().makeRotationZ(-Math.PI / 2 - Math.atan2(dir.y, dir.x))); // tip -> screen down
    geometry.computeBoundingBox();
    const depth = geometry.boundingBox.getCenter(new THREE.Vector3()).z;
    const mid = tip.clone().add(back).multiplyScalar(0.5);
    geometry.translate(-mid.x, -mid.y, -depth);
    const len = tip.distanceTo(back);
    geometry.scale(1 / len, 1 / len, 1 / len);
    // The page flight keeps the model's original diagonal look (as before the logo alignment): this is the
    // turn that undoes the straightening above, applied while flying and faded out on landing.
    const flightTwist = Math.PI / 2 + Math.atan2(dir.y, dir.x);
    return { geometry, material: mesh.material, flightTwist };
  }, [scene]);
}

// Screen-space path: x swings with a sine of the scroll distance, y drifts gently
function pathAt(scrollScreens, vw, vh, portrait) {
  const phase = (scrollScreens / PATH.wavelength) * Math.PI * 2;
  const amp = (portrait ? 0.3 : PATH.amplitude) * vw;
  return {
    x: -Math.cos(phase) * amp, // starts on the left, clear of the right-hand hero headline
    y: (PATH.height + Math.sin(phase * 0.5) * PATH.bob) * vh,
  };
}

// Where the arrow lands at the end of the page: the arrowhead in the footer wordmark, measured from
// buzziwah-logo-wordmark.webp (1200x298): tip (951,9), barbs (910,19.5) and (940,49).
// The 3D arrow's tip sits on the logo's tip and it points along the arrowhead's own axis (~45deg up-right;
// the "W" stroke is steeper). size = arrow length as a share of logo height (the logo's arrowhead is 0.122;
// bigger values extend the arrow back along the same axis, so the tip and angle stay aligned).
const LANDING_TIP = { x: 951 / 1200, y: 9 / 298 }; // share of the logo box
const LANDING_AXIS = { x: 0.714, y: -0.7 }; // unit direction in logo pixels (y down)
const LANDING = { size: 0.3, angle: Math.atan2(1.234, -1.212) };

function Arrow({ scroll }) {
  const { geometry, material, flightTwist } = useArrowGeometry();
  const { viewport, size: screen, invalidate } = useThree();
  const group = useRef();
  const state = useMemo(() => ({ x: null, y: 0, angle: 0, bank: 0, scale: 1, twist: 0 }), []);

  const portrait = viewport.width < viewport.height;
  const size = viewport.height * (portrait ? 0.085 : PATH.size);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 1 / 30);
    const s = scroll.current; // page scroll in screen heights
    const here = pathAt(s, viewport.width, viewport.height, portrait);
    const ahead = pathAt(s + 0.02, viewport.width, viewport.height, portrait);

    // Direction of travel through the page: sideways along the path, and down as the page scrolls up
    const dx = ahead.x - here.x;
    const dy = ahead.y - here.y - 0.02 * viewport.height;
    let targetAngle = Math.atan2(dx, -dy); // 0 = pointing straight down
    let targetBank = THREE.MathUtils.clamp((dx / (0.02 * viewport.height)) * 0.35, -1, 1) * PATH.bank;
    let targetX = here.x;
    let targetY = here.y;
    let targetScale = 1;
    let targetTwist = flightTwist;

    // Landing: as the footer logo comes up the screen, fly onto the arrow in its "W"
    const logo = document.querySelector('.fn-logo');
    if (logo) {
      const r = logo.getBoundingClientRect();
      // arrow centre = logo tip moved back half the arrow's length along the arrowhead axis
      const half = (r.height * LANDING.size) / 2;
      const px = r.left + r.width * LANDING_TIP.x - LANDING_AXIS.x * half;
      const py = r.top + r.height * LANDING_TIP.y - LANDING_AXIS.y * half;
      const land = THREE.MathUtils.smoothstep(screen.height - py, screen.height * 0.05, screen.height * 0.55);
      if (land > 0) {
        const lx = (px / screen.width - 0.5) * viewport.width;
        const ly = (0.5 - py / screen.height) * viewport.height;
        const want = ((r.height * LANDING.size) / screen.height) * viewport.height;
        targetX = here.x + (lx - here.x) * land;
        targetY = here.y + (ly - here.y) * land;
        // turn the shortest way round onto the logo arrow's direction
        let da = LANDING.angle - targetAngle;
        da = Math.atan2(Math.sin(da), Math.cos(da));
        targetAngle += da * land;
        targetBank *= 1 - land;
        targetTwist *= 1 - land;
        targetScale = 1 + (want / size - 1) * land;
      }
    }

    if (state.x === null || REDUCED_MOTION) {
      Object.assign(state, { x: targetX, y: targetY, angle: targetAngle, bank: targetBank, scale: targetScale, twist: targetTwist });
    } else {
      state.x = THREE.MathUtils.damp(state.x, targetX, PATH.smoothing, dt);
      state.y = THREE.MathUtils.damp(state.y, targetY, PATH.smoothing, dt);
      state.scale = THREE.MathUtils.damp(state.scale ?? 1, targetScale, PATH.smoothing, dt);
      state.angle = THREE.MathUtils.damp(state.angle, targetAngle, PATH.smoothing, dt);
      state.bank = THREE.MathUtils.damp(state.bank, targetBank, PATH.smoothing * 0.7, dt);
      state.twist = THREE.MathUtils.damp(state.twist, targetTwist, PATH.smoothing, dt);
    }

    const g = group.current;
    g.position.set(state.x, state.y, 0);
    g.scale.setScalar(state.scale ?? 1);
    // Turn to face the travel direction, then roll around that heading so it banks into the turn
    g.rotation.set(0, 0, state.angle, 'ZYX');
    g.children[0].rotation.set(0, state.bank, 0);
    g.children[0].children[0].rotation.set(0, 0, state.twist);

    const moving =
      Math.abs(state.x - targetX) + Math.abs(state.y - targetY) + Math.abs(state.angle - targetAngle) +
      Math.abs(state.bank - targetBank) + Math.abs(state.twist - targetTwist) + Math.abs((state.scale ?? 1) - targetScale);
    if (moving > 1e-4) invalidate();
  });

  return (
    <group ref={group}>
      <group>
        <mesh geometry={geometry} material={material} scale={size} />
      </group>
    </group>
  );
}

function Scene({ scroll }) {
  const { invalidate } = useThree();

  useEffect(() => {
    const onScroll = () => {
      scroll.current = window.scrollY / window.innerHeight;
      invalidate();
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [invalidate, scroll]);

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 6, 8]} intensity={1.6} />
      {/* Studio reflections for the glossy material */}
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={3} position={[0, 5, 4]} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={1.5} position={[5, 0, 3]} rotation-y={-Math.PI / 3} scale={[3, 8, 1]} />
        <Lightformer form="rect" intensity={1} position={[-5, 0, 3]} rotation-y={Math.PI / 3} scale={[3, 8, 1]} />
      </Environment>
      <Arrow scroll={scroll} />
    </>
  );
}

// Fixed, click-through layer over the whole page; the arrow travels through every section as you scroll
const ArrowJourney = () => {
  const scroll = useRef(0);
  return (
    <div className="arrow-journey" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 10], fov: 35 }}
        gl={{ antialias: true, alpha: true }}
        frameloop="demand"
        style={{ pointerEvents: 'none' }}
        eventSource={null}
      >
        <Suspense fallback={null}>
          <Scene scroll={scroll} />
        </Suspense>
      </Canvas>
    </div>
  );
};

useGLTF.preload(MODEL_URL, DRACO_URL);

export default ArrowJourney;
