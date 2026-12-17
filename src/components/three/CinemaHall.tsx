"use client";

import React, { useState, useMemo, useRef, useEffect, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text, Html } from "@react-three/drei";
import * as THREE from "three";
import { useBooking } from "@/store/booking";

const ROW_LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H"];

const TIERS = {
  standard: { color: "#6B0F1A", trim: "#D4AF37", price: 15, name: "Standard" },
  premium: { color: "#9E7208", trim: "#FFD700", price: 25, name: "Premium" },
  clubRoyal: { color: "#220D3D", trim: "#00E5FF", price: 40, name: "Club Royal" },
  sold: { color: "#1A1A1A", trim: "#333333", price: 0, name: "Sold Out" },
} as const;

type TierKey = keyof typeof TIERS;

const hitboxGeo = new THREE.BoxGeometry(1.25, 1.9, 1.45);
const baseGeo = new THREE.BoxGeometry(0.92, 0.24, 0.95);
const cushionGeo = new THREE.BoxGeometry(0.94, 0.22, 0.86);
const backGeo = new THREE.BoxGeometry(0.94, 1.08, 0.24);
const headrestGeo = new THREE.BoxGeometry(0.72, 0.34, 0.22);
const footrestGeo = new THREE.BoxGeometry(0.86, 0.14, 0.48);
const armGeo = new THREE.BoxGeometry(0.16, 0.32, 0.96);
const cupholderGeo = new THREE.CylinderGeometry(0.06, 0.05, 0.04, 10);

const stairTreadGeo = new THREE.BoxGeometry(2.1, 0.1, 1.05);
const stairRiserGeo = new THREE.BoxGeometry(2.05, 0.22, 0.12);
const stairLedGeo = new THREE.BoxGeometry(2.08, 0.035, 0.06);
const stairPostGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.05, 8);

const MATS: Record<TierKey, THREE.MeshStandardMaterial> = {
  standard: new THREE.MeshStandardMaterial({ color: TIERS.standard.color, roughness: 0.55, metalness: 0.2 }),
  premium: new THREE.MeshStandardMaterial({ color: TIERS.premium.color, roughness: 0.45, metalness: 0.3 }),
  clubRoyal: new THREE.MeshStandardMaterial({ color: TIERS.clubRoyal.color, roughness: 0.35, metalness: 0.38 }),
  sold: new THREE.MeshStandardMaterial({ color: TIERS.sold.color, roughness: 0.85, metalness: 0.05 }),
};

const HOVER_MATS: Record<TierKey, THREE.MeshStandardMaterial> = {
  standard: new THREE.MeshStandardMaterial({ color: TIERS.standard.trim, roughness: 0.35, metalness: 0.4 }),
  premium: new THREE.MeshStandardMaterial({ color: TIERS.premium.trim, roughness: 0.35, metalness: 0.4 }),
  clubRoyal: new THREE.MeshStandardMaterial({ color: TIERS.clubRoyal.trim, roughness: 0.3, metalness: 0.45 }),
  sold: MATS.sold,
};

const SELECTED_MAT = new THREE.MeshStandardMaterial({
  color: "#00E5FF",
  emissive: "#005566",
  roughness: 0.3,
  metalness: 0.35,
});

const GOLD_TRIM_MAT = new THREE.MeshStandardMaterial({
  color: "#D4AF37",
  metalness: 0.85,
  roughness: 0.25,
});

const STAIR_TREAD_MAT = new THREE.MeshStandardMaterial({
  color: "#22181A",
  roughness: 0.65,
  metalness: 0.15,
});

const STAIR_RISER_MAT = new THREE.MeshStandardMaterial({
  color: "#141013",
  roughness: 0.8,
});

interface SeatData {
  id: string;
  row: string;
  rowIndex: number;
  col: number;
  x: number;
  y: number;
  z: number;
  tier: TierKey;
}

