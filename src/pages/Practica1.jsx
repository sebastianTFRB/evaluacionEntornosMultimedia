// src/pages/Laboratorio/Practica1.jsx
import React, { useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import * as THREE from "three";

function Trio({ position=[0,0,0], rotationDeg=[0,0,0], scale=1, name="Grupo" }) {
  const ref = useRef();
  // rotación en grados → radianes
  const rot = rotationDeg.map(THREE.MathUtils.degToRad);

  return (
    <group
      ref={ref}
      name={name}
      position={position}
      rotation={rot}
      scale={scale}
      visible={true}
      userData={{ etiqueta: "practica-1" }}
    >
      {/* 1) Cubo */}
      <mesh position={[-1.8, 1, 0]} castShadow>
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <meshStandardMaterial color="#3fa7ff" metalness={0.2} roughness={0.5} />
      </mesh>

      {/* 2) Esfera */}
      <mesh position={[0, 1, 0]} castShadow>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial color="#ff7a59" metalness={0.6} roughness={0.2} />
      </mesh>

      {/* 3) Cono */}
      <mesh position={[1.8, 0.9, 0]} castShadow>
        <coneGeometry args={[0.7, 1.6, 32]} />
        <meshStandardMaterial color="#7bd389" metalness={0.1} roughness={0.7} />
      </mesh>
    </group>
  );
}

export default function Practica1() {
  return (
    <div style={{ height: "100vh" }}>
      <Canvas
        shadows
        camera={{ position: [8, 6, 10], fov: 45 }}
        style={{ background: "#111" }}
      >
        <hemisphereLight intensity={0.35} />
        <directionalLight position={[8, 12, 6]} intensity={1} castShadow />

        <Environment preset="studio" />

        {/* Suelo */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[40, 40]} />
          <meshStandardMaterial color="#303030" />
        </mesh>

        {/* Grupo A: cambios en position y rotation */}
        <Trio
          name="Grupo-A"
          position={[-8, 0, 0]}
          rotationDeg={[8, 0, 0]}   // (ver punto 4)
          scale={1}
        />

        {/* Grupo B: escala no uniforme + rotation */}
        <Trio
          name="Grupo-B"
          position={[0, 
            9, 0]}
          rotationDeg={[10, 0, 0]}  // (ver punto 4)
          scale={[1, 1.4, 1]}       // cambio significativo #2
        />

        {/* Grupo C: desplazado en Z y más grande + rotation */}
        <Trio
          name="Grupo-C"
          position={[8, 0, 2]}
          rotationDeg={[15, 0, 0]}  // (ver punto 4)
          scale={1.25}              // cambio significativo #3
        />

        <OrbitControls />
      </Canvas>
    </div>
  );
}