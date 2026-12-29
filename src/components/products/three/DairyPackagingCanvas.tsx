"use client";

import { ContactShadows, Environment, Lightformer, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { type ComponentRef, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { Adaptive3DConfig, DairyModel3DKey } from "@/lib/products/adaptive3D";

export type CameraAnglePreset = "hero" | "front" | "side" | "top";

export interface DairyPackagingCanvasProps {
  modelKey: DairyModel3DKey;
  productTitle: string;
  liquidTintHex?: string;
  autoRotate: boolean;
  zoomLevel: number;
  anglePreset: CameraAnglePreset;
  resetSignal: number;
  isInView: boolean;
  adaptiveConfig: Adaptive3DConfig;
}

function createLuxuryLabelTexture(
  title: string,
  subtitleEn: string,
  subtitlePa: string
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#080A09";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#147A50";
    ctx.fillRect(0, 0, canvas.width, 16);
    ctx.fillRect(0, canvas.height - 16, canvas.width, 16);

    ctx.strokeStyle = "#D6B66E";
    ctx.lineWidth = 5;
    ctx.strokeRect(24, 34, canvas.width - 48, canvas.height - 68);

    ctx.strokeStyle = "rgba(214, 182, 110, 0.36)";
    ctx.lineWidth = 2;
    ctx.strokeRect(38, 48, canvas.width - 76, canvas.height - 96);

    // Droplet crest emblem
    ctx.save();
    ctx.translate(canvas.width / 2, 116);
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

    ctx.textAlign = "center";
    ctx.fillStyle = "#FFF8E7";
    ctx.font = '600 42px Georgia, "Times New Roman", serif';
    ctx.fillText("RANJA DAIRY FARMER", canvas.width / 2, 222);

    ctx.fillStyle = "#D6B66E";
    ctx.font = "600 20px system-ui, sans-serif";
    ctx.fillText("EST. 2017  •  RANJEETPUR", canvas.width / 2, 264);

    ctx.fillStyle = "rgba(214, 182, 110, 0.7)";
    ctx.fillRect(canvas.width / 2 - 110, 286, 220, 2);

    ctx.fillStyle = "#FFF8E7";
    ctx.font = '600 38px Georgia, "Times New Roman", serif';
    ctx.fillText(title.toUpperCase().slice(0, 22), canvas.width / 2, 344);

    ctx.fillStyle = "rgba(255, 248, 231, 0.84)";
    ctx.font = "italic 18px Georgia, serif";
    ctx.fillText(subtitleEn, canvas.width / 2, 388);

    ctx.fillStyle = "#D6B66E";
    ctx.font = '600 20px "Noto Sans Gurmukhi", sans-serif';
    ctx.fillText(subtitlePa, canvas.width / 2, 426);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function RotatingModelGroup({
  autoRotate,
  isInView,
  children,
}: {
  autoRotate: boolean;
  isInView: boolean;
  children: React.ReactNode;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current && autoRotate && isInView) {
      ref.current.rotation.y += delta * 0.34;
    }
  });
  return <group ref={ref}>{children}</group>;
}

/**
 * All 7 Original Procedural 3D Packaging Models:
 * 1. GLASS_BOTTLE (Milk Bottle)
 * 2. MILK_POUCH (Sculpted Branded Dairy Pouch)
 * 3. GHEE_JAR (Apothecary Clear Glass Ghee Jar)
 * 4. PANEER_PACK (Clear Glass Jar with Stacked Paneer Cubes + Emerald Seal)
 * 5. CURD_CONTAINER (Wide-Mouth Clear Glass Curd Jar)
 * 6. BUTTER_PACK (Low-Profile Clear Glass Butter Crock)
 * 7. LASSI_BOTTLE (Tapered Crystal-Clear Glass Carafe)
 */
function PackagingVesselMesh({
  modelKey,
  productTitle,
  liquidTintHex,
  segments,
}: {
  modelKey: DairyModel3DKey;
  productTitle: string;
  liquidTintHex?: string;
  segments: number;
}) {
  const labelTexture = useMemo(
    () =>
      createLuxuryLabelTexture(
        productTitle,
        "Rooted in Tradition. Rich in Freshness.",
        "ਰਵਾਇਤਾਂ ਨਾਲ ਜੁੜੇ, ਤਾਜ਼ਗੀ ਨਾਲ ਭਰਪੂਰ।"
      ),
    [productTitle]
  );

  const geometries = useMemo(() => {
    if (modelKey === "MILK_POUCH") {
      // Sculpted soft pillow pouch with gently inflated front/back faces
      const pouchGeo = new THREE.BoxGeometry(1.5, 2.35, 0.56, 20, 24, 8);
      const pos = pouchGeo.attributes.position;
      if (pos) {
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const y = pos.getY(i);
          const z = pos.getZ(i);
          const nx = x / 0.75;
          const ny = y / 1.175;
          // Pinch top & bottom heat-seals cleanly while bulging the center naturally
          const sealFactor = Math.max(0.08, 1 - Math.pow(Math.abs(ny), 2.4));
          const belly = Math.cos(nx * Math.PI * 0.48) * sealFactor;
          pos.setZ(i, z * (0.18 + belly * 1.12));
        }
        pouchGeo.computeVertexNormals();
      }
      const frontLabelGeo = new THREE.PlaneGeometry(1.18, 1.18);
      return { primary: pouchGeo, fill: null, label: frontLabelGeo };
    }

    if (modelKey === "GHEE_JAR") {
      const outer = [
        new THREE.Vector2(0, -1.16),
        new THREE.Vector2(0.76, -1.16),
        new THREE.Vector2(0.84, -1.02),
        new THREE.Vector2(0.84, 0.42),
        new THREE.Vector2(0.76, 0.66),
        new THREE.Vector2(0.64, 0.78),
        new THREE.Vector2(0.64, 0.94),
      ];
      const fill = [
        new THREE.Vector2(0, -1.08),
        new THREE.Vector2(0.76, -1.08),
        new THREE.Vector2(0.76, 0.38),
        new THREE.Vector2(0.7, 0.5),
        new THREE.Vector2(0, 0.5),
      ];
      return {
        primary: new THREE.LatheGeometry(outer, segments),
        fill: new THREE.LatheGeometry(fill, segments),
        label: new THREE.CylinderGeometry(0.848, 0.848, 0.82, segments, 1, true, -Math.PI * 0.52, Math.PI * 1.04),
      };
    }

    if (modelKey === "CURD_CONTAINER" || modelKey === "PANEER_PACK") {
      const outer = [
        new THREE.Vector2(0, -1.04),
        new THREE.Vector2(0.84, -1.04),
        new THREE.Vector2(0.93, -0.9),
        new THREE.Vector2(0.93, 0.34),
        new THREE.Vector2(0.88, 0.54),
        new THREE.Vector2(0.82, 0.68),
      ];
      const fill = [
        new THREE.Vector2(0, -0.95),
        new THREE.Vector2(0.85, -0.95),
        new THREE.Vector2(0.85, 0.32),
        new THREE.Vector2(0.78, 0.4),
        new THREE.Vector2(0, 0.4),
      ];
      return {
        primary: new THREE.LatheGeometry(outer, segments),
        fill: modelKey === "CURD_CONTAINER" ? new THREE.LatheGeometry(fill, segments) : null,
        label: new THREE.CylinderGeometry(0.938, 0.938, 0.72, segments, 1, true, -Math.PI * 0.52, Math.PI * 1.04),
      };
    }

    if (modelKey === "BUTTER_PACK") {
      const outer = [
        new THREE.Vector2(0, -0.78),
        new THREE.Vector2(0.94, -0.78),
        new THREE.Vector2(1.02, -0.64),
        new THREE.Vector2(1.02, 0.14),
        new THREE.Vector2(0.96, 0.32),
        new THREE.Vector2(0.9, 0.44),
      ];
      const fill = [
        new THREE.Vector2(0, -0.7),
        new THREE.Vector2(0.94, -0.7),
        new THREE.Vector2(0.94, 0.12),
        new THREE.Vector2(0.86, 0.2),
        new THREE.Vector2(0, 0.2),
      ];
      return {
        primary: new THREE.LatheGeometry(outer, segments),
        fill: new THREE.LatheGeometry(fill, segments),
        label: new THREE.CylinderGeometry(1.028, 1.028, 0.54, segments, 1, true, -Math.PI * 0.52, Math.PI * 1.04),
      };
    }

    if (modelKey === "LASSI_BOTTLE") {
      const outer = [
        new THREE.Vector2(0, -1.52),
        new THREE.Vector2(0.58, -1.52),
        new THREE.Vector2(0.66, -1.36),
        new THREE.Vector2(0.56, 0.24),
        new THREE.Vector2(0.4, 0.78),
        new THREE.Vector2(0.32, 1.3),
        new THREE.Vector2(0.36, 1.42),
      ];
      const fill = [
        new THREE.Vector2(0, -1.44),
        new THREE.Vector2(0.59, -1.44),
        new THREE.Vector2(0.51, 0.22),
        new THREE.Vector2(0.36, 0.74),
        new THREE.Vector2(0, 0.74),
      ];
      return {
        primary: new THREE.LatheGeometry(outer, segments),
        fill: new THREE.LatheGeometry(fill, segments),
        label: new THREE.CylinderGeometry(0.595, 0.635, 0.86, segments, 1, true, -Math.PI * 0.52, Math.PI * 1.04),
      };
    }

    // Default: GLASS_BOTTLE
    const outer = [
      new THREE.Vector2(0, -1.54),
      new THREE.Vector2(0.62, -1.54),
      new THREE.Vector2(0.68, -1.44),
      new THREE.Vector2(0.68, 0.16),
      new THREE.Vector2(0.62, 0.56),
      new THREE.Vector2(0.36, 0.98),
      new THREE.Vector2(0.34, 1.38),
      new THREE.Vector2(0.37, 1.44),
      new THREE.Vector2(0.33, 1.48),
    ];
    const fill = [
      new THREE.Vector2(0, -1.46),
      new THREE.Vector2(0.62, -1.46),
      new THREE.Vector2(0.62, 0.15),
      new THREE.Vector2(0.56, 0.52),
      new THREE.Vector2(0.34, 0.88),
      new THREE.Vector2(0, 0.88),
    ];
    return {
      primary: new THREE.LatheGeometry(outer, segments),
      fill: new THREE.LatheGeometry(fill, segments),
      label: new THREE.CylinderGeometry(0.688, 0.688, 0.92, segments, 1, true, -Math.PI * 0.52, Math.PI * 1.04),
    };
  }, [modelKey, segments]);

  useEffect(() => {
    return () => {
      geometries.primary.dispose();
      geometries.fill?.dispose();
      geometries.label.dispose();
      labelTexture.dispose();
    };
  }, [geometries, labelTexture]);

  if (modelKey === "MILK_POUCH") {
    return (
      <group position={[0, -0.18, 0]}>
        <mesh geometry={geometries.primary}>
          <meshStandardMaterial color="#111312" roughness={0.42} metalness={0.14} />
        </mesh>
        {/* Front & Back Branded Labels */}
        <mesh geometry={geometries.label} position={[0, 0, 0.365]}>
          <meshStandardMaterial map={labelTexture} roughness={0.4} metalness={0.2} />
        </mesh>
        <mesh geometry={geometries.label} position={[0, 0, -0.365]} rotation={[0, Math.PI, 0]}>
          <meshStandardMaterial map={labelTexture} roughness={0.4} metalness={0.2} />
        </mesh>
        {/* Gold & Emerald Heat-Seal Top Trim */}
        <mesh position={[0, 1.14, 0]}>
          <boxGeometry args={[1.51, 0.08, 0.1]} />
          <meshStandardMaterial color="#D6B66E" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[0, -1.14, 0]}>
          <boxGeometry args={[1.51, 0.08, 0.1]} />
          <meshStandardMaterial color="#147A50" metalness={0.3} roughness={0.4} />
        </mesh>
      </group>
    );
  }

  const defaultTint =
    modelKey === "GHEE_JAR"
      ? "#D9981E"
      : modelKey === "BUTTER_PACK"
      ? "#F2DE9B"
      : modelKey === "LASSI_BOTTLE"
      ? "#FAF4E6"
      : "#F8F0DC";

  const yOffset =
    modelKey === "BUTTER_PACK"
      ? -0.78
      : modelKey === "CURD_CONTAINER" || modelKey === "PANEER_PACK"
      ? -0.48
      : modelKey === "GHEE_JAR"
      ? -0.36
      : -0.04;

  const lidProps =
    modelKey === "BUTTER_PACK"
      ? { y: 0.52, r: 0.94, h: 0.18 }
      : modelKey === "CURD_CONTAINER" || modelKey === "PANEER_PACK"
      ? { y: 0.76, r: 0.87, h: 0.2 }
      : modelKey === "GHEE_JAR"
      ? { y: 0.98, r: 0.71, h: 0.22 }
      : modelKey === "LASSI_BOTTLE"
      ? { y: 1.46, r: 0.37, h: 0.2 }
      : { y: 1.5, r: 0.385, h: 0.22 };

  const labelY =
    modelKey === "BUTTER_PACK"
      ? -0.26
      : modelKey === "CURD_CONTAINER" || modelKey === "PANEER_PACK"
      ? -0.28
      : modelKey === "GHEE_JAR"
      ? -0.32
      : -0.52;

  return (
    <group position={[0, yOffset, 0]}>
      {/* Natural Dairy Fill (or Stacked Snow-White Paneer Cubes) */}
      {modelKey === "PANEER_PACK" ? (
        <group position={[0, -0.3, 0]}>
          {[
            [-0.28, -0.34, 0.2],
            [0.26, -0.34, 0.22],
            [-0.24, -0.34, -0.26],
            [0.24, -0.34, -0.24],
            [-0.22, 0.1, 0.18],
            [0.25, 0.1, 0.16],
            [0.0, 0.1, -0.24],
            [-0.08, 0.44, 0.04],
          ].map((coords, i) => (
            <mesh key={i} position={coords as [number, number, number]} rotation={[0.08 * i, 0.35 * i, 0]}>
              <boxGeometry args={[0.42, 0.38, 0.4]} />
              <meshStandardMaterial color="#FCFBF5" roughness={0.55} metalness={0.0} />
            </mesh>
          ))}
        </group>
      ) : (
        geometries.fill && (
          <mesh geometry={geometries.fill}>
            <meshStandardMaterial color={liquidTintHex || defaultTint} roughness={0.35} metalness={0.02} />
          </mesh>
        )
      )}

      {/* Crystal-Clear Heavy Luxury Glass Shell */}
      <mesh geometry={geometries.primary}>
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
      <mesh geometry={geometries.label} position={[0, labelY, 0]}>
        <meshStandardMaterial map={labelTexture} roughness={0.48} metalness={0.2} />
      </mesh>

      {/* Emerald Neck Band / Tamper Seal Accent */}
      {(modelKey === "GLASS_BOTTLE" || modelKey === "LASSI_BOTTLE") && (
        <mesh position={[0, 1.24, 0]}>
          <cylinderGeometry args={[0.352, 0.36, 0.09, Math.min(48, segments)]} />
          <meshStandardMaterial color="#0F5A3B" roughness={0.48} metalness={0.16} />
        </mesh>
      )}
      {modelKey === "PANEER_PACK" && (
        <mesh position={[0, 0.38, 0.89]}>
          <boxGeometry args={[0.14, 0.86, 0.04]} />
          <meshStandardMaterial color="#147A50" roughness={0.45} metalness={0.18} />
        </mesh>
      )}

      {/* Brushed Champagne Gold Metallic Lid */}
      <mesh position={[0, lidProps.y, 0]}>
        <cylinderGeometry args={[lidProps.r, lidProps.r, lidProps.h, Math.min(56, segments)]} />
        <meshStandardMaterial color="#D6B66E" metalness={0.88} roughness={0.24} />
      </mesh>
    </group>
  );
}

