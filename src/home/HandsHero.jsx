/* eslint-disable react/no-unknown-property -- three.js props (position, intensity, ...) */
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Center, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import './HandsHero.css';

const MODEL_URL = '/3d%20models/left_0_metal_hand.glb';
const DRACO_URL = '/draco/';

// Fake subsurface scattering: light from behind bleeds through the hand, strongest at thin edges.
const SSS = {
  color: new THREE.Color('#ffffff'),
  distortion: 0.3,
  power: 3,
  scale: 0.5,
};

function addSubsurface(material) {
  const mat = material.clone();
  mat.metalness = 0; // light can't pass through metal
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.sssColor = { value: SSS.color };
    shader.uniforms.sssDistortion = { value: SSS.distortion };
    shader.uniforms.sssPower = { value: SSS.power };
    shader.uniforms.sssScale = { value: SSS.scale };
    shader.fragmentShader = shader.fragmentShader
      .replace(
        'void main() {',
        'uniform vec3 sssColor;\nuniform float sssDistortion;\nuniform float sssPower;\nuniform float sssScale;\nvoid main() {'
      )
      .replace(
        '#include <lights_fragment_begin>',
        `#include <lights_fragment_begin>
        float sssEdge = mix(0.08, 1.0, pow(1.0 - saturate(dot(geometryNormal, geometryViewDir)), 2.0));
        #if NUM_DIR_LIGHTS > 0
          for (int i = 0; i < NUM_DIR_LIGHTS; i++) {
            vec3 sssHalf = normalize(directionalLights[i].direction + geometryNormal * sssDistortion);
            float sssAmount = pow(saturate(dot(geometryViewDir, -sssHalf)), sssPower) * sssScale * sssEdge;
            reflectedLight.directDiffuse += sssColor * directionalLights[i].color * sssAmount;
          }
        #endif
        #if NUM_SPOT_LIGHTS > 0
          for (int i = 0; i < NUM_SPOT_LIGHTS; i++) {
            vec3 sssToLight = spotLights[i].position - geometryPosition;
            vec3 sssL = normalize(sssToLight);
            float sssFalloff = getSpotAttenuation(spotLights[i].coneCos, spotLights[i].penumbraCos, dot(sssL, spotLights[i].direction))
              * getDistanceAttenuation(length(sssToLight), spotLights[i].distance, spotLights[i].decay);
            vec3 sssHalf = normalize(sssL + geometryNormal * sssDistortion);
            float sssAmount = pow(saturate(dot(geometryViewDir, -sssHalf)), sssPower) * sssScale * sssEdge;
            reflectedLight.directDiffuse += sssColor * spotLights[i].color * sssFalloff * sssAmount;
          }
        #endif`
      );
  };
  return mat;
}

// Spot lights copied from the Blender scene (Blender units/axes; converted below).
const BLENDER_LIGHTS = [
  // "Area": straight behind the hand, shining toward the camera (backlight)
  { color: '#ffffff', watts: 187.7, coneDeg: 133, blend: 1, location: [-1.0403, 2.716, 0.68631], rotationDeg: [90, 0, 180] },
  // "Area.001": above and slightly behind, angled down (purple rim)
  { color: '#6d28d9', watts: 94.9, coneDeg: 86.3, blend: 1, location: [-1.0497, 1.1483, 3.1781], rotationDeg: [-23.669, 0.66978, -0.29358] },
];
const LIGHT_GAIN = 1; // overall brightness multiplier for the Blender lights

// Blender is Z-up, three.js is Y-up: (x, y, z) -> (x, z, -y)
const toThreeAxes = ([x, y, z]) => new THREE.Vector3(x, z, -y);

const SPOT_LIGHTS = BLENDER_LIGHTS.map((light) => {
  // Blender spots shine down their local -Z axis. Blender's "XYZ Euler" applies X first, which is three's 'ZYX' order.
  const rot = light.rotationDeg.map(THREE.MathUtils.degToRad);
  const dirBlender = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(rot[0], rot[1], rot[2], 'ZYX'));
  const position = toThreeAxes(light.location);
  return {
    color: light.color,
    position,
    target: position.clone().add(toThreeAxes(dirBlender.toArray())),
    angle: THREE.MathUtils.degToRad(light.coneDeg) / 2, // Blender uses the full cone, three.js the half-angle
    penumbra: light.blend,
    candela: light.watts / (4 * Math.PI),
  };
});

