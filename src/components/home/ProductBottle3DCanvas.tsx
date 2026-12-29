"use client";

import { ContactShadows, Environment, Lightformer, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { type ComponentRef, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

export type ShowcaseModelType = "milk-bottle" | "ghee-jar" | "curd-jar";

interface BottleCanvasProps {
  modelType: ShowcaseModelType;
  autoRotate: boolean;
  zoomLevel: number;
  resetSignal: number;
}

function createLabelTexture(title: string, subtitleEn: string, subtitlePa: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Deep matte Jet Black luxury label
    ctx.fillStyle = "#080A09";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle Emerald Green heritage border strips
    ctx.fillStyle = "#147A50";
    ctx.fillRect(0, 0, canvas.width, 16);
    ctx.fillRect(0, canvas.height - 16, canvas.width, 16);

    // Champagne Gold foil inner frame
    ctx.strokeStyle = "#D6B66E";
    ctx.lineWidth = 5;
    ctx.strokeRect(24, 34, canvas.width - 48, canvas.height - 68);

    ctx.strokeStyle = "rgba(214, 182, 110, 0.38)";
    ctx.lineWidth = 2;
    ctx.strokeRect(36, 46, canvas.width - 72, canvas.height - 92);

    // Refined emerald & gold milk droplet crest
    ctx.save();
    ctx.translate(canvas.width / 2, 118);
    ctx.beginPath();
    ctx.moveTo(0, -32);
    ctx.bezierCurveTo(24, -2, 26, 28, 0, 32);
    ctx.bezierCurveTo(-26, 28, -24, -2, 0, -32);
    ctx.fillStyle = "#147A50";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#D6B66E";
    ctx.stroke();
    ctx.restore();

    // Brand Name (cleanly proportioned to never clip around bottle curvature)
    ctx.textAlign = "center";
    ctx.fillStyle = "#FFF8E7";
    ctx.font = '600 44px Georgia, "Times New Roman", serif';
    ctx.fillText("RANJA DAIRY FARMER", canvas.width / 2, 224);

    // Heritage Line
    ctx.fillStyle = "#D6B66E";
    ctx.font = "600 20px system-ui, sans-serif";
    ctx.fillText("EST. 2017  •  RANJEETPUR", canvas.width / 2, 266);

    // Fine Gold Rule
    ctx.fillStyle = "rgba(214, 182, 110, 0.72)";
    ctx.fillRect(canvas.width / 2 - 110, 290, 220, 2);

    // Product Title
    ctx.fillStyle = "#FFF8E7";
    ctx.font = '600 40px Georgia, "Times New Roman", serif';
    ctx.fillText(title, canvas.width / 2, 348);

    // Bilingual Taglines
    ctx.fillStyle = "rgba(255, 248, 231, 0.85)";
    ctx.font = "italic 18px Georgia, serif";
    ctx.fillText(subtitleEn, canvas.width / 2, 392);

    ctx.fillStyle = "#D6B66E";
    ctx.font = '600 20px "Noto Sans Gurmukhi", sans-serif';
    ctx.fillText(subtitlePa, canvas.width / 2, 430);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function NaturalGlassMilkBottle({ autoRotate }: { autoRotate: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  const { glassGeo, liquidGeo, labelGeo } = useMemo(() => {
    // Sleek, slender luxury milk bottle silhouette
    const outerPoints = [
      new THREE.Vector2(0.0, -1.55),
      new THREE.Vector2(0.62, -1.55),
      new THREE.Vector2(0.68, -1.45),
      new THREE.Vector2(0.68, 0.16),
      new THREE.Vector2(0.62, 0.56),
      new THREE.Vector2(0.36, 0.98),
      new THREE.Vector2(0.34, 1.38),
      new THREE.Vector2(0.37, 1.44),
      new THREE.Vector2(0.33, 1.48),
    ];
    const milkPoints = [
      new THREE.Vector2(0.0, -1.48),
      new THREE.Vector2(0.62, -1.48),
      new THREE.Vector2(0.62, 0.15),
      new THREE.Vector2(0.56, 0.52),
      new THREE.Vector2(0.34, 0.88),
      new THREE.Vector2(0.0, 0.88),
    ];
    return {
      glassGeo: new THREE.LatheGeometry(outerPoints, 64),
      liquidGeo: new THREE.LatheGeometry(milkPoints, 64),
      labelGeo: new THREE.CylinderGeometry(
        0.688,
        0.688,
        0.92,
        64,
        1,
        true,
        -Math.PI * 0.52,
        Math.PI * 1.04
      ),
    };
  }, []);

  const labelTexture = useMemo(
    () =>
      createLabelTexture(
        "COW MILK",
        "Rooted in Tradition. Rich in Freshness.",
        "ਰਵਾਇਤਾਂ ਨਾਲ ਜੁੜੇ, ਤਾਜ਼ਗੀ ਨਾਲ ਭਰਪੂਰ।"
      ),
    []
  );

  useEffect(() => {
    return () => {
      glassGeo.dispose();
      liquidGeo.dispose();
      labelGeo.dispose();
      labelTexture.dispose();
    };
  }, [glassGeo, liquidGeo, labelGeo, labelTexture]);

  useFrame((_, delta) => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += delta * 0.32;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.04, 0]}>
      {/* Natural Creamy Warm-Ivory Milk Fill */}
      <mesh geometry={liquidGeo}>
        <meshStandardMaterial color="#F7EED7" roughness={0.35} metalness={0.0} />
      </mesh>

      {/* Crystal-Clear Luxury Glass Shell */}
      <mesh geometry={glassGeo}>
        <meshPhysicalMaterial
          color="#FFFFFF"
          transparent
          opacity={0.28}
          roughness={0.07}
          metalness={0.02}
          transmission={0.66}
          ior={1.52}
          reflectivity={0.9}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* Embossed Jet Black / Gold / Emerald Label */}
      <mesh geometry={labelGeo} position={[0, -0.52, 0]}>
        <meshStandardMaterial map={labelTexture} roughness={0.48} metalness={0.18} />
      </mesh>

      {/* Subtle Dark Emerald & Gold Neck Ring */}
      <mesh position={[0, 1.24, 0]}>
        <cylinderGeometry args={[0.352, 0.358, 0.09, 48]} />
        <meshStandardMaterial color="#0F5A3B" roughness={0.5} metalness={0.15} />
      </mesh>

      {/* Brushed Champagne Gold Metallic Twist Lid */}
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.385, 0.385, 0.22, 48]} />
        <meshStandardMaterial color="#D6B66E" metalness={0.88} roughness={0.26} />
      </mesh>
      <mesh position={[0, 1.62, 0]}>
        <cylinderGeometry args={[0.365, 0.385, 0.035, 48]} />
        <meshStandardMaterial color="#E5CA88" metalness={0.9} roughness={0.22} />
      </mesh>
    </group>
  );
}

