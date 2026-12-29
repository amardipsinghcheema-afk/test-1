"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { type ComponentRef, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { VirtualTourZoneItem } from "@/lib/farm/queries";

interface IllustrativeFarmCanvasProps {
  activeZone: VirtualTourZoneItem;
  zoomLevel: number;
  resetSignal: number;
  isInView: boolean;
  onSelectHotspot: (hotspot: VirtualTourZoneItem["hotspots"][number]) => void;
}

/**
 * Lightweight Stylized Cow / Buffalo Silhouette Sculpt (Original Procedural Three.js)
 * Clearly labeled as an artistic brand visualization, NOT a scan of actual animals.
 */
function StylizedAnimal({
  position,
  rotationY = 0,
  coatColor,
  isBuffalo = false,
}: {
  position: [number, number, number];
  rotationY?: number;
  coatColor: string;
  isBuffalo?: boolean;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Body */}
      <mesh position={[0, 1.02, 0]} castShadow>
        <boxGeometry args={[1.55, 0.78, 0.68]} />
        <meshStandardMaterial color={coatColor} roughness={0.78} />
      </mesh>
      {/* Head */}
      <mesh position={[0.92, 1.24, 0]} castShadow>
        <boxGeometry args={[0.48, 0.42, 0.4]} />
        <meshStandardMaterial color={coatColor} roughness={0.75} />
      </mesh>
      {/* Horns */}
      <mesh position={[0.98, 1.5, 0.2]} rotation={[0.4, 0, isBuffalo ? -0.5 : 0.3]}>
        <coneGeometry args={[0.045, 0.28, 8]} />
        <meshStandardMaterial color={isBuffalo ? "#1C1C1C" : "#D8C8A8"} roughness={0.5} />
      </mesh>
      <mesh position={[0.98, 1.5, -0.2]} rotation={[-0.4, 0, isBuffalo ? -0.5 : 0.3]}>
        <coneGeometry args={[0.045, 0.28, 8]} />
        <meshStandardMaterial color={isBuffalo ? "#1C1C1C" : "#D8C8A8"} roughness={0.5} />
      </mesh>
      {/* Four Legs */}
      {[
        [-0.54, 0.38, 0.22],
        [-0.54, 0.38, -0.22],
        [0.54, 0.38, 0.22],
        [0.54, 0.38, -0.22],
      ].map((p, idx) => (
        <mesh key={idx} position={p as [number, number, number]}>
          <cylinderGeometry args={[0.075, 0.065, 0.78, 8]} />
          <meshStandardMaterial color={coatColor} roughness={0.85} />
        </mesh>
      ))}
    </group>
  );
}

function FarmTree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.35, 0]}>
        <cylinderGeometry args={[0.18, 0.28, 2.7, 10]} />
        <meshStandardMaterial color="#4A3525" roughness={0.92} />
      </mesh>
      <mesh position={[0, 3.1, 0]}>
        <dodecahedronGeometry args={[1.45, 1]} />
        <meshStandardMaterial color="#19593B" roughness={0.88} />
      </mesh>
      <mesh position={[0.65, 2.7, 0.45]}>
        <dodecahedronGeometry args={[0.95, 1]} />
        <meshStandardMaterial color="#147A50" roughness={0.88} />
      </mesh>
    </group>
  );
}

function TraditionalFarmShelter() {
  return (
    <group position={[0, 0, -5]}>
      {/* Clean Limewash & Warm Stone Base */}
      <mesh position={[0, 0.14, 0]}>
        <boxGeometry args={[9.4, 0.28, 4.8]} />
        <meshStandardMaterial color="#3B3832" roughness={0.9} />
      </mesh>
      {/* Back Wall */}
      <mesh position={[0, 1.75, -2.1]}>
        <boxGeometry args={[8.8, 3.0, 0.35]} />
        <meshStandardMaterial color="#EAE0CA" roughness={0.85} />
      </mesh>
      {/* Wooden Support Pillars */}
      {[-4, -1.35, 1.35, 4].map((x) => (
        <mesh key={x} position={[x, 1.75, 2.0]}>
          <cylinderGeometry args={[0.12, 0.14, 3.1, 10]} />
          <meshStandardMaterial color="#5A3F28" roughness={0.85} />
        </mesh>
      ))}
      {/* Sloped Terracotta Heritage Roof */}
      <mesh position={[0, 3.55, 0]} rotation={[0.14, 0, 0]}>
        <boxGeometry args={[10.2, 0.24, 5.6]} />
        <meshStandardMaterial color="#7C3F2C" roughness={0.82} />
      </mesh>
      {/* Golden Signboard */}
      <mesh position={[0, 3.05, 2.15]}>
        <boxGeometry args={[3.4, 0.55, 0.1]} />
        <meshStandardMaterial color="#080A09" roughness={0.5} />
      </mesh>
      <mesh position={[0, 3.05, 2.21]}>
        <boxGeometry args={[3.25, 0.42, 0.02]} />
        <meshStandardMaterial color="#D6B66E" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  );
}

function DairyDisplayPavilion() {
  return (
    <group position={[4.8, 0, 2.4]}>
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[2.1, 2.25, 0.24, 24]} />
        <meshStandardMaterial color="#171717" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.75, 0.85, 1.0, 20]} />
        <meshStandardMaterial color="#080A09" roughness={0.6} />
      </mesh>
      {/* Symbolic Natural Clear Glass Milk Vessel on Pedestal */}
      <mesh position={[0, 1.55, 0]}>
        <cylinderGeometry args={[0.24, 0.28, 0.72, 20]} />
        <meshStandardMaterial color="#FAF2DF" roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.98, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.14, 16]} />
        <meshStandardMaterial color="#D6B66E" metalness={0.88} roughness={0.22} />
      </mesh>
    </group>
  );
}

