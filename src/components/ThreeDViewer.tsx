import { useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  ContactShadows,
  Float,
} from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";

function TShirtGeometry({ color = "#BFE8FF" }: { color?: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group
        ref={meshRef as any}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.05 : 1}
      >
        {/* Main body */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[2.2, 2.8, 0.15]} />
          <meshStandardMaterial
            color={color}
            roughness={0.6}
            metalness={0.1}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Left sleeve */}
        <mesh
          position={[-1.4, 0.8, 0]}
          rotation={[0, 0, -0.3]}
          castShadow
        >
          <boxGeometry args={[1.0, 0.9, 0.15]} />
          <meshStandardMaterial
            color={color}
            roughness={0.6}
            metalness={0.1}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Right sleeve */}
        <mesh
          position={[1.4, 0.8, 0]}
          rotation={[0, 0, 0.3]}
          castShadow
        >
          <boxGeometry args={[1.0, 0.9, 0.15]} />
          <meshStandardMaterial
            color={color}
            roughness={0.6}
            metalness={0.1}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Collar */}
        <mesh position={[0, 1.35, 0]} castShadow>
          <torusGeometry args={[0.35, 0.06, 8, 24]} />
          <meshStandardMaterial
            color={new THREE.Color(color).multiplyScalar(0.9)}
            roughness={0.5}
            metalness={0.1}
          />
        </mesh>

        {/* Smiley embroidery - eyes */}
        <mesh position={[-0.15, 0.3, 0.08]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial color="#8B0000" roughness={0.8} />
        </mesh>
        <mesh position={[0.15, 0.3, 0.08]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial color="#8B0000" roughness={0.8} />
        </mesh>

        {/* Smiley embroidery - mouth (torus arc) */}
        <mesh position={[0, 0.1, 0.08]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.2, 0.04, 8, 16, Math.PI]} />
          <meshStandardMaterial color="#8B0000" roughness={0.8} />
        </mesh>
      </group>
    </Float>
  );
}

function Scene({ autoRotate }: { autoRotate: boolean }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <spotLight
        position={[10, 10, 10]}
        angle={0.15}
        penumbra={1}
        intensity={1}
        castShadow
      />
      <pointLight position={[-10, -10, -10]} intensity={0.3} />
      <TShirtGeometry />
      <ContactShadows
        position={[0, -2, 0]}
        opacity={0.4}
        scale={10}
        blur={2}
        far={4}
      />
      <Environment preset="studio" />
      <OrbitControls
        autoRotate={autoRotate}
        autoRotateSpeed={2}
        enablePan={true}
        enableZoom={true}
        minDistance={3}
        maxDistance={10}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 1.5}
      />
    </>
  );
}

export default function ThreeDViewer() {
  const [autoRotate, setAutoRotate] = useState(true);
  const [view, setView] = useState<"front" | "back">("front");

  return (
    <section className="py-24 bg-brand-black" id="3d-viewer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-sky-blue">
            Interactive
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">
            3D Product Viewer
          </h2>
          <p className="text-gray-400 mt-3 max-w-md mx-auto">
            Rotate, zoom, and explore every detail of our signature tee
          </p>
        </motion.div>

        {/* 3D Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-gray-900 to-gray-800 aspect-[16/10]"
        >
          <Suspense
            fallback={
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-sky-blue border-t-transparent rounded-full animate-spin" />
              </div>
            }
          >
            <Canvas shadows camera={{ position: [0, 0, 5], fov: 45 }}>
              <Scene autoRotate={autoRotate} />
            </Canvas>
          </Suspense>

          {/* Controls overlay */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 glass rounded-full px-4 py-2">
            <button
              onClick={() => setAutoRotate(!autoRotate)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                autoRotate
                  ? "bg-sky-blue text-brand-black"
                  : "text-white hover:bg-white/10"
              }`}
            >
              Auto Rotate
            </button>
            <button
              onClick={() => setView(view === "front" ? "back" : "front")}
              className="px-4 py-1.5 rounded-full text-xs font-medium text-white hover:bg-white/10 transition-all"
            >
              {view === "front" ? "Back View" : "Front View"}
            </button>
          </div>

          {/* Hint */}
          <div className="absolute top-4 right-4 glass rounded-full px-3 py-1.5 text-xs text-white/70">
            Drag to rotate • Scroll to zoom
          </div>
        </motion.div>

        {/* Features */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
          {[
            { label: "Rotate", desc: "360° View" },
            { label: "Zoom", desc: "Macro Detail" },
            { label: "Pan", desc: "Explore All Angles" },
            { label: "Fabric", desc: "Realistic Texture" },
          ].map((feature, i) => (
            <motion.div
              key={feature.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center p-4 rounded-xl bg-white/5 border border-white/10"
            >
              <p className="text-white font-medium text-sm">{feature.label}</p>
              <p className="text-gray-400 text-xs mt-1">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
