"use client";
import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/* One row per moment of the page. at: scroll progress 0 to 4. turn and tilt: camera angle in degrees. far: distance.
   open: how far the parts are apart. x and y: object right and down from the middle. up: the same for phones. aim: what the camera looks at (front to back).
   key, rim, warm: light strength. */
const shots = [
  { at: 0.0, turn: 46, tilt: 12, far: 13.4, open: 0.0, x: 0.27, y: 0.13, up: -0.045, aim: 0.7, key: 3.2, rim: 5, warm: 0 },
  { at: 1.0, turn: 58, tilt: 13, far: 14.8, open: 1.0, x: 0.16, y: 0.04, up: 0.2, aim: 1.5, key: 2.8, rim: 7, warm: 0 },
  { at: 1.4, turn: 64, tilt: 12, far: 15.0, open: 1.0, x: 0.16, y: 0.04, up: 0.2, aim: 1.6, key: 3.0, rim: 6, warm: 0.3 },
  { at: 1.75, turn: 44, tilt: 15, far: 15.6, open: 1.0, x: 0.17, y: 0.02, up: 0.2, aim: 1.6, key: 3.2, rim: 5, warm: 0.4 },
  { at: 2.0, turn: -52, tilt: 10, far: 15.4, open: 0.9, x: 0.18, y: 0.02, up: 0.2, aim: 1.5, key: 3.0, rim: 7, warm: 0.2 },
  { at: 2.5, turn: -92, tilt: 17, far: 13.6, open: 0.45, x: -0.04, y: 0.02, up: -0.2, aim: 1.0, key: 3.2, rim: 5, warm: 0.1 },
  { at: 3.0, turn: -128, tilt: 24, far: 11.8, open: 0.0, x: -0.22, y: 0.03, up: 0.2, aim: 0.6, key: 3.4, rim: 4, warm: 0 },
  { at: 3.5, turn: -205, tilt: 18, far: 12.4, open: 0.12, x: -0.2, y: 0.03, up: -0.2, aim: 0.6, key: 3.0, rim: 5, warm: 0.6 },
  { at: 4.0, turn: -334, tilt: 5, far: 9.8, open: 0.0, x: 0.22, y: 0.04, up: 0.22, aim: 0.9, key: 2.2, rim: 3, warm: 5 },
];

const names = Object.keys(shots[0]).filter((name) => name !== "at");
function shotAt(p, out) {
  let i = 0;
  while (i < shots.length - 2 && p >= shots[i + 1].at) i++;
  const from = shots[i];
  const to = shots[i + 1];
  const t = THREE.MathUtils.smoothstep(p, from.at, to.at);
  names.forEach((name) => { out[name] = from[name] + (to[name] - from[name]) * t; });
  return out;
}

const purple = { color: "#6a35f5", metalness: 0.55, roughness: 0.3 };
const deep = { color: "#3a1f8f", metalness: 0.6, roughness: 0.35 };
const ink = { color: "#1c1430", metalness: 0.5, roughness: 0.38 };
const cream = { color: "#efe4ff", metalness: 0.1, roughness: 0.45 };
const gold = { color: "#ffc670", metalness: 0.95, roughness: 0.22 };

// Every part knows where it flies when the camera opens (away) and which text it belongs to (focus).
function Part({ away, focus = -1, anchor, children }) {
  return <group userData={{ away: new THREE.Vector3(...away), focus, anchor }}>{children}</group>;
}
function Tube({ at, r, r2 = r, h, look, open = false, sides = 64 }) {
  return <mesh position={at} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[r2, r, h, sides, 1, open]} /><meshStandardMaterial {...look} side={open ? THREE.DoubleSide : THREE.FrontSide} /></mesh>;
}
function Glass({ at, r }) {
  return <mesh position={at} scale={[1, 1, 0.26]}><sphereGeometry args={[r, 48, 32]} /><meshPhysicalMaterial color="#b89bff" transparent opacity={0.42} roughness={0.03} metalness={0} clearcoat={1} iridescence={1} iridescenceIOR={1.7} /></mesh>;
}
function Block({ at, size, look, round = 0.08 }) {
  const shape = useMemo(() => new RoundedBoxGeometry(...size, 5, round), [size, round]);
  return <mesh position={at} geometry={shape}><meshStandardMaterial {...look} /></mesh>;
}