function MatteObsidianPedestal({ segments }: { segments: number }) {
  return (
    <group position={[0, -1.72, 0]}>
      <mesh receiveShadow>
        <cylinderGeometry args={[1.48, 1.62, 0.22, segments]} />
        <meshStandardMaterial color="#0D0F0E" roughness={0.92} metalness={0.06} />
      </mesh>
      <mesh position={[0, 0.112, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.49, 0.015, 14, Math.max(48, segments)]} />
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

const ANGLE_POSITIONS: Record<CameraAnglePreset, [number, number, number]> = {
  hero: [1.5, 0.75, 6.2],
  front: [0, 0.25, 6.4],
  side: [6.3, 0.35, 0.4],
  top: [0, 5.4, 2.8],
};

function AdaptiveCameraRig({
  zoomLevel,
  anglePreset,
  resetSignal,
}: {
  zoomLevel: number;
  anglePreset: CameraAnglePreset;
  resetSignal: number;
}) {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const [x, y, z] = ANGLE_POSITIONS[anglePreset];
    const vec = new THREE.Vector3(x, y, z).divideScalar(zoomLevel);
    controls.object.position.copy(vec);
    controls.target.set(0, -0.15, 0);
    controls.update();
  }, [anglePreset, zoomLevel, resetSignal]);

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableDamping
      dampingFactor={0.07}
      minDistance={3.6}
      maxDistance={8.8}
      minPolarAngle={Math.PI * 0.14}
      maxPolarAngle={Math.PI * 0.56}
    />
  );
}