const ReclinerSeat = React.memo(({ data }: { data: SeatData }) => {
  const [hovered, setHovered] = useState(false);
  const isSelected = useBooking((s) => s.selectedSeats.some((seat) => seat.id === data.id));
  const toggleSeat = useBooking((s) => s.toggleSeat);

  const isOccupied = data.tier === "sold";
  const isRoyal = data.tier === "clubRoyal";
  const angleY = data.x * 0.04;
  const reclineAngle = isRoyal ? 0.24 : 0.14;

  const material = isSelected
    ? SELECTED_MAT
    : hovered && !isOccupied
      ? HOVER_MATS[data.tier]
      : MATS[data.tier];

  return (
    <group position={[data.x, data.y, data.z]} rotation={[0, angleY, 0]}>
      <mesh
        geometry={hitboxGeo}
        position={[0, 0.85, -0.05]}
        visible={false}
        onClick={(e) => {
          e.stopPropagation();
          if (!isOccupied) {
            toggleSeat({
              id: data.id,
              row: data.row,
              col: data.col,
              tier: TIERS[data.tier].name as "Standard" | "Premium" | "Club Royal",
              price: TIERS[data.tier].price,
            });
          }
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          if (!isOccupied) {
            setHovered(true);
            document.body.style.cursor = "pointer";
          }
        }}
        onPointerOut={() => {
          if (hovered) setHovered(false);
          document.body.style.cursor = "default";
        }}
      />

      <mesh geometry={baseGeo} material={material} position={[0, 0.12, -0.05]} />
      <mesh geometry={cushionGeo} material={material} position={[0, 0.34, -0.02]} />
      <mesh geometry={backGeo} material={material} position={[0, 0.92, 0.42]} rotation={[reclineAngle, 0, 0]} />
      <mesh
        geometry={headrestGeo}
        material={isRoyal ? GOLD_TRIM_MAT : material}
        position={[0, 1.48, isRoyal ? 0.56 : 0.49]}
        rotation={[reclineAngle, 0, 0]}
      />
      <mesh
        geometry={footrestGeo}
        material={material}
        position={[0, isRoyal ? 0.3 : 0.2, isRoyal ? -0.62 : -0.52]}
        rotation={[isRoyal ? -0.25 : -0.65, 0, 0]}
      />
      <mesh geometry={armGeo} material={material} position={[-0.53, 0.52, 0.04]} />
      <mesh geometry={armGeo} material={material} position={[0.53, 0.52, 0.04]} />
      <mesh geometry={cupholderGeo} material={GOLD_TRIM_MAT} position={[0.53, 0.69, -0.3]} />

      {hovered && !isOccupied && (
        <Html position={[0, 2.05, 0]} center distanceFactor={14} style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-lg border border-[#D4AF37]/60 bg-black/90 px-2.5 py-1 text-[11px] font-mono text-white shadow-lg">
            <span className="font-bold text-[#00E5FF]">{data.id}</span> Â· {TIERS[data.tier].name} (${TIERS[data.tier].price})
          </div>
        </Html>
      )}
    </group>
  );
});
ReclinerSeat.displayName = "ReclinerSeat";

function SideWall({ side }: { side: "left" | "right" }) {
  const xPos = side === "left" ? -19.5 : 19.5;
  const rotY = side === "left" ? Math.PI / 2 : -Math.PI / 2;

  return (
    <group position={[xPos, 0, 1]} rotation={[0, rotY, 0]}>
      <mesh position={[0, 10.5, 0]}>
        <planeGeometry args={[48, 23]} />
        <meshStandardMaterial color="#0A1020" roughness={0.88} side={THREE.FrontSide} />
      </mesh>

      <mesh position={[0, 1.8, 0.1]}>
        <planeGeometry args={[48, 3.6]} />
        <meshStandardMaterial color="#241610" roughness={0.45} side={THREE.FrontSide} />
      </mesh>
      <mesh position={[0, 3.65, 0.15]}>
        <boxGeometry args={[48, 0.14, 0.12]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.85} roughness={0.25} />
      </mesh>

      {Array.from({ length: 8 }).map((_, i) => {
        const localX = (i - 3.5) * 5.2;
        return (
          <group key={i} position={[localX, 0, 0]}>
            <mesh position={[0, 11, 0.12]}>
              <planeGeometry args={[3.6, 13.5]} />
              <meshStandardMaterial color="#4A0E1A" roughness={0.92} side={THREE.FrontSide} />
            </mesh>
            <mesh position={[2.6, 11, 0.2]}>
              <boxGeometry args={[0.45, 18, 0.25]} />
              <meshStandardMaterial color="#18100D" roughness={0.35} />
            </mesh>
            <mesh position={[2.6, 11, 0.35]}>
              <boxGeometry args={[0.07, 14, 0.04]} />
              <meshBasicMaterial color={i % 2 === 0 ? "#00E5FF" : "#D4AF37"} />
            </mesh>
            <group position={[0, 7.2, 0.35]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.3, 0.2, 0.12, 10]} />
                <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.25} />
              </mesh>
              <mesh position={[0, 0.6, 0.18]}>
                <cylinderGeometry args={[0.13, 0.2, 0.8, 10]} />
                <meshBasicMaterial color="#FFE8A3" />
              </mesh>
            </group>
          </group>
        );
      })}

      <mesh position={[0, 20.5, 0.2]}>
        <boxGeometry args={[48, 0.5, 0.4]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.85} roughness={0.25} />
      </mesh>
    </group>
  );
}