const S = { shell: [0.52, 1.5, 2.1], core: [0.5, 1.06, 1.5], bridge: [0.36, 0.5, 1.3], base: [0.95, 0.14, 1.8], panel: [0.05, 0.62, 0.95], monitor: [0.12, 0.86, 1.32], screen: [0.03, 0.7, 1.14], arm: [0.5, 0.1, 0.1] };

function Reel({ at }) {
  const shape = useMemo(() => {
    const disc = new THREE.Shape().absarc(0, 0, 0.7, 0, Math.PI * 2);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      disc.holes.push(new THREE.Path().absarc(Math.cos(a) * 0.4, Math.sin(a) * 0.4, 0.165, 0, Math.PI * 2, true));
    }
    return new THREE.ExtrudeGeometry(disc, { depth: 0.05, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 3, curveSegments: 40 });
  }, []);
  return (
    <group position={at} rotation={[0, Math.PI / 2, 0]}>
      <mesh geometry={shape} position={[0, 0, 0.13]}><meshStandardMaterial {...cream} /></mesh>
      <mesh geometry={shape} position={[0, 0, -0.18]}><meshStandardMaterial {...cream} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.6, 0.6, 0.24, 64]} /><meshStandardMaterial {...ink} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.11, 0.11, 0.48, 32]} /><meshStandardMaterial {...gold} /></mesh>
    </group>
  );
}

function Model({ rig }) {
  return (
    <group ref={rig} position={[0, -0.25, 0]}>
      {/* the heart: story */}
      <Part away={[0, 0, 0]} focus={0} anchor={[0, 0.05, 0.3]}>
        <Block at={[0, 0, 0]} size={S.core} look={ink} />
        <mesh position={[0, 0.05, 0]}><icosahedronGeometry args={[0.42, 5]} /><meshStandardMaterial color="#c9b0ff" emissive="#8a4dff" emissiveIntensity={2.2} roughness={0.25} userData={{ glow: 2.2 }} /></mesh>
      </Part>
      {/* two halves of the body */}
      <Part away={[1.35, -0.1, -0.95]}>
        <Block at={[0.28, 0, 0]} size={S.shell} look={purple} round={0.16} />
        <Block at={[0.55, -0.12, -0.4]} size={S.panel} look={ink} round={0.02} />
        <group position={[0.56, -0.1, 0.55]} rotation={[0, Math.PI / 2, 0]}><Tube at={[0, 0, 0]} r={0.24} h={0.12} look={gold} /><Tube at={[0, 0, 0.05]} r={0.11} h={0.1} look={ink} /></group>
        <group position={[0.55, 0.45, 0.62]} rotation={[0, Math.PI / 2, 0]}><Tube at={[0, 0, 0]} r={0.06} h={0.08} look={cream} /><Tube at={[0.2, 0, 0]} r={0.06} h={0.08} look={cream} /></group>
      </Part>
      <Part away={[-1.05, 0, -0.35]}><Block at={[-0.28, 0, 0]} size={S.shell} look={purple} round={0.16} /></Part>
      <Part away={[0, -0.75, 0]}><Block at={[0, -0.82, 0]} size={S.base} look={ink} round={0.04} /><group position={[0, -0.98, 0]} rotation={[Math.PI / 2, 0, 0]}><Tube at={[0, 0, 0]} r={0.36} r2={0.3} h={0.2} look={gold} /></group></Part>
      {/* lens: cast and scenes */}
      <Part away={[0, 0, 0.3]} focus={1}><Tube at={[0, 0.08, 1.12]} r={0.6} h={0.18} look={deep} /></Part>
      <Part away={[0, 0, 0.75]} focus={1}><Tube at={[0, 0.08, 1.46]} r={0.5} h={0.52} look={ink} /><Tube at={[0, 0.08, 1.4]} r={0.53} h={0.1} look={deep} /></Part>
      <Part away={[0, 0, 1.35]} focus={1}><Glass at={[0, 0.08, 1.62]} r={0.46} /></Part>
      <Part away={[0, 0, 1.75]} focus={1} anchor={[0, 0.08, 1.8]}><Tube at={[0, 0.08, 1.78]} r={0.57} h={0.12} look={gold} /></Part>
      <Part away={[0, 0, 2.05]} focus={1}><Tube at={[0, 0.08, 2.04]} r={0.58} r2={0.66} h={0.42} look={ink} open /><Tube at={[0, 0.08, 2.0]} r={0.63} h={0.08} look={deep} open /></Part>
      <Part away={[0, 0, 2.65]} focus={1}><Glass at={[0, 0.08, 2.2]} r={0.6} /></Part>
      <Part away={[0, 0, 3.1]} focus={1}><group rotation={[0, 0, Math.PI / 4]} position={[0.057, 0.023, 0]}><Tube at={[0, 0, 2.52]} r={0.86} r2={1.12} h={0.46} look={ink} sides={4} open /></group></Part>
      {/* microphone: voices and sound */}
      <Part away={[1.25, 0.75, 0.9]} focus={2} anchor={[0.72, 0.98, 0.9]}>
        <mesh position={[0.72, 0.98, 0.75]} rotation={[Math.PI / 2, 0, 0]}><capsuleGeometry args={[0.13, 1.25, 12, 32]} /><meshStandardMaterial {...cream} roughness={0.9} /></mesh>
        <Tube at={[0.72, 0.98, -0.05]} r={0.09} h={0.5} look={gold} />
        <Block at={[0.55, 0.84, 0.3]} size={S.arm} look={ink} round={0.03} />
      </Part>
      {/* film reels: edit */}
      <Part away={[0, 0.5, 0]}><Block at={[0, 0.9, -0.05]} size={S.bridge} look={deep} /></Part>
      <Part away={[0, 1.0, -0.65]} focus={3}><Reel at={[0, 1.5, -0.78]} /></Part>
      <Part away={[0, 1.25, 0.2]} focus={3} anchor={[0, 1.5, 0.68]}><Reel at={[0, 1.5, 0.68]} /></Part>
      {/* monitor: test clips */}
      <Part away={[-1.5, 0.35, -0.2]} focus={4} anchor={[-0.86, 0.3, -0.25]}>
        <Block at={[-0.68, 0.3, -0.25]} size={S.arm} look={gold} round={0.03} />
        <Block at={[-0.86, 0.3, -0.25]} size={S.monitor} look={ink} round={0.05} />
        <mesh position={[-0.93, 0.3, -0.25]}><boxGeometry args={S.screen} /><meshStandardMaterial color="#8f66ff" emissive="#7d4dff" emissiveIntensity={0.9} roughness={0.2} userData={{ glow: 0.9 }} /></mesh>
        <mesh position={[-0.955, 0.12, -0.05]} rotation={[0, -Math.PI / 2, 0]}><circleGeometry args={[0.17, 40]} /><meshStandardMaterial color="#ffd392" emissive="#ffb950" emissiveIntensity={0.7} userData={{ glow: 0.7 }} /></mesh>
      </Part>
    </group>
  );
}