function NaturalGlassGheeJar({ autoRotate }: { autoRotate: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  const { glassGeo, gheeGeo, labelGeo } = useMemo(() => {
    const outerPoints = [
      new THREE.Vector2(0.0, -1.18),
      new THREE.Vector2(0.76, -1.18),
      new THREE.Vector2(0.84, -1.04),
      new THREE.Vector2(0.84, 0.42),
      new THREE.Vector2(0.76, 0.66),
      new THREE.Vector2(0.64, 0.78),
      new THREE.Vector2(0.64, 0.94),
    ];
    const fillPoints = [
      new THREE.Vector2(0.0, -1.1),
      new THREE.Vector2(0.76, -1.1),
      new THREE.Vector2(0.76, 0.38),
      new THREE.Vector2(0.7, 0.5),
      new THREE.Vector2(0.0, 0.5),
    ];
    return {
      glassGeo: new THREE.LatheGeometry(outerPoints, 64),
      gheeGeo: new THREE.LatheGeometry(fillPoints, 64),
      labelGeo: new THREE.CylinderGeometry(
        0.848,
        0.848,
        0.82,
        64,
        1,
        true,
        -Math.PI * 0.52,
        Math.PI * 1.04
      ),
    };
  }, []);

  const labelTexture = useMemo(
    () =>
      createLabelTexture(
        "DESI GHEE",
        "Rooted in Tradition. Rich in Freshness.",
        "ਰਵਾਇਤਾਂ ਨਾਲ ਜੁੜੇ, ਤਾਜ਼ਗੀ ਨਾਲ ਭਰਪੂਰ।"
      ),
    []
  );

  useEffect(() => {
    return () => {
      glassGeo.dispose();
      gheeGeo.dispose();
      labelGeo.dispose();
      labelTexture.dispose();
    };
  }, [glassGeo, gheeGeo, labelGeo, labelTexture]);

  useFrame((_, delta) => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += delta * 0.32;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.35, 0]}>
      {/* Luminous Natural Golden-Amber Desi Ghee Fill */}
      <mesh geometry={gheeGeo}>
        <meshStandardMaterial color="#D9981E" roughness={0.36} metalness={0.05} />
      </mesh>

      {/* Crystal-Clear Heavy Apothecary Glass Shell */}
      <mesh geometry={glassGeo}>
        <meshPhysicalMaterial
          color="#FFFFFF"
          transparent
          opacity={0.28}
          roughness={0.07}
          metalness={0.02}
          transmission={0.68}
          ior={1.52}
          reflectivity={0.9}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* Embossed Jet Black & Gold Label */}
      <mesh geometry={labelGeo} position={[0, -0.32, 0]}>
        <meshStandardMaterial map={labelTexture} roughness={0.48} metalness={0.2} />
      </mesh>

      {/* Brushed Champagne Gold Jar Lid */}
      <mesh position={[0, 0.98, 0]}>
        <cylinderGeometry args={[0.71, 0.71, 0.22, 56]} />
        <meshStandardMaterial color="#D6B66E" metalness={0.88} roughness={0.24} />
      </mesh>
    </group>
  );
}