// The Blender lights, placed in the model's own space so they move/turn/mirror with each hand
function HandLights({ scale }) {
  const targets = useMemo(() => SPOT_LIGHTS.map((l) => {
    const t = new THREE.Object3D();
    t.position.copy(l.target);
    return t;
  }), []);

  return SPOT_LIGHTS.map((l, i) => (
    <group key={i}>
      <primitive object={targets[i]} />
      <spotLight
        position={l.position}
        target={targets[i]}
        color={l.color}
        angle={l.angle}
        penumbra={l.penumbra}
        decay={2}
        // the hand is scaled up on screen, so distances grow; compensate to keep Blender's brightness
        intensity={l.candela * scale * scale * LIGHT_GAIN}
      />
    </group>
  ));
}

// Each hand sits in a viewport corner (anchor: -0.5..0.5) and is pulled inward toward the centre.
// `mirror` flips the left-hand model into a right hand.
// `nudge` fine-tunes the resting spot as a fraction of the viewport ([x, y], +y is up).
// `enter` is the extra x/y/z rotation (radians) each hand starts with and turns out of while sliding in.
const HANDS = [
  { key: 'left', anchor: [-0.5, -0.5], rotation: [0, 0, 0.35], enter: [0.9, -0.7, -0.45], mirror: false },
  { key: 'right', anchor: [0.5, 0.5], rotation: [0, 0, 0.35], enter: [-0.9, 0.7, -0.45], nudge: [-0.04, -0.19], mirror: true },
];

const SLIDE_DURATION = 3.2; // seconds
const REDUCED_MOTION =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Hand({ anchor, rotation, enter, nudge = [0, 0], mirror, inView }) {
  const { scene } = useGLTF(MODEL_URL, DRACO_URL);
  const { viewport, invalidate } = useThree();
  const group = useRef();
  const progress = useRef(REDUCED_MOTION ? 1 : 0);

  // Leaving the section resets the hand off-screen so the slide replays on the next visit
  useEffect(() => {
    if (!inView && !REDUCED_MOTION) progress.current = 0;
    invalidate();
  }, [inView, invalidate]);

  // Clone so both hands can share the loaded model; keeps the model's colour/roughness, adds subsurface
  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((obj) => {
      if (obj.isMesh) obj.material = addSubsurface(obj.material);
    });
    return clone;
  }, [scene]);

  const portrait = viewport.width < viewport.height;
  const scale = portrait ? viewport.width * 0.62 : Math.min(viewport.width, viewport.height * 1.8) * 0.36;
  const insetY = portrait ? 0.24 : 0.12;
  const x = (anchor[0] * 0.78 + nudge[0]) * viewport.width;
  const y = (anchor[1] * (1 - insetY * 2) + nudge[1]) * viewport.height;
  // Start fully outside its own side of the screen: left hand from the left, right hand from the right
  const startX = x + Math.sign(anchor[0]) * (viewport.width * 0.4 + scale);

  useFrame((_, delta) => {
    if (inView && progress.current < 1) {
      progress.current = Math.min(progress.current + Math.min(delta, 0.05) / SLIDE_DURATION, 1);
      invalidate();
    }
    // Exponential ease-out: quick entrance, then a long, gentle glide as the fingers come into view
    const p = progress.current;
    const ease = p >= 1 ? 1 : (1 - Math.pow(2, -8 * p)) / (1 - Math.pow(2, -8));
    group.current.position.x = startX + (x - startX) * ease;
    // Rotation settles on a softer curve, so the hand keeps gently turning while it glides in
    const turn = 1 - Math.pow(1 - p, 3);
    group.current.rotation.set(
      rotation[0] + enter[0] * (1 - turn),
      rotation[1] + enter[1] * (1 - turn),
      rotation[2] + enter[2] * (1 - turn)
    );
  });

  return (
    <group ref={group} position={[startX, y, 0]}>
      <group scale={[mirror ? -scale : scale, scale, scale]}>
        <Center>
          <primitive object={model} />
          <HandLights scale={scale} />
        </Center>
      </group>
    </group>
  );
}

const HandsHero = () => {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hands-hero" ref={sectionRef}>
      <h1 className="hands-hero-title">
        <span className="sr-only">Buzziwah, a digital marketing agency in Bengaluru: </span>
        We&rsquo;re the people
        <br />
        who think sharp
        <br />
        and move with swag.
      </h1>
      <div className="hands-hero-canvas" aria-hidden="true">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 10], fov: 35 }}
          gl={{ antialias: true, alpha: true }}
          frameloop="demand"
        >
          <Suspense fallback={null}>
            {/* Stand-in for Blender's default grey world; the real lighting comes from HandLights */}
            <ambientLight intensity={0.16} />
            {HANDS.map(({ key, ...hand }) => (
              <Hand key={key} {...hand} inView={inView} />
            ))}
          </Suspense>
        </Canvas>
      </div>
    </section>
  );
};

useGLTF.preload(MODEL_URL, DRACO_URL);

export default HandsHero;
