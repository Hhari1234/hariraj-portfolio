import { Float, MeshDistortMaterial, Sparkles, Stars } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import { MathUtils } from "three";

function SignalCore() {
  const root = useRef<Group>(null);
  const { pointer } = useThree();

  useFrame((_, delta) => {
    if (!root.current) return;
    root.current.rotation.y = MathUtils.damp(root.current.rotation.y, pointer.x * 0.22 + 0.12, 2.2, delta);
    root.current.rotation.x = MathUtils.damp(root.current.rotation.x, -pointer.y * 0.16, 2.2, delta);
    root.current.rotation.z += delta * 0.035;
  });

  return (
    <group ref={root}>
      <Float speed={1.1} rotationIntensity={0.16} floatIntensity={0.18}>
        <mesh>
          <icosahedronGeometry args={[1.12, 5]} />
          <MeshDistortMaterial color="#102d46" emissive="#0879a8" emissiveIntensity={0.48} metalness={0.82} roughness={0.19} distort={0.24} speed={1.7} clearcoat={1} />
        </mesh>
        <mesh scale={1.025}>
          <icosahedronGeometry args={[1.12, 3]} />
          <meshBasicMaterial color="#67d9ff" wireframe transparent opacity={0.16} />
        </mesh>
      </Float>

      <mesh rotation={[0.9, 0.2, 0.25]}>
        <torusGeometry args={[1.72, 0.012, 8, 180]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.72} />
      </mesh>
      <mesh rotation={[1.32, -0.5, -0.38]}>
        <torusGeometry args={[2.08, 0.008, 8, 180]} />
        <meshBasicMaterial color="#f0b76a" transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[0.35, 0.7, 1.05]}>
        <torusGeometry args={[2.42, 0.006, 8, 180]} />
        <meshBasicMaterial color="#67d9ff" transparent opacity={0.3} />
      </mesh>

      {[
        { p: [1.72, 0.45, 0.35] as [number, number, number], s: 0.12, c: "#8be4ff" },
        { p: [-1.55, -0.7, 0.3] as [number, number, number], s: 0.085, c: "#f0b76a" },
        { p: [0.3, 1.9, -0.25] as [number, number, number], s: 0.1, c: "#8be4ff" },
        { p: [-0.65, -1.8, -0.4] as [number, number, number], s: 0.075, c: "#f0b76a" },
        { p: [2.2, -0.55, -0.45] as [number, number, number], s: 0.065, c: "#8be4ff" },
      ].map((node, index) => (
        <Float key={index} speed={1.2 + index * 0.18} floatIntensity={0.3} rotationIntensity={0.4}>
          <mesh position={node.p}>
            <icosahedronGeometry args={[node.s, 2]} />
            <meshStandardMaterial color={node.c} emissive={node.c} emissiveIntensity={1.5} metalness={0.35} roughness={0.22} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function Scene() {
  return (
    <>
      <color attach="background" args={["#050a11"]} />
      <fog attach="fog" args={["#050a11", 8, 18]} />
      <ambientLight intensity={0.7} />
      <pointLight position={[4, 3, 5]} intensity={24} color="#38bdf8" distance={12} />
      <pointLight position={[-4, -2, 2]} intensity={14} color="#d99a55" distance={10} />
      <SignalCore />
      <Stars radius={28} depth={18} count={1250} factor={2.4} saturation={0.25} fade speed={0.35} />
      <Sparkles count={90} scale={8} size={1.8} speed={0.22} opacity={0.48} color="#8bdcff" />
    </>
  );
}

export function HeroWorld() {
  return (
    <div className="hero-world" aria-label="Animated 3D orbital signal network">
      <Canvas camera={{ position: [0, 0, 7.6], fov: 39 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}>
        <Scene />
      </Canvas>
      <div className="hero-world-vignette" aria-hidden="true" />
      <div className="hero-world-caption" aria-hidden="true">
        <span className="hero-world-dot" />
        SYSTEMS / SIGNAL / SCALE
      </div>
    </div>
  );
}