function NaturalGlassCurdJar({ autoRotate }: { autoRotate: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  const { glassGeo, curdGeo, labelGeo } = useMemo(() => {
    const outerPoints = [
      new THREE.Vector2(0.0, -1.05),
      new THREE.Vector2(0.86, -1.05),
      new THREE.Vector2(0.95, -0.92),
      new THREE.Vector2(0.95, 0.34),
      new THREE.Vector2(0.9, 0.54),
      new THREE.Vector2(0.84, 0.68),
    ];
    const fillPoints = [
      new THREE.Vector2(0.0, -0.96),
      new THREE.Vector2(0.87, -0.96),
      new THREE.Vector2(0.87, 0.32),
      new THREE.Vector2(0.8, 0.4),
      new THREE.Vector2(0.0, 0.4),
    ];
    return {
      glassGeo: new THREE.LatheGeometry(outerPoints, 64),
      curdGeo: new THREE.LatheGeometry(fillPoints, 64),
      labelGeo: new THREE.CylinderGeometry(
        0.958,
        0.958,
        0.74,
        64,
        1,
        true,
        -Math.PI * 0.52,
        Math.PI * 1.04
      ),
    };
  }, []);

  const labelTexture = useMemo(
    () =>
      createLabelTexture(
        "DAHI / PANEER",
        "Rooted in Tradition. Rich in Freshness.",
        "ਰਵਾਇਤਾਂ ਨਾਲ ਜੁੜੇ, ਤਾਜ਼ਗੀ ਨਾਲ ਭਰਪੂਰ।"
      ),
    []
  );

  useEffect(() => {
    return () => {
      glassGeo.dispose();
      curdGeo.dispose();
      labelGeo.dispose();
      labelTexture.dispose();
    };
  }, [glassGeo, curdGeo, labelGeo, labelTexture]);

  useFrame((_, delta) => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += delta * 0.32;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.45, 0]}>
      <mesh geometry={curdGeo}>
        <meshStandardMaterial color="#FAF6EB" roughness={0.42} metalness={0.0} />
      </mesh>
      <mesh geometry={glassGeo}>
        <meshPhysicalMaterial
          color="#FFFFFF"
          transparent
          opacity={0.28}
          roughness={0.07}
          metalness={0.02}
          transmission={0.66}
          ior={1.52}
          reflectivity={0.9}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>
      <mesh geometry={labelGeo} position={[0, -0.28, 0]}>
        <meshStandardMaterial map={labelTexture} roughness={0.48} metalness={0.18} />
      </mesh>
      <mesh position={[0, 0.76, 0]}>
        <cylinderGeometry args={[0.88, 0.88, 0.2, 56]} />
        <meshStandardMaterial color="#D6B66E" metalness={0.88} roughness={0.24} />
      </mesh>
    </group>
  );
}

