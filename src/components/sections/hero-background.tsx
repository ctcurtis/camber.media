"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { LineSegments2 } from "three/examples/jsm/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { HalftonePass } from "three/examples/jsm/postprocessing/HalftonePass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { HERO_BACKGROUND } from "@/components/sections/hero-background.constants";

export { HERO_BACKGROUND };

// Maps a greyscale halftone (black dots on white) onto two brand colours:
// coverage 0 -> ink, coverage 1 -> paper. Colours are supplied in linear space
// so the trailing OutputPass converts them correctly for display.
const HalftoneTintShader = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    inkColor: { value: new THREE.Color() },
    paperColor: { value: new THREE.Color() },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform vec3 inkColor;
    uniform vec3 paperColor;
    varying vec2 vUv;
    void main() {
      vec4 texel = texture2D(tDiffuse, vUv);
      float coverage = dot(texel.rgb, vec3(0.299, 0.587, 0.114));
      gl_FragColor = vec4(mix(inkColor, paperColor, coverage), 1.0);
    }
  `,
};

// ---------------------------------------------------------------------------
// Tweak everything about the connected line field here.
// ---------------------------------------------------------------------------
const CONFIG = {
  // Field layout
  grid: 190, // points per side (total = grid × grid)
  xSpacing: 0.6, // distance between points along the x axis (smaller = tighter)
  ySpacing: 0.5, // distance between points along the z axis / line direction (smaller = tighter)

  // Motion
  speed: 0.5, // global animation speed multiplier (0 = frozen)
  waveHeight: 1.5, // vertical travel of the waves

  // Concentric waves that expand outward from the centre of the field. Each
  // layer: radial frequency (ring spacing), travel speed, amplitude.
  rings: [
    { freq: 0.5, speed: 1.0, amp: 0.6 },
    { freq: 0.28, speed: 0.6, amp: 0.5 },
  ],
  // A gentle angular undulation so the rings aren't perfectly circular.
  swirl: { lobes: 5, freq: 0.22, speed: 0.5, amp: 0.16 },

  // Pointer interaction: the cursor projects onto the wave plane and pushes up
  // a soft swell ringed by an animated ripple that follows the mouse.
  pointer: {
    radius: 2, // world-space reach of the disturbance (larger = broader swell)
    lift: 0.6, // height of the swell directly under the cursor
    rippleAmp: 0.25, // strength of the concentric ripple around the cursor
    rippleFreq: 1.4, // ripple wavelength (higher = tighter rings)
    rippleSpeed: 6, // ripple travel speed
    ease: 0.12, // 0..1 follow/settle smoothing (lower = laggier, floatier)
  },

  // Look
  background: HERO_BACKGROUND,
  // Lines fade from a soft trough tone to a darker crest tone so the ridges
  // read as bright topographic contours.
  lineColors: { trough: "#000", crest: "#aaa" },
  lineWidth: 0.0, // screen-space thickness in px (LineMaterial)
  // Phong-shaded wave surface tones (troughs -> crests) plus material response.
  // A wide tonal range makes the halftone dots swing from tiny (bright crests)
  // to full (dark troughs), so the dot sizes vary more.
  surfaceColors: { trough: "#726c62", crest: "#ffffff" },
  surfaceShininess: 40,
  surfaceSpecular: "#ffffff",
  // Lighting for the Phong surface.
  ambientIntensity: 0.45,
  keyLight: {
    color: "#ffffff",
    intensity: 1.15,
    position: [-6, 10, 8] as [number, number, number],
  },
  fillLight: {
    color: "#f6f0e2",
    intensity: 0.35,
    position: [8, 4, -6] as [number, number, number],
  },
  fogNear: 8,
  fogFar: 38,
  cameraPosition: [0, 7.5, 13] as [number, number, number],
  cameraFov: 42,

  // Halftone post-processing. shape: 1=dot, 2=ellipse, 3=line, 4=square.
  // A greyscale dot mask that a tint pass recolours into the brand green.
  halftone: {
    shape: 1, // round dots
    radius: 22, // coarser grid — dots sit further apart
    scatter: 0, // jitter the dot grid (0..1) so it reads loose, not rigid
    // Screen angle. In greyscale mode only the R channel angle is used.
    rotateR: Math.PI / 4,
    rotateG: Math.PI / 4,
    rotateB: Math.PI / 4,
    greyscale: true, // single-ink mask, coloured by the tint pass below
    blending: 1, // full halftone, no blend-back of the source image
    blendingMode: 1, // linear
  },
  // Recolour the greyscale halftone: dots take the ink colour, gaps the paper.
  halftoneTint: {
    ink: "#6f7a54", // brand primary green (--accent)
    paper: HERO_BACKGROUND, // matches the page so gaps blend seamlessly
  },
};

// Total wave amplitude — used to normalise the crest/trough emphasis.
const TOTAL_AMP =
  CONFIG.rings.reduce((sum, ring) => sum + ring.amp, 0) + CONFIG.swirl.amp;

type Point = {
  x: number;
  z: number;
  r: number;
  a: number;
};

function fogFactor(distance: number, near: number, far: number) {
  return THREE.MathUtils.clamp((distance - near) / (far - near), 0, 1);
}

function SceneFog() {
  const { scene } = useThree();

  useEffect(() => {
    scene.fog = new THREE.Fog(CONFIG.background, CONFIG.fogNear, CONFIG.fogFar);
    return () => {
      scene.fog = null;
    };
  }, [scene]);

  return null;
}

function WaveField({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const lineRef = useRef<LineSegments2>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const { size, camera, gl } = useThree();
  const worldPoint = useMemo(() => new THREE.Vector3(), []);

  // Pointer interaction state. NDC pointer, a ray/plane for projecting it onto
  // the wave surface, the smoothed local-space target, and an eased influence
  // that fades the effect in/out as the cursor enters/leaves the page.
  const pointerNdc = useMemo(() => new THREE.Vector2(), []);
  const pointerRaycaster = useMemo(() => new THREE.Raycaster(), []);
  const pointerPlane = useMemo(
    () => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0),
    [],
  );
  const pointerHit = useMemo(() => new THREE.Vector3(), []);
  const pointerTarget = useRef(new THREE.Vector3());
  const pointerActive = useRef(false);
  const pointerInfluence = useRef(0);

  useEffect(() => {
    // Honour prefers-reduced-motion: no cursor-driven ripple, and no global
    // pointer listeners running while the scene is effectively static.
    if (reducedMotion) return;
    const el = gl.domElement;
    const handleMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerNdc.set(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1,
      );
      pointerActive.current = true;
    };
    const handleLeave = () => {
      pointerActive.current = false;
    };
    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleMove, { passive: true });
    document.addEventListener("pointerleave", handleLeave);
    window.addEventListener("blur", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleMove);
      document.removeEventListener("pointerleave", handleLeave);
      window.removeEventListener("blur", handleLeave);
    };
  }, [gl, pointerNdc, reducedMotion]);

  const {
    lineSegmentsGeometry,
    lineMaterial,
    meshGeometry,
    points,
    positions,
    colors,
    meshColors,
    lineSegmentPositions,
    lineSegmentColors,
    segments,
  } = useMemo(() => {
    const grid = CONFIG.grid;
    const count = grid * grid;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const points: Point[] = new Array(count);
    const half = (grid - 1) / 2;

    for (let i = 0; i < grid; i++) {
      for (let j = 0; j < grid; j++) {
        const x = (i - half) * CONFIG.xSpacing;
        const z = (j - half) * CONFIG.ySpacing;
        const idx = i * grid + j;
        positions[idx * 3] = x;
        positions[idx * 3 + 1] = 0;
        positions[idx * 3 + 2] = z;
        points[idx] = { x, z, r: Math.hypot(x, z), a: Math.atan2(z, x) };
      }
    }

    // Connect each point only to its forward neighbour, so every row forms a
    // single continuous line — parallel contours instead of a crossing mesh.
    const segments: [number, number][] = [];
    for (let i = 0; i < grid; i++) {
      for (let j = 0; j < grid - 1; j++) {
        segments.push([i * grid + j, i * grid + (j + 1)]);
      }
    }

    const lineSegmentPositions = new Float32Array(segments.length * 6);
    const lineSegmentColors = new Float32Array(segments.length * 6);

    const lineSegmentsGeometry = new LineSegmentsGeometry();
    lineSegmentsGeometry.setPositions(lineSegmentPositions);
    lineSegmentsGeometry.setColors(lineSegmentColors);

    const lineMaterial = new LineMaterial({
      color: 0xffffff,
      linewidth: CONFIG.lineWidth,
      vertexColors: true,
      toneMapped: false,
      fog: false,
    });

    // Fill the strips between neighbouring lines with quads on the wave surface.
    const meshIndices: number[] = [];
    for (let i = 0; i < grid - 1; i++) {
      for (let j = 0; j < grid - 1; j++) {
        const a = i * grid + j;
        const b = i * grid + (j + 1);
        const c = (i + 1) * grid + (j + 1);
        const d = (i + 1) * grid + j;
        meshIndices.push(a, b, c, a, c, d);
      }
    }

    const meshColors = new Float32Array(count * 3);
    const meshGeometry = new THREE.BufferGeometry();
    meshGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );
    meshGeometry.setAttribute(
      "color",
      new THREE.BufferAttribute(meshColors, 3),
    );
    meshGeometry.setIndex(meshIndices);
    meshGeometry.computeVertexNormals();

    return {
      lineSegmentsGeometry,
      lineMaterial,
      meshGeometry,
      points,
      positions,
      colors,
      meshColors,
      lineSegmentPositions,
      lineSegmentColors,
      segments,
    };
  }, []);

  const { trough, crest, surfaceTrough, surfaceCrest, fogColor } = useMemo(
    () => ({
      trough: new THREE.Color(CONFIG.lineColors.trough),
      crest: new THREE.Color(CONFIG.lineColors.crest),
      surfaceTrough: new THREE.Color(CONFIG.surfaceColors.trough),
      surfaceCrest: new THREE.Color(CONFIG.surfaceColors.crest),
      fogColor: new THREE.Color(CONFIG.background),
    }),
    [],
  );

  const lines = useMemo(
    () => new LineSegments2(lineSegmentsGeometry, lineMaterial),
    [lineMaterial, lineSegmentsGeometry],
  );

  useEffect(() => {
    lineMaterial.resolution.set(size.width, size.height);
  }, [lineMaterial, size.height, size.width]);

  useEffect(
    () => () => {
      lineSegmentsGeometry.dispose();
      lineMaterial.dispose();
      meshGeometry.dispose();
    },
    [lineMaterial, lineSegmentsGeometry, meshGeometry],
  );

  useFrame((state) => {
    const line = lineRef.current;
    const mesh = meshRef.current;
    if (!line || !mesh) return;
    const t = (reducedMotion ? 0 : state.clock.elapsedTime) * CONFIG.speed;
    const { rings, swirl, pointer: pointerCfg } = CONFIG;
    const group = groupRef.current;
    const fogNear = CONFIG.fogNear;
    const fogFar = CONFIG.fogFar;

    // Fog fade is driven by camera→point distance. The group only rotates (a
    // rigid transform), so distances are identical in local space. Convert the
    // camera into local space once here instead of transforming every one of
    // the ~36k points with a full matrix multiply each frame.
    let camX = 0;
    let camY = 0;
    let camZ = 0;
    if (group) {
      worldPoint.copy(camera.position);
      group.worldToLocal(worldPoint);
      camX = worldPoint.x;
      camY = worldPoint.y;
      camZ = worldPoint.z;
    }

    // Project the cursor onto the wave plane (in the group's local space) and
    // ease both its position and overall influence for smooth, floaty motion.
    if (pointerActive.current && group) {
      pointerRaycaster.setFromCamera(pointerNdc, camera);
      if (pointerRaycaster.ray.intersectPlane(pointerPlane, pointerHit)) {
        group.worldToLocal(pointerHit);
        pointerTarget.current.lerp(pointerHit, pointerCfg.ease);
        pointerInfluence.current = THREE.MathUtils.lerp(
          pointerInfluence.current,
          1,
          pointerCfg.ease,
        );
      }
    } else {
      pointerInfluence.current = THREE.MathUtils.lerp(
        pointerInfluence.current,
        0,
        pointerCfg.ease,
      );
    }
    const pInfluence = pointerInfluence.current;
    const pActive = pInfluence > 0.001;
    const pX = pointerTarget.current.x;
    const pZ = pointerTarget.current.z;
    const pFalloff = 2 * pointerCfg.radius * pointerCfg.radius;

    for (let idx = 0; idx < points.length; idx++) {
      const pt = points[idx];
      // Concentric rings expanding outward from the centre, plus a slow angular
      // undulation so the wavefronts breathe instead of staying perfect circles.
      let h = 0;
      for (let k = 0; k < rings.length; k++) {
        const ring = rings[k];
        h += Math.sin(pt.r * ring.freq - t * ring.speed) * ring.amp;
      }
      h +=
        Math.sin(pt.a * swirl.lobes + pt.r * swirl.freq - t * swirl.speed) *
        swirl.amp;

      // Cursor disturbance: a Gaussian swell under the pointer, ringed by an
      // outward-traveling ripple, faded by the eased influence.
      if (pActive) {
        const dx = pt.x - pX;
        const dz = pt.z - pZ;
        const dist2 = dx * dx + dz * dz;
        const fall = Math.exp(-dist2 / pFalloff);
        const dist = Math.sqrt(dist2);
        h +=
          pInfluence *
          fall *
          (pointerCfg.lift +
            Math.sin(
              dist * pointerCfg.rippleFreq - t * pointerCfg.rippleSpeed,
            ) *
              pointerCfg.rippleAmp);
      }

      positions[idx * 3 + 1] = h * CONFIG.waveHeight;

      // Crests darken toward the crest tone, troughs fade to the soft tone.
      const norm = Math.min(1, Math.max(0, (h + TOTAL_AMP) / (TOTAL_AMP * 2)));
      let r = trough.r + (crest.r - trough.r) * norm;
      let g = trough.g + (crest.g - trough.g) * norm;
      let b = trough.b + (crest.b - trough.b) * norm;

      // Phong surface tone by height — lighting is applied by the material,
      // so these are the diffuse base colours the lights fall on.
      meshColors[idx * 3] =
        surfaceTrough.r + (surfaceCrest.r - surfaceTrough.r) * norm;
      meshColors[idx * 3 + 1] =
        surfaceTrough.g + (surfaceCrest.g - surfaceTrough.g) * norm;
      meshColors[idx * 3 + 2] =
        surfaceTrough.b + (surfaceCrest.b - surfaceTrough.b) * norm;

      // LineMaterial ignores scene fog when using vertex colors — fade manually
      // toward the background so distant contours dissolve into the hero.
      if (group) {
        const dxl = positions[idx * 3] - camX;
        const dyl = positions[idx * 3 + 1] - camY;
        const dzl = positions[idx * 3 + 2] - camZ;
        const fade = fogFactor(
          Math.sqrt(dxl * dxl + dyl * dyl + dzl * dzl),
          fogNear,
          fogFar,
        );
        r = THREE.MathUtils.lerp(r, fogColor.r, fade);
        g = THREE.MathUtils.lerp(g, fogColor.g, fade);
        b = THREE.MathUtils.lerp(b, fogColor.b, fade);
      }

      colors[idx * 3] = r;
      colors[idx * 3 + 1] = g;
      colors[idx * 3 + 2] = b;
    }

    for (let s = 0; s < segments.length; s++) {
      const [a, b] = segments[s];
      const offset = s * 6;
      lineSegmentPositions[offset] = positions[a * 3];
      lineSegmentPositions[offset + 1] = positions[a * 3 + 1];
      lineSegmentPositions[offset + 2] = positions[a * 3 + 2];
      lineSegmentPositions[offset + 3] = positions[b * 3];
      lineSegmentPositions[offset + 4] = positions[b * 3 + 1];
      lineSegmentPositions[offset + 5] = positions[b * 3 + 2];
      lineSegmentColors[offset] = colors[a * 3];
      lineSegmentColors[offset + 1] = colors[a * 3 + 1];
      lineSegmentColors[offset + 2] = colors[a * 3 + 2];
      lineSegmentColors[offset + 3] = colors[b * 3];
      lineSegmentColors[offset + 4] = colors[b * 3 + 1];
      lineSegmentColors[offset + 5] = colors[b * 3 + 2];
    }

    lineSegmentsGeometry.attributes.instanceStart.needsUpdate = true;
    lineSegmentsGeometry.attributes.instanceColorStart.needsUpdate = true;
    meshGeometry.attributes.position.needsUpdate = true;
    meshGeometry.attributes.color.needsUpdate = true;
    // Normals must be rebuilt every frame so the Phong lighting tracks the
    // deforming wave surface.
    meshGeometry.computeVertexNormals();
  });

  return (
    <group ref={groupRef} rotation={[0, Math.PI * 0.06, 0]}>
      <ambientLight intensity={CONFIG.ambientIntensity} />
      <directionalLight
        color={CONFIG.keyLight.color}
        intensity={CONFIG.keyLight.intensity}
        position={CONFIG.keyLight.position}
      />
      <directionalLight
        color={CONFIG.fillLight.color}
        intensity={CONFIG.fillLight.intensity}
        position={CONFIG.fillLight.position}
      />
      <mesh ref={meshRef} geometry={meshGeometry}>
        <meshPhongMaterial
          vertexColors
          specular={CONFIG.surfaceSpecular}
          shininess={CONFIG.surfaceShininess}
          side={THREE.DoubleSide}
          fog
        />
      </mesh>
      <primitive ref={lineRef} object={lines} />
    </group>
  );
}

function HalftonePost() {
  const { gl, scene, camera, size } = useThree();

  const composer = useMemo(() => {
    const effectComposer = new EffectComposer(gl);
    effectComposer.addPass(new RenderPass(scene, camera));

    const halftone = new HalftonePass({
      shape: CONFIG.halftone.shape,
      radius: CONFIG.halftone.radius,
      rotateR: CONFIG.halftone.rotateR,
      rotateG: CONFIG.halftone.rotateG,
      rotateB: CONFIG.halftone.rotateB,
      scatter: CONFIG.halftone.scatter,
      blending: CONFIG.halftone.blending,
      blendingMode: CONFIG.halftone.blendingMode,
      greyscale: CONFIG.halftone.greyscale,
    });
    effectComposer.addPass(halftone);

    const tint = new ShaderPass(HalftoneTintShader);
    tint.uniforms.inkColor.value.set(CONFIG.halftoneTint.ink);
    tint.uniforms.paperColor.value.set(CONFIG.halftoneTint.paper);
    effectComposer.addPass(tint);

    effectComposer.addPass(new OutputPass());

    return effectComposer;
  }, [gl, scene, camera]);

  useEffect(() => {
    composer.setPixelRatio(gl.getPixelRatio());
    composer.setSize(size.width, size.height);
  }, [composer, gl, size.width, size.height]);

  useEffect(() => () => composer.dispose(), [composer]);

  // Priority > 0 takes over the render loop from r3f; the wave update runs at
  // the default priority (0) beforehand, so geometry is fresh each frame.
  useFrame(() => {
    composer.render();
  }, 1);

  return null;
}

function OnCanvasReady({ onReady }: { onReady: () => void }) {
  const frame = useRef(0);
  const notified = useRef(false);

  useFrame(() => {
    if (notified.current) return;
    frame.current += 1;
    if (frame.current >= 2) {
      notified.current = true;
      onReady();
    }
  });

  return null;
}

export function HeroBackground() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(query.matches);
    if (query.matches) {
      setIsReady(true);
    }
    const handler = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
      if (event.matches) {
        setIsReady(true);
      }
    };
    query.addEventListener("change", handler);
    return () => query.removeEventListener("change", handler);
  }, []);

  // Pause the render loop entirely while the hero is scrolled out of view. The
  // simulation is expensive (~36k points + per-frame normals + post-processing),
  // so idling it off-screen saves significant CPU/GPU and battery.
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute inset-0 z-0 ${isReady ? "opacity-100" : "opacity-0"} ${reducedMotion ? "" : "transition-opacity duration-1000 ease-out"}`}
      aria-hidden
    >
      <div className="absolute inset-0 max-md:-translate-y-[40%] max-md:opacity-90 md:opacity-100">
        <Canvas
          camera={{ position: CONFIG.cameraPosition, fov: CONFIG.cameraFov }}
          frameloop={visible ? "always" : "never"}
          dpr={[1, 1.5]}
          gl={{
            antialias: false,
            alpha: true,
            stencil: false,
            powerPreference: "high-performance",
          }}
        >
          <color attach="background" args={[HERO_BACKGROUND]} />
          <SceneFog />
          <WaveField reducedMotion={reducedMotion} />
          <HalftonePost />
          {!reducedMotion && <OnCanvasReady onReady={() => setIsReady(true)} />}
        </Canvas>
      </div>
      <div
        className="absolute inset-0 hidden md:block"
        style={{
          backgroundImage: `linear-gradient(to right, ${HERO_BACKGROUND} 0%, ${HERO_BACKGROUND} 42%, color-mix(in srgb, ${HERO_BACKGROUND} 88%, transparent) 55%, color-mix(in srgb, ${HERO_BACKGROUND} 55%, transparent) 68%, transparent 88%)`,
        }}
      />
      <div
        className="absolute inset-0 md:hidden"
        style={{
          backgroundImage: `linear-gradient(to bottom, transparent 0%, transparent 26%, color-mix(in srgb, ${HERO_BACKGROUND} 70%, transparent) 44%, ${HERO_BACKGROUND} 56%)`,
        }}
      />
    </div>
  );
}
