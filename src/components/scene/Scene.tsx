"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useWorldStore } from "@/store/useWorldStore";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const ZONES = {
  command: [0, 2, 5],
  lounge: [8, 2, 5],
  garage: [0, 2, -6],
} as const;

type Zone = keyof typeof ZONES;

function CameraRig() {
  const { camera } = useThree();
  const zone = useWorldStore((s) => s.currentZone);

  const target = new THREE.Vector3();

  useFrame(() => {
    const pos = ZONES[zone];

    target.set(pos[0], pos[1], pos[2]);

    // smooth movement
    camera.position.lerp(target, 0.08);

    // always look at center
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 2, 5], fov: 50 }}>
      {/* lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1} />

      {/* floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#111111" />
      </mesh>

      {/* test objects per zone reference */}
      <mesh position={[0, 1, 0]}>
        <boxGeometry />
        <meshStandardMaterial color="orange" />
      </mesh>

      <mesh position={[8, 1, 0]}>
        <boxGeometry />
        <meshStandardMaterial color="hotpink" />
      </mesh>

      <mesh position={[0, 1, -6]}>
        <boxGeometry />
        <meshStandardMaterial color="cyan" />
      </mesh>

      {/* camera system */}
      <CameraRig />
    </Canvas>
  );
}