function StudioPedestal() {
  return (
    <group position={[0, -1.72, 0]}>
      {/* Deep Matte Obsidian Pedestal (low reflection so it stays rich Jet Black) */}
      <mesh receiveShadow>
        <cylinderGeometry args={[1.45, 1.58, 0.22, 64]} />
        <meshStandardMaterial color="#0D0F0E" roughness={0.92} metalness={0.06} />
      </mesh>
      {/* Delicate Champagne Gold Rim Accent */}
      <mesh position={[0, 0.112, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.46, 0.015, 16, 96]} />
        <meshStandardMaterial
          color="#D6B66E"
          emissive="#D6B66E"
          emissiveIntensity={0.35}
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
}

function CameraRig({ zoomLevel, resetSignal }: { zoomLevel: number; resetSignal: number }) {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    controls.reset();
    controls.object.position.set(0, 0.55, 6.5);
    controls.target.set(0, -0.1, 0);
    controls.update();
  }, [resetSignal]);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const distance = 6.5 / zoomLevel;
    const dir = controls.object.position.clone().sub(controls.target).normalize();
    controls.object.position.copy(controls.target).addScaledVector(dir, distance);
    controls.update();
  }, [zoomLevel]);

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableDamping
      dampingFactor={0.07}
      minDistance={4.0}
      maxDistance={8.5}
      minPolarAngle={Math.PI * 0.28}
      maxPolarAngle={Math.PI * 0.56}
    />
  );
}

export default function ProductBottle3DCanvas({
  modelType,
  autoRotate,
  zoomLevel,
  resetSignal,
}: BottleCanvasProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.55, 6.5], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full touch-pan-y"
    >
      <ambientLight intensity={0.5} color="#FFF8E7" />
      <directionalLight position={[4, 6, 5]} intensity={1.65} color="#FFE9BA" />
      <directionalLight position={[-4, 3, -4]} intensity={0.75} color="#D6B66E" />
      <pointLight position={[-3, -1, 3]} intensity={0.45} color="#147A50" />

      <Environment resolution={128}>
        <Lightformer form="rect" intensity={2.2} color="#FFF8E7" position={[0, 5, 3]} scale={[8, 2, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.6} color="#D6B66E" position={[-5, 2, 2]} scale={[3, 6, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.1} color="#147A50" position={[5, 1, -2]} scale={[3, 5, 1]} target={[0, 0, 0]} />
      </Environment>

      {modelType === "milk-bottle" ? (
        <NaturalGlassMilkBottle autoRotate={autoRotate} />
      ) : modelType === "ghee-jar" ? (
        <NaturalGlassGheeJar autoRotate={autoRotate} />
      ) : (
        <NaturalGlassCurdJar autoRotate={autoRotate} />
      )}

      <StudioPedestal />
      <ContactShadows position={[0, -1.6, 0]} opacity={0.65} scale={5.5} blur={2.2} far={3} />
      <CameraRig zoomLevel={zoomLevel} resetSignal={resetSignal} />
    </Canvas>
  );
}
