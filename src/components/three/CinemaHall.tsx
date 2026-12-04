"use client";

import React, { useState, useMemo, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, RoundedBox, Text } from "@react-three/drei";
import * as THREE from "three";
import { useBooking } from "@/store/booking";

const TIERS = {
  standard: { color: "#6B0F1A", trim: "#D4AF37", price: 15, name: "Standard" },
  premium: { color: "#B8860B", trim: "#FFD700", price: 25, name: "Premium" },
  clubRoyal: { color: "#1A0B2E", trim: "#00E5FF", price: 40, name: "Club Royal" },
  sold: { color: "#1A1A1A", trim: "#333333", price: 0, name: "Sold Out" }
};

const Seat = React.memo(({ data }: { data: any }) => {
  const [hovered, setHovered] = useState(false);
  const isSelected = useBooking((s) => s.selectedSeats.some((seat) => seat.id === data.id));
  const toggleSeat = useBooking((s) => s.toggleSeat);
  
  const tierData = isSelected 
    ? { ...TIERS[data.tier as keyof typeof TIERS], color: "#00E5FF", trim: "#FFFFFF" } 
    : TIERS[data.tier as keyof typeof TIERS];

  const isOccupied = data.tier === "sold";
  const angleY = data.x * 0.04; 

  return (
    <group position={[data.x, data.y, data.z]} rotation={[0, angleY, 0]}>
      {/* INVISIBLE HITBOX */}
      <mesh 
        position={[0, 0.8, 0]} 
        visible={false}
        onClick={(e) => {
          e.stopPropagation();
          if (!isOccupied) {
            toggleSeat({ id: data.id, row: data.row, col: data.col, tier: data.tier, price: tierData.price });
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
          setHovered(false);
          document.body.style.cursor = "default";
        }}
      >
        <boxGeometry args={[1.2, 1.8, 1.2]} />
      </mesh>

      {/* Seat Model */}
      <RoundedBox args={[0.9, 0.3, 0.9]} radius={0.05} smoothness={2} position={[0, 0.15, -0.1]}>
        <meshStandardMaterial color={hovered ? tierData.trim : tierData.color} roughness={0.6} metalness={0.2} />
      </RoundedBox>
      <RoundedBox args={[0.9, 0.2, 0.8]} radius={0.1} smoothness={2} position={[0, 0.4, 0]}>
        <meshStandardMaterial color={hovered ? tierData.trim : tierData.color} roughness={0.6} metalness={0.2} />
      </RoundedBox>
      <RoundedBox args={[0.9, 1.0, 0.25]} radius={0.1} smoothness={2} position={[0, 0.9, 0.4]} rotation={[0.1, 0, 0]}>
        <meshStandardMaterial color={hovered ? tierData.trim : tierData.color} roughness={0.6} metalness={0.2} />
      </RoundedBox>
      <RoundedBox args={[0.7, 0.35, 0.2]} radius={0.08} smoothness={2} position={[0, 1.5, 0.45]} rotation={[0.1, 0, 0]}>
        <meshStandardMaterial color={hovered ? tierData.trim : tierData.color} roughness={0.6} metalness={0.2} />
      </RoundedBox>
      <RoundedBox args={[0.15, 0.3, 0.9]} radius={0.05} smoothness={2} position={[-0.55, 0.6, 0.1]}>
        <meshStandardMaterial color={hovered ? tierData.trim : tierData.color} roughness={0.6} metalness={0.2} />
      </RoundedBox>
      <RoundedBox args={[0.15, 0.3, 0.9]} radius={0.05} smoothness={2} position={[0.55, 0.6, 0.1]}>
        <meshStandardMaterial color={hovered ? tierData.trim : tierData.color} roughness={0.6} metalness={0.2} />
      </RoundedBox>
    </group>
  );
});
Seat.displayName = "Seat";

// --- FIXED SIDE WALL DESIGN ---
function SideWall({ side }: { side: "left" | "right" }) {
  const xPos = side === "left" ? -18 : 18;
  const rotY = side === "left" ? Math.PI / 2 : -Math.PI / 2;

  return (
    <group position={[xPos, 0, -2]} rotation={[0, rotY, 0]}>
      {/* Solid Wall Background (Royal Blue) */}
      <mesh position={[0, 10, 0]}>
        <planeGeometry args={[40, 24]} />
        <meshStandardMaterial color="#0A1128" roughness={0.9} />
      </mesh>

      {/* Bottom Wainscoting (Dark Wood) */}
      <mesh position={[0, 2, 0.1]}>
        <boxGeometry args={[40, 4, 0.2]} />
        <meshStandardMaterial color="#1A110D" roughness={0.4} />
      </mesh>

      {/* Wall Curtains & Lamps - distributed along the local X axis (which becomes the room's Z axis) */}
      {Array.from({ length: 9 }).map((_, i) => {
        const localX = (i - 4) * 4.5;
        return (
          <group key={i} position={[localX, 0, 0]}>
            {/* Velvet Curtain Drapery hugging the wall */}
            <mesh position={[0, 11, 0.15]}>
              <boxGeometry args={[3.5, 14, 0.15]} />
              <meshStandardMaterial color="#4A0E17" roughness={0.95} />
            </mesh>
            
            {/* Wood Pillar separating the curtains */}
            <mesh position={[0, 11, 0.3]}>
               <boxGeometry args={[0.5, 18, 0.4]} />
               <meshStandardMaterial color="#1A110D" roughness={0.3} />
            </mesh>

            {/* Golden Wall Lamp */}
            <group position={[0, 7, 0.5]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.3, 0.3, 0.1, 16]} />
                <meshStandardMaterial color="#D4AF37" metalness={0.9} />
              </mesh>
              <mesh position={[0, 0.4, 0.2]} rotation={[0.4, 0, 0]}>
                <cylinderGeometry args={[0.05, 0.05, 1, 8]} />
                <meshStandardMaterial color="#D4AF37" metalness={0.9} />
              </mesh>
              <mesh position={[0, 0.8, 0.4]}>
                <sphereGeometry args={[0.25, 16, 16]} />
                <meshBasicMaterial color="#FFD700" />
              </mesh>
              {/* Lamp Glow */}
              <pointLight position={[0, 0.8, 0.4]} intensity={25} color="#FFD700" distance={12} />
            </group>
          </group>
        );
      })}

      {/* Gold Crown Molding (Top of wall) */}
      <mesh position={[0, 20, 0.2]}>
        <boxGeometry args={[40, 0.5, 0.5]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.9} />
      </mesh>
    </group>
  );
}

