"use client";

/*
 * "Signal Foundry" hero scene — React Three Fiber + custom GLSL.
 * A glass conduit carries glowing lead packets: Inquiry → Enrich →
 * AI decision (prism) → Action (three branches) → Result (rising bars).
 * Scroll progress (0..1, owned by the DOM) moves the camera between stages.
 *
 * Premium look without a post-processing library:
 *  - aurora sky dome (fbm noise shader)
 *  - "data strands": additive tubes with travelling pulses + a wide halo tube (fake bloom)
 *  - packets and halos as additive soft-disc points
 *  - drifting dust particles for depth
 * Loaded via next/dynamic({ ssr:false }) on capable desktops only; all copy
 * lives in the DOM and the canvas is aria-hidden.
 */

import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Edges, Environment, Grid, Lightformer, PerformanceMonitor, RoundedBox } from "@react-three/drei";
import { easing } from "maath";

export type ProgressRef = { current: number };

const SIGNAL = new THREE.Color("#6ee7ff");
const DECISION = new THREE.Color("#9d8cff");
const RESULT = new THREE.Color("#c6ff5a");
const WHITE = new THREE.Color("#ffffff");

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

const MAIN = new THREE.CatmullRomCurve3([
  v(-8.2, 0.35, 0.2),
  v(-6.4, 0.05, 0.1),
  v(-4.6, -0.15, 0.25),
  v(-3.2, 0, 0),
  v(-1.6, 0.12, -0.15),
  v(0, 0, 0),
]);
const BRANCH_Y = [1.45, 0, -1.45];
const BRANCHES = BRANCH_Y.map(
  (y, i) =>
    new THREE.CatmullRomCurve3([
      v(0, 0, 0),
      v(1.3, y * 0.22, 0.05),
      v(2.7, y * 0.85, (i - 1) * 0.25),
      v(4.2, y, (i - 1) * 0.3),
      v(5.5, y * 0.45 + 0.6, (i - 1) * 0.2),
      v(6.1 + i * 0.38, 1.15, 0),
    ])
);
const ACTION_POINTS = BRANCHES.map((c) => c.getPoint(0.6));
const INTAKE = MAIN.getPointAt(0.22);
const ENRICH = v(-3.2, 0, 0);
const BAR_X = [6.1, 6.48, 6.86];
const BAR_H = [0.9, 1.45, 2.1];
const FLOOR_Y = -1.35;

/* Camera keyframes per stage: [position, look-at] */
const SHOTS: [THREE.Vector3, THREE.Vector3][] = [
  [v(-9.5, 4.2, 12.5), v(-3.2, -0.4, 0)], // 0 inquiry — wide establishing shot
  [v(-4.9, 1.7, 5.8), v(-4.2, 0, 0)], // 1 enrich
  [v(0.2, 1.5, 7.0), v(-1.7, 0, 0)], // 2 AI decision
  [v(1.4, 2.8, 8.6), v(2.2, 0, 0)], // 3 action
  [v(3.4, 1.9, 7.6), v(5.0, 0.2, 0)], // 4 result
];

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
/** 1 at stage k, falling to 0 one stage away */
const focus = (f: number, k: number) => Math.max(0, 1 - Math.abs(f - k));

// Scratch objects reused every frame (no per-frame allocation)
const pos = new THREE.Vector3();
const tgt = new THREE.Vector3();
const p = new THREE.Vector3();
const c = new THREE.Color();

/* ---------------------------- shaders ---------------------------- */

const NOISE = /* glsl */ `
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vnoise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    vec2 u = f*f*(3.0-2.0*f);
    return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y);
  }
  float fbm(vec2 p){ float s=0.0, a=0.5; for(int i=0;i<5;i++){ s+=a*vnoise(p); p*=2.03; a*=0.5; } return s; }
`;

