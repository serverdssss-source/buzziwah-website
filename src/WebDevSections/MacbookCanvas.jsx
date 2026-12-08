/* eslint-disable react/no-unknown-property -- three.js props */
import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';

const MODEL_URL = '/3d%20models/macbook.glb';
const DRACO_URL = '/draco/';
// website screenshots shown on the screen, one after another
// screenshots trimmed to the site itself (no blank side margins), so they fill the screen edge to edge
const SHOTS = ['image', '2', '3', '4', '5', '6', '7'].map((n) => `/corsal/web/screen/${n}.webp`);
const CYCLE_MS = 3200;
const OPEN_ANGLE = 1.92; // lid opening (radians), ~110°
// In the file the laptop lies with its back edge (the hinge) at x = -0.1225 and its front towards +x;
// the lid's own origin is the laptop's centre, so we hinge it in code.
const HINGE_X = -0.1225;
// screen picture size/position on the lid (metres, file units)
// The black glass ("Pro Black") spans x -0.1059..0.1185, z -0.1722..0.1722 and sits at y = 0.0055.
// The picture covers it minus an even bezel, with rounded corners like a real display.
const BEZEL = 0.0045;
const GLASS = { xMin: -0.1059, xMax: 0.1185, z: 0.1722 };
const SCREEN_W = GLASS.z * 2 - BEZEL * 2;
const SCREEN_H = GLASS.xMax - GLASS.xMin - BEZEL * 2;
const SCREEN_X = (GLASS.xMax + GLASS.xMin) / 2;
const SCREEN_Y = 0.0050;
const SCREEN_Z = -0.0013; // sideways nudge so the left and right bezels read equal from the camera's angle
const SCREEN_R = 0.007; // corner radius

// A flat rounded rectangle with 0..1 UVs, so the screenshot maps onto it like a plain plane
function roundedScreen(w, h, r) {
  const x = -w / 2;
  const y = -h / 2;
  const shape = new THREE.Shape();
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  const geo = new THREE.ShapeGeometry(shape, 12);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / w + 0.5, pos.getY(i) / h + 0.5);
  return geo;
}

const REDUCED_MOTION =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Laptop() {
  const { scene } = useGLTF(MODEL_URL, DRACO_URL);
  const textures = useTexture(SHOTS);
  const { invalidate } = useThree();
  const hinge = useRef();
  const turn = useRef();
  const state = useRef({ open: REDUCED_MOTION ? 1 : 0, shot: 0, last: 0 });

  // clone, re-parent the lid onto a hinge, and give the screen a picture material
  const { model, screenMat } = useMemo(() => {
    const root = scene.clone(true);
    const lid = root.getObjectByName('Lid');
    const pivot = new THREE.Group();
    pivot.position.set(HINGE_X, 0.0006, 0);
    lid.parent.remove(lid);
    lid.position.set(-HINGE_X, -0.0006, 0);
    pivot.add(lid);
    root.add(pivot);
    // the screen: a picture plane laid on the lid's inner face (lid lies closed along x/z, inner face at -y;
    // the screen's long side runs along z, its top edge is the lid's far edge at +x)
    const mat = new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false });
    const plane = new THREE.Mesh(roundedScreen(SCREEN_W, SCREEN_H, SCREEN_R), mat);
    plane.rotation.set(Math.PI / 2, 0, -Math.PI / 2);
    plane.position.set(SCREEN_X, SCREEN_Y, SCREEN_Z);
    lid.add(plane);
    // product-shot finish: bright satin silver body, dark keys, soft reflections
    root.traverse((o) => {
      if (!o.isMesh || !o.material || o.material === mat) return;
      const m = o.material.clone();
      const n = m.name || '';
      if (n.startsWith('Aluminium') || n.startsWith('Trackpad')) {
        m.color = new THREE.Color('#d7d9e0');
        m.metalness = 1;
        m.roughness = 0.28;
      } else if (n.startsWith('Black')) {
        m.color = new THREE.Color('#1c1c22');
        m.roughness = 0.5;
      }
      // the glass around the picture: matte black, no reflections, so no light rim shows round the screenshot
      const screenGlass = n === 'Screen' || n === 'Pro Black';
      if (screenGlass) {
        m.color = new THREE.Color('#050507');
        m.metalness = 0;
        m.roughness = 1;
      }
      m.envMapIntensity = screenGlass ? 0 : 1.0;
      o.material = m;
      o.castShadow = true;
      o.receiveShadow = true;
    });
    root.userData.pivot = pivot;
    return { model: root, screenMat: mat };
  }, [scene]);

  // fit each screenshot to the screen (cover, top-aligned)
  useEffect(() => {
    textures.forEach((t) => {
      // cover-fit: keep the full width, show the top of the (tall) screenshot; the rest of the page is cut off
      const imgAspect = t.image.width / t.image.height;
      const scrAspect = SCREEN_W / SCREEN_H;
      if (imgAspect < scrAspect) {
        t.repeat.set(1, imgAspect / scrAspect);
        t.offset.set(0, 1 - t.repeat.y);
      }
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
    });
    screenMat.map = textures[0];
    screenMat.needsUpdate = true;
  }, [textures, screenMat]);

  useFrame((_, dt) => {
    const s = state.current;
    const pivot = model.userData.pivot;
    if (s.open < 1) {
      s.open = Math.min(1, s.open + Math.min(dt, 1 / 30) / 1.6);
      invalidate();
    }
    const e = 1 - (1 - s.open) ** 3;
    pivot.rotation.z = OPEN_ANGLE * e;
    // gentle idle turn
    if (turn.current && !REDUCED_MOTION) {
      turn.current.rotation.y = Math.sin(performance.now() / 2600) * 0.06;
      invalidate();
    }
    // swap the screenshot
    const now = performance.now();
    if (s.open >= 1 && now - s.last > CYCLE_MS) {
      s.last = now;
      s.shot = (s.shot + 1) % textures.length;
      screenMat.map = textures[s.shot];
      screenMat.needsUpdate = true;
    }
  });

  return (
    <group ref={turn}>
      {/* face the camera (front edge is +x in the file), with a three-quarter turn */}
      <group ref={hinge} rotation={[0, -Math.PI / 2 - 0.42, 0]} scale={5.2}>
        <primitive object={model} />
      </group>
    </group>
  );
}