function PanoramicSphere({ panoramaUrl }: { panoramaUrl: string }) {
  const texture = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const tex = loader.load(panoramaUrl);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [panoramaUrl]);

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  return (
    <mesh scale={[-1, 1, 1]}>
      <sphereGeometry args={[32, 48, 32]} />
      <meshBasicMaterial map={texture} side={THREE.BackSide} />
    </mesh>
  );
}

function SmoothTourCamera({
  activeZone,
  zoomLevel,
  resetSignal,
}: {
  activeZone: VirtualTourZoneItem;
  zoomLevel: number;
  resetSignal: number;
}) {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const { camera } = useThree();
  const desiredPos = useRef(new THREE.Vector3(...activeZone.cameraPosition));
  const desiredTarget = useRef(new THREE.Vector3(...activeZone.cameraTarget));
  const animating = useRef(true);

  useEffect(() => {
    const base = new THREE.Vector3(...activeZone.cameraPosition);
    const tgt = new THREE.Vector3(...activeZone.cameraTarget);
    const offset = base.clone().sub(tgt).divideScalar(zoomLevel);
    desiredPos.current.copy(tgt).add(offset);
    desiredTarget.current.copy(tgt);
    animating.current = true;
  }, [activeZone, zoomLevel, resetSignal]);

  useFrame((_, delta) => {
    if (!animating.current || !controlsRef.current) return;
    const t = Math.min(1, delta * 3.5);
    camera.position.lerp(desiredPos.current, t);
    controlsRef.current.target.lerp(desiredTarget.current, t);
    controlsRef.current.update();
    if (camera.position.distanceTo(desiredPos.current) < 0.08) {
      animating.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableDamping
      dampingFactor={0.07}
      minDistance={5}
      maxDistance={28}
      maxPolarAngle={Math.PI * 0.47}
      onStart={() => {
        animating.current = false;
      }}
    />
  );
}

export default function Illustrative3DFarmCanvas({
  activeZone,
  zoomLevel,
  resetSignal,
  isInView,
  onSelectHotspot,
}: IllustrativeFarmCanvasProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={isInView ? "always" : "demand"}
      camera={{ position: activeZone.cameraPosition, fov: 44 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      className="h-full w-full touch-pan-y"
    >
      <color attach="background" args={["#0D1510"]} />
      <fog attach="fog" args={["#1A2118", 20, 56]} />

      {/* Golden Sunrise Sky Lighting */}
      <ambientLight intensity={0.62} color="#FFE9C2" />
      <directionalLight position={[18, 12, -16]} intensity={2.1} color="#FFD480" />
      <directionalLight position={[-12, 8, 14]} intensity={0.65} color="#147A50" />

      {activeZone.panoramaUrl ? (
        <PanoramicSphere panoramaUrl={activeZone.panoramaUrl} />
      ) : (
        <group>
          {/* Sunrise Golden Glow Sphere on Horizon */}
          <mesh position={[20, 8, -28]}>
            <sphereGeometry args={[3.4, 24, 24]} />
            <meshBasicMaterial color="#F2C86B" />
          </mesh>

          {/* Lush Green Agricultural Ground */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <circleGeometry args={[38, 48]} />
            <meshStandardMaterial color="#1E4A2E" roughness={0.95} />
          </mesh>
          {/* Warm Earth Farm Pathway */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 2.5]}>
            <planeGeometry args={[2.8, 16]} />
            <meshStandardMaterial color="#4A3F32" roughness={0.95} />
          </mesh>

          <TraditionalFarmShelter />
          <DairyDisplayPavilion />

          {/* Stylized Peaceful Cows (Left Pasture) */}
          <StylizedAnimal position={[-6.2, 0, 1.6]} rotationY={0.4} coatColor="#9C6134" />
          <StylizedAnimal position={[-4.2, 0, 3.5]} rotationY={-0.6} coatColor="#C8A27A" />

          {/* Stylized Water Buffaloes (Right Pasture) */}
          <StylizedAnimal position={[5.4, 0, -2.6]} rotationY={-0.8} coatColor="#222526" isBuffalo />
          <StylizedAnimal position={[7.2, 0, -0.4]} rotationY={-1.6} coatColor="#1B1E1F" isBuffalo />

          {/* Rural Perimeter Trees */}
          <FarmTree position={[-11, 0, -8]} scale={1.15} />
          <FarmTree position={[-8.5, 0, -11]} scale={0.95} />
          <FarmTree position={[10.5, 0, -9]} scale={1.2} />
          <FarmTree position={[12, 0, 4]} scale={0.95} />
          <FarmTree position={[-10.5, 0, 7]} scale={1.05} />
        </group>
      )}

      {/* Interactive Pure-WebGL Glowing Gold Location Hotspots (Zero DOM Portal Unmount Collisions) */}
      {activeZone.hotspots.map((hs) => (
        <group
          key={hs.id}
          position={hs.pos}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot(hs);
          }}
          onPointerOver={() => {
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            document.body.style.cursor = "auto";
          }}
        >
          <mesh>
            <sphereGeometry args={[0.34, 16, 16]} />
            <meshStandardMaterial
              color="#D6B66E"
              emissive="#D6B66E"
              emissiveIntensity={0.85}
              metalness={0.6}
              roughness={0.2}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.56, 0.05, 12, 32]} />
            <meshStandardMaterial
              color="#147A50"
              emissive="#147A50"
              emissiveIntensity={0.7}
            />
          </mesh>
        </group>
      ))}

      <SmoothTourCamera
        activeZone={activeZone}
        zoomLevel={zoomLevel}
        resetSignal={resetSignal}
      />
    </Canvas>
  );
}