function Director({ flowRef, lineRef, ringRef, onReady, onSlow }) {
  const rig = useRef(null);
  const key = useRef(null);
  const rim = useRef(null);
  const warm = useRef(null);
  const { gl, invalidate, setDpr } = useThree();
  const live = useRef({ p: 0, x0: 0, y0: 0, frames: 0, time: 0, strikes: 0, shown: false, spot: new THREE.Vector3() });

  useEffect(() => {
    const state = flowRef.current;
    state.wake = invalidate;
    const lost = (event) => { event.preventDefault(); onSlow(); };
    gl.domElement.addEventListener("webglcontextlost", lost);
    return () => { state.wake = () => {}; gl.domElement.removeEventListener("webglcontextlost", lost); };
  }, [flowRef, gl, invalidate, onSlow]);

  useFrame(({ camera, size }, delta) => {
    const now = live.current;
    const { spot } = now;
    const { p, focus, x, y } = flowRef.current;
    const step = Math.min(delta, 0.05);
    const ease = 1 - Math.exp(-7 * step);
    now.p += (p - now.p) * ease;
    now.x0 += (x - now.x0) * ease;
    now.y0 += (y - now.y0) * ease;
    shotAt(now.p, now);

    // Camera orbit. Tall screens step back and move the object to wherever there are no words.
    const tall = size.width < size.height;
    const shape = size.width / size.height;
    const back = Math.max((tall ? 0.92 : shape < 1.6 ? 2 : 1.68) / shape, 1);
    const far = now.far * back * (shape < 1.6 ? 1 + now.open * 0.24 : 1);
    const turn = THREE.MathUtils.degToRad(now.turn + now.x0 * 14);
    const tilt = THREE.MathUtils.degToRad(now.tilt + now.y0 * 8);
    const lift = 0.15 + now.open * 0.35;
    camera.position.set(Math.sin(turn) * Math.cos(tilt) * far, Math.sin(tilt) * far + lift, Math.cos(turn) * Math.cos(tilt) * far + now.aim);
    camera.lookAt(0, lift, now.aim);
    camera.setViewOffset(size.width, size.height, tall ? 0 : -now.x * size.width, size.height * (tall ? now.up : -now.y), size.width, size.height);

    // Parts fly apart. The part you are reading about lights up, the rest steps back.
    let anchor = null;
    let moving = Math.abs(p - now.p) > 0.0004 || Math.abs(x - now.x0) + Math.abs(y - now.y0) > 0.002;
    rig.current.children.forEach((part) => {
      const data = part.userData;
      const on = focus >= 0 && data.focus === focus;
      if (on && data.anchor) anchor = part;
      part.position.copy(data.away).multiplyScalar(now.open);
      const level = focus < 0 ? 1 : on ? 1.12 : 0.34;
      data.level = data.level ?? 1;
      if (Math.abs(level - data.level) > 0.004) moving = true;
      data.level += (level - data.level) * ease;
      part.traverse(({ material }) => {
        if (!material) return;
        const kept = material.userData;
        kept.base = kept.base ?? material.color.clone();
        material.color.copy(kept.base).multiplyScalar(data.level);
        if (kept.glow) material.emissiveIntensity = kept.glow * data.level;
      });
    });
    key.current.intensity = now.key;
    rim.current.intensity = now.rim;
    warm.current.intensity = now.warm;

    // Line from the active text to its part.
    if (anchor && lineRef.current && ringRef.current) {
      spot.fromArray(anchor.userData.anchor);
      anchor.localToWorld(spot).project(camera);
      const px = (spot.x * 0.5 + 0.5) * size.width;
      const py = (-spot.y * 0.5 + 0.5) * size.height;
      const name = document.querySelector("#craft [data-active] h3")?.getBoundingClientRect();
      ringRef.current.setAttribute("cx", px);
      ringRef.current.setAttribute("cy", py);
      if (name) {
        // Straight along the text first, then up or down to the part, so it never crosses a word.
        const mid = name.top + name.height / 2;
        const bend = Math.max(name.left + 410, name.right + 14);
        const long = Math.hypot(px - bend, py - mid) || 1;
        const end = `${px - ((px - bend) / long) * 13},${py - ((py - mid) / long) * 13}`;
        lineRef.current.setAttribute("points", `${name.right + 14},${mid} ${bend},${mid} ${end}`);
      }
    }

    if (!now.shown) { now.shown = true; onReady(); }

    // Speed check: first draw fewer pixels, then switch to the still version.
    if (delta < 0.25 && !new URLSearchParams(window.location.search).has("view")) {
      now.frames += 1;
      now.time += delta;
      if (now.frames === 50) {
        if (now.time / 50 > 1 / 24) {
          now.strikes += 1;
          if (now.strikes === 1) setDpr(1);
          if (now.strikes === 3) onSlow();
        } else now.strikes = 0;
        now.frames = 0;
        now.time = 0;
      }
    }
    if (moving) invalidate();
  });

  return (
    <>
      <directionalLight ref={key} position={[5, 7, 6]} color="#fff4ea" />
      <directionalLight ref={rim} position={[-6, 3, -5]} color="#9a6bff" />
      <directionalLight position={[-4, -2, 6]} intensity={1.1} color="#c7b2ff" />
      <directionalLight ref={warm} position={[2, 1, 8]} color="#ffbe6b" />
      <Model rig={rig} />
    </>
  );
}

// Soft studio reflections, made in code. No image file to download.
function addReflections({ gl, scene }) {
  const maker = new THREE.PMREMGenerator(gl);
  scene.environment = maker.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  maker.dispose();
}

export default function Scene(props) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.75]}
      onCreated={addReflections}
      camera={{ fov: 28, near: 0.5, far: 80 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.35 }}
    >
      <Director {...props} />
    </Canvas>
  );
}