const auroraMaterial = new THREE.ShaderMaterial({
  side: THREE.BackSide,
  depthWrite: false,
  uniforms: { uTime: { value: 0 } },
  vertexShader: /* glsl */ `
    varying vec3 vDir;
    void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: /* glsl */ `
    uniform float uTime;
    varying vec3 vDir;
    ${NOISE}
    void main(){
      vec2 q = vec2(atan(vDir.z, vDir.x) * 1.4, vDir.y * 2.6);
      float n = fbm(q + vec2(uTime * 0.015, -uTime * 0.01));
      float m = fbm(q * 1.7 - vec2(uTime * 0.01, 0.0) + n);
      float band = smoothstep(-0.35, 0.25, vDir.y) * (1.0 - smoothstep(0.35, 0.95, vDir.y));
      vec3 col = vec3(0.020, 0.027, 0.037);
      col += vec3(0.43, 0.91, 1.0) * 0.085 * smoothstep(0.35, 0.85, n) * band;
      col += vec3(0.62, 0.55, 1.0) * 0.075 * smoothstep(0.4, 0.9, m) * band;
      gl_FragColor = vec4(col, 1.0);
    }
  `,
});

function makeStrandMaterial(a: THREE.Color, b: THREE.Color, intensity: number, density: number, speed: number) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
    uniforms: {
      uTime: { value: 0 },
      uA: { value: a },
      uB: { value: b },
      uIntensity: { value: intensity },
      uDensity: { value: density },
      uSpeed: { value: speed },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying float vRim;
      void main(){
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vec3 n = normalize(normalMatrix * normal);
        vRim = 1.0 - abs(dot(n, normalize(-mv.xyz)));
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime, uIntensity, uDensity, uSpeed;
      uniform vec3 uA, uB;
      varying vec2 vUv;
      varying float vRim;
      void main(){
        float x = vUv.x * uDensity - uTime * uSpeed;
        float pulse = pow(1.0 - fract(x), 7.0);
        float centre = 1.0 - vRim;
        vec3 col = mix(uA, uB, vUv.x);
        float a = (0.10 + pulse * 1.4) * centre * uIntensity;
        gl_FragColor = vec4(col * a, a);
      }
    `,
  });
}

const glowPointMaterial = new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  toneMapped: false,
  uniforms: { uScale: { value: 1 } },
  vertexShader: /* glsl */ `
    attribute float aSize;
    attribute vec3 aColor;
    uniform float uScale;
    varying vec3 vColor;
    void main(){
      vColor = aColor;
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = aSize * uScale * (300.0 / -mv.z);
      gl_Position = projectionMatrix * mv;
    }
  `,
  fragmentShader: /* glsl */ `
    varying vec3 vColor;
    void main(){
      float d = length(gl_PointCoord - 0.5) * 2.0;
      float core = smoothstep(0.32, 0.0, d);
      float halo = pow(max(0.0, 1.0 - d), 3.0) * 0.55;
      float a = core + halo;
      if (a < 0.003) discard;
      gl_FragColor = vec4(vColor * a, a);
    }
  `,
});

const dustMaterial = new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  uniforms: { uTime: { value: 0 }, uScale: { value: 1 } },
  vertexShader: /* glsl */ `
    attribute float aPhase;
    uniform float uTime, uScale;
    varying float vA;
    void main(){
      vec3 pp = position;
      float t = uTime * 0.12 + aPhase * 6.2831;
      pp += vec3(sin(t + pp.y * 0.6), cos(t * 0.8 + pp.x * 0.4), sin(t * 0.6 + pp.z)) * 0.25;
      vec4 mv = modelViewMatrix * vec4(pp, 1.0);
      gl_PointSize = (1.2 + aPhase * 2.2) * uScale * (60.0 / -mv.z);
      vA = 0.25 + 0.35 * sin(t * 2.0) * sin(t * 2.0);
      gl_Position = projectionMatrix * mv;
    }
  `,
  fragmentShader: /* glsl */ `
    varying float vA;
    void main(){
      float d = length(gl_PointCoord - 0.5) * 2.0;
      float a = smoothstep(1.0, 0.0, d) * vA;
      gl_FragColor = vec4(vec3(0.75, 0.92, 1.0) * a, a);
    }
  `,
});

/* --------------------------- components -------------------------- */

function CameraRig({ progress }: { progress: ProgressRef }) {
  const look = useRef(SHOTS[0][1].clone());
  useFrame((state, delta) => {
    const f = progress.current * (SHOTS.length - 1);
    const i = Math.min(SHOTS.length - 2, Math.floor(f));
    const t = smooth(0.2, 0.8, f - i); // hold on each stage, travel between
    pos.lerpVectors(SHOTS[i][0], SHOTS[i + 1][0], t);
    tgt.lerpVectors(SHOTS[i][1], SHOTS[i + 1][1], t);
    pos.x += state.pointer.x * 0.35;
    pos.y += state.pointer.y * 0.2;
    easing.damp3(state.camera.position, pos, 0.45, delta);
    easing.damp3(look.current, tgt, 0.45, delta);
    state.camera.lookAt(look.current);
  });
  return null;
}

