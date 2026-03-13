"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Text, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

// ─── Code snippets that scroll on the monitor screen ──────────────────────────
const CODE_LINES = [
  "const model = await llm.load('llama-3.2');",
  "await model.finetune({ dataset, epochs: 3 });",
  "const res = await fastapi.infer(prompt);",
  "spring.boot.Application.run(App.class);",
  "@RestController class ApiController {",
  "  @GetMapping('/health') String health()",
  "  return ResponseEntity.ok(data);",
  "const [state, setState] = useState(null);",
  "useEffect(() => { fetchData(); }, []);",
  "docker build -t sai-api:latest .",
  "kubectl apply -f deployment.yaml",
  "git commit -m 'feat: llm inference api'",
  "python train.py --lr 2e-4 --epochs 5",
  "from transformers import LlamaForCausal",
  "model.train() # QLoRA 4-bit quantization",
];

// ─── Floating tech tags around the scene ──────────────────────────────────────
const TECH_TAGS = [
  { label: "Python",      x: -2.8, y: 1.4,  z: -1.2, speed: 0.25, phase: 0 },
  { label: "React",       x:  2.6, y: 1.0,  z: -0.8, speed: 0.3,  phase: 1.1 },
  { label: "Spring Boot", x: -2.2, y: -0.4, z: -1.5, speed: 0.2,  phase: 2.3 },
  { label: "QLoRA",       x:  2.4, y: 0.2,  z: -1.8, speed: 0.28, phase: 0.7 },
  { label: "FastAPI",     x: -1.6, y: 1.8,  z: -2.0, speed: 0.22, phase: 3.0 },
  { label: "Kubernetes",  x:  1.8, y: -0.8, z: -1.0, speed: 0.18, phase: 1.8 },
];

// ─── Mouse parallax camera controller ─────────────────────────────────────────
function CameraController({
  mouseRef,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const { camera } = useThree();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    // Gentle float
    const baseX = Math.sin(t * 0.18) * 0.25;
    const baseY = 1.2 + Math.sin(t * 0.12) * 0.12;
    const baseZ = 6.5;

    // Mouse parallax
    const mx = mouseRef.current.x * 0.6;
    const my = mouseRef.current.y * 0.4;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, baseX + mx, 0.035);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, baseY + my, 0.035);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, baseZ, 0.035);
    camera.lookAt(0, 0.5, 0);
  });

  return null;
}

// ─── Background particle field ─────────────────────────────────────────────────
function BackgroundParticles() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 700;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = -3 - Math.random() * 4;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.015;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#7c3aed"
        size={0.022}
        sizeAttenuation
        depthWrite={false}
        opacity={0.5}
      />
    </Points>
  );
}

// ─── Desk surface ──────────────────────────────────────────────────────────────
function Desk() {
  return (
    <group position={[0, -0.85, 0]}>
      {/* Main desk surface */}
      <mesh receiveShadow>
        <boxGeometry args={[5.5, 0.08, 2.0]} />
        <meshStandardMaterial
          color="#0f0f1e"
          roughness={0.2}
          metalness={0.8}
          envMapIntensity={0.5}
        />
      </mesh>
      {/* Edge glow strip */}
      <mesh position={[0, 0.045, 0.98]}>
        <boxGeometry args={[5.5, 0.01, 0.02]} />
        <meshBasicMaterial color="#7c3aed" transparent opacity={0.6} />
      </mesh>
      {/* Desk legs */}
      {[-2.4, 2.4].map((x) => (
        <mesh key={x} position={[x, -0.7, 0]}>
          <boxGeometry args={[0.06, 1.4, 0.06]} />
          <meshStandardMaterial color="#0a0a18" metalness={0.9} roughness={0.1} />
        </mesh>
      ))}
    </group>
  );
}

