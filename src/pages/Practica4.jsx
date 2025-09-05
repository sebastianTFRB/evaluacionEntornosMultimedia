// src/Laboratorio/Practica-4.jsx
import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { GUI } from "three/examples/jsm/libs/lil-gui.module.min.js";

const Practica4 = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    // ----- Renderizador -----
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    mountRef.current.appendChild(renderer.domElement);

    // ----- Escena -----
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x202020);

    // ----- Cámara -----
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(5, 5, 8);
    scene.add(camera);

    // ----- Objetos -----
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(20, 20),
      new THREE.MeshStandardMaterial({ color: 0x808080, side: THREE.DoubleSide })
    );
    plane.rotation.x = -Math.PI / 2;
    plane.receiveShadow = true;
    scene.add(plane);

    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(1, 32, 32),
      new THREE.MeshStandardMaterial({ color: 0xff0000 })
    );
    sphere.castShadow = true;
    sphere.position.set(0, 1, 0);
    scene.add(sphere);

    // ----- Luces -----
    const ambientLight = new THREE.AmbientLight(0xffffff, 1); // intensidad inicial = 1
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 2);
    pointLight.position.set(3, 5, 3);
    pointLight.castShadow = true;
    scene.add(pointLight);

    // ----- GUI -----
    const gui = new GUI();

    // Luz ambiental: intensidad
    gui.add(ambientLight, "intensity", 0, 3, 0.1).name("Ambient Intensity");

    // Luz ambiental: color
    gui
      .addColor({ color: ambientLight.color.getHex() }, "color")
      .name("Ambient Color")
      .onChange((value) => ambientLight.color.set(value));

    // Luz puntual: intensidad
    gui.add(pointLight, "intensity", 0, 5, 0.1).name("Point Intensity");

    // ----- OrbitControls -----
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    // ----- Animación -----
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // ----- Resize -----
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      gui.destroy();
      mountRef.current.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} />;
};

export default Practica4;