export default function DairyPackagingCanvas({
  modelKey,
  productTitle,
  liquidTintHex,
  autoRotate,
  zoomLevel,
  anglePreset,
  resetSignal,
  isInView,
  adaptiveConfig,
}: DairyPackagingCanvasProps) {
  return (
    <Canvas
      dpr={adaptiveConfig.dpr}
      frameloop={isInView ? "always" : "demand"}
      camera={{ position: ANGLE_POSITIONS[anglePreset], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full touch-pan-y"
    >
      <ambientLight intensity={0.55} color="#FFF8E7" />
      <directionalLight position={[4, 6, 5]} intensity={1.7} color="#FFE9BA" />
      <directionalLight position={[-4, 3, -4]} intensity={0.78} color="#D6B66E" />
      <pointLight position={[-3, -1, 3]} intensity={0.45} color="#147A50" />

      {adaptiveConfig.enableEnvironment && (
        <Environment resolution={128}>
          <Lightformer form="rect" intensity={2.2} color="#FFF8E7" position={[0, 5, 3]} scale={[8, 2, 1]} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={1.6} color="#D6B66E" position={[-5, 2, 2]} scale={[3, 6, 1]} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={1.1} color="#147A50" position={[5, 1, -2]} scale={[3, 5, 1]} target={[0, 0, 0]} />
        </Environment>
      )}

      <RotatingModelGroup autoRotate={autoRotate} isInView={isInView}>
        <PackagingVesselMesh
          modelKey={modelKey}
          productTitle={productTitle}
          liquidTintHex={liquidTintHex}
          segments={adaptiveConfig.radialSegments}
        />
      </RotatingModelGroup>

      <MatteObsidianPedestal segments={adaptiveConfig.radialSegments} />

      {adaptiveConfig.enableContactShadows && (
        <ContactShadows position={[0, -1.6, 0]} opacity={0.65} scale={5.5} blur={2.2} far={3} />
      )}

      <AdaptiveCameraRig
        zoomLevel={zoomLevel}
        anglePreset={anglePreset}
        resetSignal={resetSignal}
      />
    </Canvas>
  );
}
