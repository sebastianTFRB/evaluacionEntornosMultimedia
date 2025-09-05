import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

export default function Practica3R3F() {
  return (
    <Canvas shadows camera={{ position: [5, 5, 10], fov: 60 }} style={{ height: "100vh" }}>
      {/* Luces */}
      <ambientLight intensity={0.2} color="white" />
      <directionalLight position={[5, 10, 5]} intensity={1} castShadow />
      <pointLight position={[-3, 4, 0]} intensity={1} color="cyan" castShadow />

      {/* Suelo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#333" />
      </mesh>

      {/* Esfera */}
      <mesh position={[0, 1, 0]} castShadow>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color="#ff8844" />
      </mesh>

      <OrbitControls />
    </Canvas>
  );
}