function AuditoriumStairs({ side }: { side: "left" | "right" }) {
  const xBase = side === "left" ? -11.4 : 11.4;
  const railX = side === "left" ? -12.35 : 12.35;

  return (
    <group>
      {ROW_LETTERS.map((letter, i) => {
        const yBase = i * 0.5;
        const zBase = i * 2.1 - 2;
        const ledColor = i >= 6 ? "#00E5FF" : "#D4AF37";

        return (
          <group key={`${side}-${letter}`}>
            <mesh geometry={stairTreadGeo} material={STAIR_TREAD_MAT} position={[xBase, yBase + 0.05, zBase - 0.52]} />
            <mesh geometry={stairRiserGeo} material={STAIR_RISER_MAT} position={[xBase, yBase - 0.05, zBase - 1.0]} />
            <mesh geometry={stairLedGeo} position={[xBase, yBase + 0.09, zBase - 1.02]}>
              <meshBasicMaterial color={ledColor} />
            </mesh>

            <mesh geometry={stairTreadGeo} material={STAIR_TREAD_MAT} position={[xBase, yBase + 0.3, zBase + 0.52]} />
            <mesh geometry={stairRiserGeo} material={STAIR_RISER_MAT} position={[xBase, yBase + 0.18, zBase + 0.02]} />
            <mesh geometry={stairLedGeo} position={[xBase, yBase + 0.34, zBase + 0.0]}>
              <meshBasicMaterial color={ledColor} />
            </mesh>

            {i % 2 === 0 && (
              <mesh geometry={stairPostGeo} material={GOLD_TRIM_MAT} position={[railX, yBase + 0.72, zBase]} />
            )}
          </group>
        );
      })}

      <mesh
        material={GOLD_TRIM_MAT}
        position={[railX, 2.95, 5.35]}
        rotation={[Math.PI / 2 - 0.235, 0, 0]}
      >
        <cylinderGeometry args={[0.045, 0.045, 16.5, 10]} />
      </mesh>
    </group>
  );
}