function Aurora() {
  useFrame((state) => {
    auroraMaterial.uniforms.uTime.value = state.clock.elapsedTime;
  });
  return (
    <mesh material={auroraMaterial} frustumCulled={false}>
      <sphereGeometry args={[40, 48, 24]} />
    </mesh>
  );
}

/** Glass shell + glowing data strand + wide halo (fake bloom) along one curve. */
function Conduit({
  curve,
  radius,
  from,
  to,
  speed,
}: {
  curve: THREE.Curve<THREE.Vector3>;
  radius: number;
  from: THREE.Color;
  to: THREE.Color;
  speed: number;
}) {
  const shell = useMemo(() => new THREE.TubeGeometry(curve, 180, radius, 28, false), [curve, radius]);
  const core = useMemo(() => new THREE.TubeGeometry(curve, 180, radius * 0.22, 10, false), [curve, radius]);
  const halo = useMemo(() => new THREE.TubeGeometry(curve, 180, radius * 1.9, 16, false), [curve, radius]);
  const coreMat = useMemo(() => makeStrandMaterial(from, to, 1.0, 3.0, speed), [from, to, speed]);
  const haloMat = useMemo(() => makeStrandMaterial(from, to, 0.16, 3.0, speed), [from, to, speed]);

  const coreRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    for (const m of [coreRef.current, haloRef.current]) {
      if (m) (m.material as THREE.ShaderMaterial).uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <group>
      <mesh geometry={shell}>
        <meshPhysicalMaterial
          color="#bfefff"
          transparent
          opacity={0.13}
          roughness={0.06}
          envMapIntensity={2.4}
          clearcoat={1}
          clearcoatRoughness={0.04}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh ref={coreRef} geometry={core} material={coreMat} />
      <mesh ref={haloRef} geometry={halo} material={haloMat} />
    </group>
  );
}

/** Lead packets: additive glowing points riding the pipeline. */
function Packets({ count = 48 }: { count?: number }) {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute("aColor", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute("aSize", new THREE.BufferAttribute(new Float32Array(count), 1));
    return g;
  }, [count]);

  const ref = useRef<THREE.Points>(null);

  useFrame((state) => {
    const g = ref.current?.geometry;
    if (!g) return;
    const time = state.clock.elapsedTime * 0.05;
    const P = g.attributes.position as THREE.BufferAttribute;
    const C = g.attributes.aColor as THREE.BufferAttribute;
    const S = g.attributes.aSize as THREE.BufferAttribute;
    for (let i = 0; i < count; i++) {
      const u = (i / count + time) % 1;
      if (u < 0.5) MAIN.getPointAt(u / 0.5, p);
      else BRANCHES[i % 3].getPointAt((u - 0.5) / 0.5, p);
      // signal → enriched (brighter) → decision → result
      if (u < 0.25) c.copy(SIGNAL);
      else if (u < 0.5) c.copy(SIGNAL).lerp(WHITE, smooth(0.25, 0.32, u) * 0.6);
      else if (u < 0.75) c.copy(DECISION);
      else c.copy(DECISION).lerp(RESULT, smooth(0.75, 0.95, u));
      P.setXYZ(i, p.x, p.y, p.z);
      C.setXYZ(i, c.r, c.g, c.b);
      S.setX(i, 0.55 * smooth(0, 0.04, u) * (1 - smooth(0.96, 1, u)) * (u > 0.28 && u < 0.5 ? 1.3 : 1));
    }
    P.needsUpdate = true;
    C.needsUpdate = true;
    S.needsUpdate = true;
  });

  return <points ref={ref} geometry={geo} material={glowPointMaterial} frustumCulled={false} />;
}

const HALO_SPOTS = [
  { at: INTAKE, color: SIGNAL, size: 3.2, stage: 0 },
  { at: ENRICH, color: SIGNAL, size: 3.0, stage: 1 },
  { at: v(0, 0, 0), color: DECISION, size: 5.5, stage: 2 },
  ...ACTION_POINTS.map((a) => ({ at: a, color: SIGNAL, size: 2.4, stage: 3 })),
  { at: v(6.48, 0.2, 0), color: RESULT, size: 5.0, stage: 4 },
];