// ─── Monitor ──────────────────────────────────────────────────────────────────
function Monitor({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  const screenRef = useRef<THREE.Mesh>(null);
  const screenMatRef = useRef<THREE.MeshBasicMaterial>(null);

  // Build a canvas texture for the screen with scrolling code
  const { texture, canvas } = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 320;
    const texture = new THREE.CanvasTexture(canvas);
    return { texture, canvas };
  }, []);

  useFrame((state) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Scroll offset
    scrollRef.current = (scrollRef.current + 0.3) % (CODE_LINES.length * 22);
    const offset = scrollRef.current;

    // Background
    ctx.fillStyle = "#050510";
    ctx.fillRect(0, 0, 512, 320);

    // Scanline overlay
    ctx.fillStyle = "rgba(0,0,0,0.08)";
    for (let i = 0; i < 320; i += 4) ctx.fillRect(0, i, 512, 2);

    // Code lines
    ctx.font = "13px monospace";
    const startLine = Math.floor(offset / 22);
    const yOffset = -(offset % 22);

    for (let i = 0; i < 16; i++) {
      const lineIdx = (startLine + i) % CODE_LINES.length;
      const line = CODE_LINES[lineIdx];
      const y = yOffset + 20 + i * 22;
      if (y < -10 || y > 330) continue;

      // Syntax-ish coloring
      if (line.startsWith("//") || line.startsWith("#")) {
        ctx.fillStyle = "#4b5563";
      } else if (line.includes("const ") || line.includes("async ") || line.includes("await ")) {
        ctx.fillStyle = "#a78bfa";
      } else if (line.includes("docker") || line.includes("kubectl") || line.includes("git ")) {
        ctx.fillStyle = "#22d3ee";
      } else if (line.includes("python") || line.includes("from ") || line.includes("import ")) {
        ctx.fillStyle = "#34d399";
      } else if (line.startsWith("@") || line.includes("class ") || line.includes("return ")) {
        ctx.fillStyle = "#f472b6";
      } else {
        ctx.fillStyle = "#e2e8f0";
      }

      ctx.fillText(line, 14, y);
    }

    // Cursor blink
    const cursorVisible = Math.floor(state.clock.elapsedTime * 2) % 2 === 0;
    if (cursorVisible) {
      ctx.fillStyle = "#a78bfa";
      ctx.fillRect(14, 18 + 14 * 22 + yOffset, 8, 16);
    }

    texture.needsUpdate = true;
  });

  return (
    <group position={[0, 0.35, -0.6]}>
      {/* Monitor bezel */}
      <mesh>
        <boxGeometry args={[2.6, 1.65, 0.09]} />
        <meshStandardMaterial color="#0b0b1a" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Screen */}
      <mesh ref={screenRef} position={[0, 0, 0.051]}>
        <planeGeometry args={[2.38, 1.48]} />
        <meshBasicMaterial ref={screenMatRef} map={texture} />
      </mesh>
      {/* Monitor stand */}
      <mesh position={[0, -0.98, 0.1]}>
        <boxGeometry args={[0.12, 0.5, 0.12]} />
        <meshStandardMaterial color="#0b0b1a" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, -1.22, 0.1]}>
        <boxGeometry args={[0.7, 0.05, 0.35]} />
        <meshStandardMaterial color="#0b0b1a" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
}

// ─── Keyboard ──────────────────────────────────────────────────────────────────
const KEY_ROWS = [13, 13, 11, 10];