function CinemaAtmosphere({ movieTitle }: { movieTitle?: string }) {
  const beamRef = useRef<THREE.Mesh>(null);
  const screenGlowRef = useRef<THREE.MeshBasicMaterial>(null);
  const leftCurtainRef = useRef<THREE.Mesh>(null);
  const rightCurtainRef = useRef<THREE.Mesh>(null);
  const motesRef = useRef<THREE.Points>(null);

  const motePositions = useMemo(() => {
    const count = 90;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const t = Math.random();
      arr[i * 3] = (Math.random() - 0.5) * (2 + t * 20);
      arr[i * 3 + 1] = 4.2 + Math.random() * 10;
      arr[i * 3 + 2] = 21 - t * 32;
    }
    return arr;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (beamRef.current) {
      const mat = beamRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.048 + Math.sin(t * 2.0) * 0.012;
    }
    if (screenGlowRef.current) {
      const pulse = 0.9 + Math.sin(t * 1.6) * 0.07;
      screenGlowRef.current.color.setRGB(pulse * 0.92, pulse * 0.97, 1.0);
    }
    if (leftCurtainRef.current && rightCurtainRef.current) {
      leftCurtainRef.current.rotation.y = Math.sin(t * 0.8) * 0.025;
      rightCurtainRef.current.rotation.y = -Math.sin(t * 0.8) * 0.025;
    }
    if (motesRef.current) {
      motesRef.current.rotation.z = Math.sin(t * 0.2) * 0.03;
      motesRef.current.position.y = Math.sin(t * 0.5) * 0.15;
    }
  });

  return (
    <group>
      <mesh position={[0, 6.8, -12.2]}>
        <planeGeometry args={[25, 11.8]} />
        <meshBasicMaterial ref={screenGlowRef} color="#E6F7FF" />
      </mesh>

      <mesh position={[0, 6.8, -12.3]}>
        <planeGeometry args={[26.2, 12.8]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.88} roughness={0.22} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.45, -12.0]}>
        <boxGeometry args={[27, 0.9, 2.2]} />
        <meshStandardMaterial color="#1A110D" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.92, -10.92]}>
        <boxGeometry args={[26.5, 0.08, 0.08]} />
        <meshBasicMaterial color="#00E5FF" />
      </mesh>

      <Suspense fallback={null}>
        <Text
          position={[0, 7.2, -12.08]}
          fontSize={1.35}
          color="#091024"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.14}
          maxWidth={21}
        >
          {movieTitle ? movieTitle.toUpperCase() : "CINEMAÂ³D Â· CLUB ROYAL"}
        </Text>
        <Text
          position={[0, 5.4, -12.08]}
          fontSize={0.52}
          color="#7C4DFF"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.32}
        >
          DOLBY ATMOS Â· 4K LASER IMAX
        </Text>
      </Suspense>

      <mesh ref={leftCurtainRef} position={[-13.8, 6.8, -11.7]}>
        <boxGeometry args={[3.4, 13.4, 0.4]} />
        <meshStandardMaterial color="#7A0B18" roughness={0.85} />
      </mesh>
      <mesh ref={rightCurtainRef} position={[13.8, 6.8, -11.7]}>
        <boxGeometry args={[3.4, 13.4, 0.4]} />
        <meshStandardMaterial color="#7A0B18" roughness={0.85} />
      </mesh>
      <mesh position={[0, 13.3, -11.5]}>
        <boxGeometry args={[31, 2.0, 0.5]} />
        <meshStandardMaterial color="#660812" roughness={0.85} />
      </mesh>

      <mesh position={[0, 11, 24]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[40, 22]} />
        <meshStandardMaterial color="#0A0D18" roughness={0.9} side={THREE.FrontSide} />
      </mesh>

      <mesh ref={beamRef} position={[0, 10.2, 4.5]} rotation={[-Math.PI / 2 - 0.19, 0, 0]}>
        <coneGeometry args={[12.5, 33, 24, 1, true]} />
        <meshBasicMaterial
          color="#7CE8FF"
          transparent
          opacity={0.05}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <points ref={motesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[motePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.09}
          color="#BFF4FF"
          transparent
          opacity={0.55}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

function Room({ movieTitle }: { movieTitle?: string }) {
  return (
    <group>
      <CinemaAtmosphere movieTitle={movieTitle} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 2]}>
        <planeGeometry args={[54, 58]} />
        <meshStandardMaterial color="#181820" roughness={0.9} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 2]}>
        <planeGeometry args={[6.4, 44]} />
        <meshStandardMaterial color="#5A101C" />
      </mesh>

      <SideWall side="left" />
      <SideWall side="right" />

      <mesh position={[0, 21.5, 2]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[42, 54]} />
        <meshStandardMaterial color="#0A0C12" side={THREE.FrontSide} />
      </mesh>

      {[-7, 7].map((x) => (
        <mesh key={x} position={[x, 21.35, 3]}>
          <boxGeometry args={[0.25, 0.15, 38]} />
          <meshBasicMaterial color="#00E5FF" />
        </mesh>
      ))}
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} position={[0, 21.35, i * 6 - 10]}>
          <boxGeometry args={[14, 0.12, 0.25]} />
          <meshBasicMaterial color="#D4AF37" />
        </mesh>
      ))}

      <mesh position={[0, 3.6, 9.6]}>
        <boxGeometry args={[19, 0.9, 0.08]} />
        <meshStandardMaterial color="#00E5FF" transparent opacity={0.18} roughness={0.1} metalness={0.8} />
      </mesh>
      <mesh position={[0, 4.08, 9.6]}>
        <boxGeometry args={[19.2, 0.08, 0.12]} />
        <meshBasicMaterial color="#00E5FF" />
      </mesh>

      <AuditoriumStairs side="left" />
      <AuditoriumStairs side="right" />

      {ROW_LETTERS.map((letter, i) => (
        <Suspense key={letter} fallback={null}>
          <Text position={[-9.8, i * 0.5 + 0.65, i * 2.1 - 2]} fontSize={0.55} color="#D4AF37" anchorX="center" anchorY="middle">
            {letter}
          </Text>
          <Text position={[9.8, i * 0.5 + 0.65, i * 2.1 - 2]} fontSize={0.55} color="#D4AF37" anchorX="center" anchorY="middle">
            {letter}
          </Text>
        </Suspense>
      ))}
    </group>
  );
}