function Room() {
  return (
    <group>
      {/* --- MAIN SCREEN & STAGE CURTAINS --- */}
      <mesh position={[0, 6, -12]}>
        <planeGeometry args={[24, 12]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
      <Suspense fallback={null}>
        <Text position={[0, 6, -11.9]} fontSize={1.8} color="#D4AF37" anchorX="center" anchorY="middle" letterSpacing={0.2}>
          NOW SHOWING
        </Text>
      </Suspense>

      {/* Stage Curtains framing the screen */}
      <mesh position={[-13, 6, -11.8]}>
        <planeGeometry args={[4, 13, 32, 32]} />
        <meshStandardMaterial color="#8B0000" roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[13, 6, -11.8]}>
        <planeGeometry args={[4, 13, 32, 32]} />
        <meshStandardMaterial color="#8B0000" roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 12, -11.7]}>
        <planeGeometry args={[30, 2.5, 32, 32]} />
        <meshStandardMaterial color="#8B0000" roughness={0.8} side={THREE.DoubleSide} />
      </mesh>

      {/* Stage Backlights (Pointing down and red) */}
      <pointLight position={[-13, 8, -10]} intensity={100} color="#FF5555" distance={15} />
      <pointLight position={[13, 8, -10]} intensity={100} color="#FF5555" distance={15} />

      {/* --- FLOOR --- */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#2A2A2A" roughness={0.9} />
      </mesh>
      {/* Center Carpet */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <planeGeometry args={[6, 40]} />
        <meshStandardMaterial color="#4A0E17" />
      </mesh>

      {/* --- SIDE WALLS --- */}
      <SideWall side="left" />
      <SideWall side="right" />

      {/* --- CEILING --- */}
      <mesh position={[0, 22, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[40, 50]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      
      {/* Ceiling Light Panels */}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={i} position={[(i % 4 - 1.5) * 8, 21.9, Math.floor(i / 4) * 12 - 6]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[4, 4]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
      ))}

      {/* --- STAIRS --- */}
      {Array.from({ length: 9 }).map((_, i) => (
        <group key={i}>
          <mesh position={[-14, i * 0.4, i * 2 - 2]}>
            <boxGeometry args={[3, 0.4 * i + 0.1, 2]} />
            <meshStandardMaterial color="#2E1F18" />
          </mesh>
          <mesh position={[14, i * 0.4, i * 2 - 2]}>
            <boxGeometry args={[3, 0.4 * i + 0.1, 2]} />
            <meshStandardMaterial color="#2E1F18" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function generateSeats() {
  const seats = [];
  const rows = 8;
  const cols = 14;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (c === 4 || c === 9) continue; 
      const xPos = (c - cols / 2) * 1.15; 
      const curve = Math.pow(Math.abs(xPos), 1.5) * 0.08;
      const isOccupied = Math.random() < 0.2;
      let tier: "standard" | "premium" | "clubRoyal" | "sold" = "standard";
      if (isOccupied) tier = "sold";
      else if (r >= 6) tier = "clubRoyal";
      else if (r >= 3) tier = "premium";
      
      seats.push({
        id: `R${r + 1}-S${c + 1}`, row: r + 1, col: c + 1,
        x: xPos, y: r * 0.5, z: r * 2 - 2 + curve, tier
      });
    }
  }
  return seats;
}

export default function CinemaHall() {
  const seats = useMemo(() => generateSeats(), []);

  return (
    <div className="h-full w-full bg-[#1a1a1a]">
      <Canvas 
        camera={{ position: [0, 12, 26], fov: 50 }}
        dpr={[1, 1.5]}
        performance={{ min: 0.5 }}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#1a1a1a"]} />
        
        {/* BRIGHT GLOBAL LIGHTING */}
        <ambientLight intensity={1.2} />
        <directionalLight position={[0, 25, 10]} intensity={1.5} color="#ffffff" />

        {/* Ceiling General Lighting */}
        <pointLight position={[-10, 18, -5]} intensity={80} color="#FFFFFF" distance={40} />
        <pointLight position={[10, 18, -5]} intensity={80} color="#FFFFFF" distance={40} />
        <pointLight position={[0, 18, 5]} intensity={100} color="#FFFFFF" distance={40} />

        <Room />
        <group>
          {seats.map((seat) => <Seat key={seat.id} data={seat} />)}
        </group>
        
        <OrbitControls 
          enablePan={false} 
          enableZoom={true}
          enableDamping={true}
          dampingFactor={0.05}
          minAzimuthAngle={-Math.PI / 6} 
          maxAzimuthAngle={Math.PI / 6}  
          minPolarAngle={Math.PI / 6}    
          maxPolarAngle={Math.PI / 2.1}  
          minDistance={12}
          maxDistance={35}
          target={[0, 3, -5]} 
        />
      </Canvas>
    </div>
  );
}