/** Soft glow halos behind key objects; the active stage's halo brightens. */
function Halos({ progress }: { progress: ProgressRef }) {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(HALO_SPOTS.flatMap((s) => s.at.toArray())), 3));
    g.setAttribute("aColor", new THREE.BufferAttribute(new Float32Array(HALO_SPOTS.length * 3), 3));
    g.setAttribute("aSize", new THREE.BufferAttribute(new Float32Array(HALO_SPOTS.map((s) => s.size)), 1));
    return g;
  }, []);

  const ref = useRef<THREE.Points>(null);

  useFrame(() => {
    const g = ref.current?.geometry;
    if (!g) return;
    const f = progress.current * 4;
    const C = g.attributes.aColor as THREE.BufferAttribute;
    HALO_SPOTS.forEach((s, i) => {
      const k = 0.16 + 0.5 * focus(f, s.stage);
      C.setXYZ(i, s.color.r * k, s.color.g * k, s.color.b * k);
    });
    C.needsUpdate = true;
  });

  return <points ref={ref} geometry={geo} material={glowPointMaterial} frustumCulled={false} />;
}

function Dust({ count = 900 }: { count?: number }) {
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const P = new Float32Array(count * 3);
    const A = new Float32Array(count);
    // deterministic pseudo-random spread (stable across renders)
    for (let i = 0; i < count; i++) {
      const r = (n: number) => {
        const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
        return x - Math.floor(x);
      };
      P[i * 3] = -12 + r(1) * 24;
      P[i * 3 + 1] = -2 + r(2) * 8;
      P[i * 3 + 2] = -8 + r(3) * 12;
      A[i] = r(4);
    }
    g.setAttribute("position", new THREE.BufferAttribute(P, 3));
    g.setAttribute("aPhase", new THREE.BufferAttribute(A, 1));
    return g;
  }, [count]);

  useFrame((state) => {
    dustMaterial.uniforms.uTime.value = state.clock.elapsedTime;
  });
  return <points geometry={geo} material={dustMaterial} frustumCulled={false} />;
}

function Intake({ progress }: { progress: ProgressRef }) {
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  const ring = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    const f = progress.current * 4;
    if (mat.current) mat.current.opacity = 0.45 + 0.55 * focus(f, 0);
    if (ring.current) ring.current.rotation.z += delta * 0.4;
  });
  return (
    <group position={INTAKE} rotation={[0, Math.PI / 2, 0]}>
      <mesh ref={ring}>
        <torusGeometry args={[0.42, 0.016, 12, 96]} />
        <meshBasicMaterial ref={mat} color={SIGNAL} transparent toneMapped={false} />
      </mesh>
      <mesh>
        <torusGeometry args={[0.6, 0.005, 8, 96]} />
        <meshBasicMaterial color="#3b5560" toneMapped={false} />
      </mesh>
    </group>
  );
}

function EnrichRings({ progress }: { progress: ProgressRef }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    const f = progress.current * 4;
    const speed = 0.25 + 1.2 * focus(f, 1);
    group.current?.children.forEach((child, i) => {
      child.rotation.x += delta * speed * (i % 2 ? 1 : -1);
      child.rotation.y += delta * speed * 0.6;
    });
  });
  return (
    <group ref={group} position={ENRICH}>
      {[0.44, 0.56, 0.68].map((r, i) => (
        <mesh key={r} rotation={[i * 0.9, i * 0.5, 0]}>
          <torusGeometry args={[r, 0.007, 8, 128]} />
          <meshBasicMaterial color={i === 1 ? SIGNAL : "#9aa3ad"} toneMapped={false} transparent opacity={0.9} />
        </mesh>
      ))}
    </group>
  );
}

function Prism({ progress }: { progress: ProgressRef }) {
  const shell = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.MeshStandardMaterial>(null);
  useFrame((state, delta) => {
    const f = progress.current * 4;
    if (shell.current) {
      shell.current.rotation.y += delta * 0.3;
      shell.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.15;
    }
    if (core.current) core.current.emissiveIntensity = 1.4 + 3 * focus(f, 2);
  });
  return (
    <group>
      <mesh ref={shell} scale={[1, 1.25, 1]}>
        <octahedronGeometry args={[0.8, 0]} />
        <meshPhysicalMaterial
          color="#cbbcff"
          transparent
          opacity={0.2}
          roughness={0.05}
          iridescence={0.8}
          envMapIntensity={2.6}
          clearcoat={1}
          flatShading
          depthWrite={false}
        />
        <Edges threshold={15} color="#c4b5fd" />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.22, 1]} />
        <meshStandardMaterial ref={core} color="#1b1530" emissive={DECISION} toneMapped={false} />
      </mesh>
      <pointLight color={DECISION} intensity={6} distance={4} />
    </group>
  );
}