function generateSeats(): SeatData[] {
  const seats: SeatData[] = [];
  const cols = 14;

  for (let r = 0; r < ROW_LETTERS.length; r++) {
    const rowLetter = ROW_LETTERS[r];
    let seatNum = 1;

    for (let c = 0; c < cols; c++) {
      if (c === 4 || c === 9) continue;
      const xPos = (c - (cols - 1) / 2) * 1.2;
      const curve = Math.pow(Math.abs(xPos), 1.45) * 0.07;
      const isOccupied = ((r * 17 + c * 31) % 10) < 2;

      let tier: TierKey = "standard";
      if (isOccupied) tier = "sold";
      else if (r >= 6) tier = "clubRoyal";
      else if (r >= 3) tier = "premium";

      seats.push({
        id: `${rowLetter}${seatNum}`,
        row: rowLetter,
        rowIndex: r,
        col: seatNum,
        x: xPos,
        y: r * 0.5,
        z: r * 2.1 - 2 + curve,
        tier,
      });
      seatNum++;
    }
  }
  return seats;
}

export type CameraPreset = "overview" | "front" | "royal";

const CAMERA_TARGETS: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number] }> = {
  overview: { pos: [-13.5, 9.2, 13.5], target: [1.5, 3.0, -1.5] },
  front: { pos: [0, 6.0, 11.5], target: [0, 4.5, -10] },
  royal: { pos: [-8.5, 9.5, 19.5], target: [1.0, 4.0, 7.5] },
};

function CameraRig({ preset }: { preset: CameraPreset }) {
  const controlsRef = useRef<any>(null);
  const animating = useRef(false);
  const desiredPos = useRef(new THREE.Vector3(...CAMERA_TARGETS.overview.pos));
  const desiredTarget = useRef(new THREE.Vector3(...CAMERA_TARGETS.overview.target));

  useEffect(() => {
    const cfg = CAMERA_TARGETS[preset];
    desiredPos.current.set(...cfg.pos);
    desiredTarget.current.set(...cfg.target);
    animating.current = true;
  }, [preset]);

  useFrame((state) => {
    if (!animating.current || !controlsRef.current) return;
    state.camera.position.lerp(desiredPos.current, 0.1);
    controlsRef.current.target.lerp(desiredTarget.current, 0.1);
    controlsRef.current.update();

    if (state.camera.position.distanceTo(desiredPos.current) < 0.08) {
      animating.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      onStart={() => {
        animating.current = false;
      }}
      enablePan={false}
      enableZoom={true}
      zoomSpeed={0.85}
      rotateSpeed={0.7}
      enableDamping={true}
      dampingFactor={0.07}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 2.2}
      minDistance={9}
      maxDistance={24}
      target={CAMERA_TARGETS.overview.target}
    />
  );
}

export default function CinemaHall({ cameraPreset = "overview" }: { cameraPreset?: CameraPreset }) {
  const seats = useMemo(() => generateSeats(), []);
  const movie = useBooking((s) => s.movie);
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={containerRef} data-lenis-prevent className="h-full w-full bg-[#141622]">
      <Canvas
        frameloop={inView ? "always" : "never"}
        camera={{ position: CAMERA_TARGETS.overview.pos, fov: 52 }}
        dpr={[1, 1.25]}
        gl={{ antialias: false, powerPreference: "high-performance", toneMappingExposure: 1.25 }}
      >
        <color attach="background" args={["#121420"]} />
        <fog attach="fog" args={["#121420", 45, 95]} />

        <ambientLight intensity={1.8} />
        <hemisphereLight args={["#fff4e0", "#4a1c24", 1.4]} />
        <directionalLight position={[0, 25, 12]} intensity={2.2} color="#ffffff" />
        <directionalLight position={[0, 10, -14]} intensity={1.3} color="#bfefff" />
        <pointLight position={[0, 18, -6]} intensity={2.2} decay={0} color="#FFE4B5" />
        <pointLight position={[0, 18, 8]} intensity={2.2} decay={0} color="#FFFFFF" />
        <pointLight position={[-12, 12, 2]} intensity={1.4} decay={0} color="#FFD27D" />
        <pointLight position={[12, 12, 2]} intensity={1.4} decay={0} color="#FFD27D" />

        <Room movieTitle={movie?.title} />
        <group>
          {seats.map((seat) => (
            <ReclinerSeat key={seat.id} data={seat} />
          ))}
        </group>

        <CameraRig preset={cameraPreset} />
      </Canvas>
    </div>
  );
}