function Keyboard() {
  const groupRef = useRef<THREE.Group>(null);
  const keyRefs = useRef<(THREE.Mesh | null)[]>([]);
  const keys = useMemo(() => {
    const result: { row: number; col: number; phase: number }[] = [];
    KEY_ROWS.forEach((count, row) => {
      for (let col = 0; col < count; col++) {
        result.push({ row, col, phase: (row * 3 + col * 0.7) % (Math.PI * 2) });
      }
    });
    return result;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    keyRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const k = keys[i];
      const ty = Math.abs(Math.sin(t * 4.5 + k.phase)) * -0.035;
      mesh.position.y = ty;
    });
  });

  return (
    <group ref={groupRef} position={[0, -0.78, 0.55]}>
      {/* Base */}
      <mesh>
        <boxGeometry args={[2.1, 0.055, 0.72]} />
        <meshStandardMaterial color="#0c0c1e" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Keys */}
      {keys.map((k, i) => {
        const xStart = -(KEY_ROWS[k.row] - 1) * 0.145 / 2;
        const x = xStart + k.col * 0.145;
        const z = -0.24 + k.row * 0.16;
        return (
          <mesh
            key={i}
            ref={(el) => { keyRefs.current[i] = el; }}
            position={[x, 0.04, z]}
          >
            <boxGeometry args={[0.118, 0.032, 0.118]} />
            <meshStandardMaterial
              color={Math.random() > 0.92 ? "#7c3aed" : "#13132a"}
              emissive={Math.random() > 0.96 ? "#7c3aed" : "#000000"}
              emissiveIntensity={0.3}
              metalness={0.4}
              roughness={0.6}
            />
          </mesh>
        );
      })}
    </group>
  );
}

// ─── Floating tech tags ────────────────────────────────────────────────────────
function FloatingTags() {
  const refs = useRef<(THREE.Group | null)[]>([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    refs.current.forEach((g, i) => {
      if (!g) return;
      const tag = TECH_TAGS[i];
      g.position.y = tag.y + Math.sin(t * tag.speed + tag.phase) * 0.18;
      g.position.x = tag.x + Math.cos(t * tag.speed * 0.7 + tag.phase) * 0.08;
      g.rotation.y = Math.sin(t * 0.2 + tag.phase) * 0.15;
    });
  });

  return (
    <>
      {TECH_TAGS.map((tag, i) => (
        <group
          key={tag.label}
          ref={(el) => { refs.current[i] = el; }}
          position={[tag.x, tag.y, tag.z]}
        >
          <Text
            fontSize={0.14}
            color="#22d3ee"
            anchorX="center"
            anchorY="middle"
            font={undefined}
          >
            {tag.label}
          </Text>
          {/* Subtle backing plane */}
          <mesh position={[0, 0, -0.01]}>
            <planeGeometry args={[tag.label.length * 0.092 + 0.16, 0.24]} />
            <meshBasicMaterial
              color="#06b6d4"
              transparent
              opacity={0.06}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      ))}
    </>
  );
}

// ─── Monitor glow plane (atmospheric) ─────────────────────────────────────────
function MonitorGlow() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const mat = ref.current.material as THREE.MeshBasicMaterial;
    mat.opacity = 0.04 + Math.sin(state.clock.elapsedTime * 0.8) * 0.015;
  });

  return (
    <mesh ref={ref} position={[0, 0.35, -0.3]}>
      <planeGeometry args={[4.5, 3.0]} />
      <meshBasicMaterial
        color="#06b6d4"
        transparent
        opacity={0.05}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

// ─── Root export ───────────────────────────────────────────────────────────────
export default function HeroCanvas({
  mouseRef,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const scrollRef = useRef(0);

  return (
    <Canvas
      camera={{ position: [0, 1.2, 6.5], fov: 46 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
      shadows
    >
      <CameraController mouseRef={mouseRef} />

      {/* Lighting */}
      <ambientLight intensity={0.08} color="#050510" />
      {/* Monitor cyan glow */}
      <pointLight position={[0, 0.8, 0.4]} intensity={3.5} color="#06b6d4" distance={6} />
      {/* Violet fill from above */}
      <pointLight position={[-1.5, 3.0, 1.0]} intensity={2.0} color="#7c3aed" distance={8} />
      {/* Blue rim from behind */}
      <pointLight position={[0, 1.5, -3.0]} intensity={1.2} color="#3b82f6" distance={10} />
      {/* Warm accent key light */}
      <pointLight position={[2.5, 1.8, 2.0]} intensity={0.8} color="#8b5cf6" distance={7} />

      <BackgroundParticles />
      <MonitorGlow />
      <Desk />
      <Monitor scrollRef={scrollRef} />
      <Keyboard />
      <FloatingTags />
    </Canvas>
  );
}