function ActionNodes({ progress }: { progress: ProgressRef }) {
  const mats = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  useFrame((state) => {
    const f = progress.current * 4;
    mats.current.forEach((m, i) => {
      if (!m) return;
      const pulse = 0.5 + 0.5 * Math.sin(state.clock.elapsedTime * 2 + i * 1.3);
      m.emissiveIntensity = 0.3 + (0.8 + pulse) * focus(f, 3);
    });
  });
  return (
    <>
      {ACTION_POINTS.map((pt, i) => (
        <RoundedBox key={i} position={pt} args={[0.38, 0.38, 0.38]} radius={0.07} smoothness={4}>
          <meshStandardMaterial
            ref={(m) => {
              mats.current[i] = m;
            }}
            color="#10151b"
            metalness={0.7}
            roughness={0.22}
            emissive={SIGNAL}
          />
        </RoundedBox>
      ))}
    </>
  );
}

function ResultBars({ progress }: { progress: ProgressRef }) {
  const bars = useRef<(THREE.Mesh | null)[]>([]);
  useFrame((_, delta) => {
    const f = progress.current * 4;
    const grow = 0.22 + 0.78 * smooth(2.8, 3.8, f);
    bars.current.forEach((b, i) => {
      if (!b) return;
      easing.damp(b.scale, "y", BAR_H[i] * grow, 0.3, delta);
      b.position.y = FLOOR_Y + b.scale.y / 2;
    });
  });
  return (
    <group>
      {BAR_X.map((x, i) => (
        <mesh
          key={x}
          ref={(m) => {
            bars.current[i] = m;
          }}
          position={[x, FLOOR_Y + 0.1, 0]}
          scale={[1, 0.2, 1]}
        >
          <boxGeometry args={[0.26, 1, 0.26]} />
          <meshStandardMaterial color="#1a2410" emissive={RESULT} emissiveIntensity={0.6 + i * 0.18} roughness={0.35} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function Scene({ progress }: { progress: ProgressRef }) {
  return (
    <>
      <color attach="background" args={["#07090c"]} />
      <fog attach="fog" args={["#07090c", 10, 28]} />
      <Aurora />
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} />

      {/* Studio reflections baked from light cards — no HDR download */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 5, -6]} scale={[14, 2, 1]} color="#cfefff" />
        <Lightformer form="rect" intensity={1.5} position={[-6, 1, 3]} scale={[4, 6, 1]} color="#9d8cff" />
        <Lightformer form="rect" intensity={1.2} position={[7, 2, 2]} scale={[3, 5, 1]} color="#6ee7ff" />
      </Environment>

      <Conduit curve={MAIN} radius={0.2} from={SIGNAL} to={WHITE} speed={0.35} />
      {BRANCHES.map((b, i) => (
        <Conduit key={i} curve={b} radius={0.12} from={DECISION} to={RESULT} speed={0.45 + i * 0.05} />
      ))}

      <Dust />
      <Packets />
      <Halos progress={progress} />
      <Intake progress={progress} />
      <EnrichRings progress={progress} />
      <Prism progress={progress} />
      <ActionNodes progress={progress} />
      <ResultBars progress={progress} />

      <Grid
        position={[0, FLOOR_Y, 0]}
        args={[40, 40]}
        infiniteGrid
        cellSize={0.5}
        cellThickness={0.5}
        cellColor="#141a20"
        sectionSize={2.5}
        sectionThickness={0.8}
        sectionColor="#1d2a33"
        fadeDistance={22}
        fadeStrength={1.6}
      />

      <CameraRig progress={progress} />
    </>
  );
}

export default function PipelineScene({
  progress,
  active = true,
}: {
  progress: ProgressRef;
  /** false pauses rendering (off-screen) */
  active?: boolean;
}) {
  const [dpr, setDpr] = useState<number | [number, number]>([1, 1.5]);
  return (
    <Canvas
      dpr={dpr}
      frameloop={active ? "always" : "never"}
      camera={{ position: SHOTS[0][0].toArray(), fov: 34, near: 0.1, far: 90 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        // keep point sizes consistent across pixel ratios
        glowPointMaterial.uniforms.uScale.value = gl.getPixelRatio();
        dustMaterial.uniforms.uScale.value = gl.getPixelRatio();
      }}
      aria-hidden
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr([1, 1.5])} flipflops={3} onFallback={() => setDpr(1)} />
      <Scene progress={progress} />
    </Canvas>
  );
}