const MacbookCanvas = () => (
  <Canvas shadows dpr={[1, 1.5]} camera={{ position: [0, 1.1, 4.6], fov: 26 }} gl={{ antialias: true, alpha: true, toneMappingExposure: 1.15 }} onCreated={({ camera }) => camera.lookAt(0, 0.5, 0)}>
    {/* key light at 45° to the right of the screen (casts the shadows), strong backlight for a rim, soft fill on the left */}
    <ambientLight intensity={0.08} />
    <directionalLight
      position={[3.2, 3.6, 3.2]}
      intensity={2.6}
      castShadow
      shadow-mapSize-width={1024}
      shadow-mapSize-height={1024}
      shadow-bias={-0.0006}
      shadow-normalBias={0.02}
      shadow-camera-left={-2.2}
      shadow-camera-right={2.2}
      shadow-camera-top={2.2}
      shadow-camera-bottom={-2.2}
      shadow-camera-near={0.5}
      shadow-camera-far={12}
    />
    <directionalLight position={[-0.6, 2.4, -4.5]} intensity={3.2} color="#f5f0ff" />
    <directionalLight position={[-4, 1.2, 2]} intensity={0.3} color="#ddd6fe" />
    {/* reflections: a tall strip on the right (the key's softbox), a bright strip behind (rim), a dim lavender card
        on the left; nothing overhead, so the deck reflects a dark ceiling and shows a gradient instead of flat white */}
    <Environment resolution={128}>
      <color attach="background" args={['#15111f']} />
      <Lightformer form="rect" intensity={4} position={[4.5, 1.2, 1.5]} scale={[1.6, 5, 1]} target={[0, 0, 0]} />
      {/* rim strips sit low and to the sides behind the laptop, out of the deck's reflection */}
      <Lightformer form="rect" intensity={5} position={[-3.2, -0.2, -4]} scale={[1.2, 3, 1]} target={[0, 0, 0]} />
      <Lightformer form="rect" intensity={5} position={[3.2, -0.2, -4]} scale={[1.2, 3, 1]} target={[0, 0, 0]} />
      <Lightformer form="rect" intensity={0.7} color="#c4b5fd" position={[-5, 1, 1]} scale={[2, 4, 1]} target={[0, 0, 0]} />
      <Lightformer form="rect" intensity={1.2} position={[1, 0.6, 5]} scale={[4, 0.6, 1]} target={[0, 0, 0]} />
    </Environment>
    {/* invisible floor that only shows the falling shadow */}
    <mesh rotation-x={-Math.PI / 2} position={[0, -0.04, 0]} receiveShadow>
      <planeGeometry args={[12, 12]} />
      <shadowMaterial transparent opacity={0.28} color="#2e1065" />
    </mesh>
    <Suspense fallback={null}>
      <Laptop />
    </Suspense>
  </Canvas>
);

useGLTF.preload(MODEL_URL, DRACO_URL);

export default MacbookCanvas;
