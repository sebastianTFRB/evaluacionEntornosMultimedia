import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { GUI } from "three/examples/jsm/libs/lil-gui.module.min.js";

const Practica5 = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    // ----- Renderizador -----
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true; // activar sombras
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

    // ----- Plano -----
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(20, 20),
      new THREE.MeshStandardMaterial({ color: 0x808080, side: THREE.DoubleSide })
    );
    plane.rotation.x = -Math.PI / 2;
    plane.receiveShadow = true; // recibe sombras
    scene.add(plane);

    // ----- Esfera -----
    const sphereMaterial = new THREE.MeshStandardMaterial({
      color: 0xff0000,
      metalness: 0.5,
      roughness: 0.5,
    });

    const sphere = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 32), sphereMaterial);
    sphere.castShadow = true; // proyecta sombras
    sphere.position.set(-2, 1, 0);
    scene.add(sphere);

    // ----- Cubo -----
    const cube = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), sphereMaterial);
    cube.castShadow = true;
    cube.position.set(2, 1, 0);
    scene.add(cube);

    // ----- Luces -----
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 10, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    // ----- GUI -----
    const gui = new GUI();

    // Intensidades de luces
    gui.add(ambientLight, "intensity", 0, 3, 0.1).name("Ambient Intensity");
    gui.add(directionalLight, "intensity", 0, 5, 0.1).name("Directional Intensity");

    // Posición de la luz direccional
    gui.add(directionalLight.position, "x", -10, 10, 0.1).name("DirLight X");
    gui.add(directionalLight.position, "y", -10, 10, 0.1).name("DirLight Y");
    gui.add(directionalLight.position, "z", -10, 10, 0.1).name("DirLight Z");

    // Metalness y roughness
    gui.add(sphereMaterial, "metalness", 0, 1, 0.01).name("Metalness");
    gui.add(sphereMaterial, "roughness", 0, 1, 0.01).name("Roughness");

    // Cambio de material (Standard, Phong, Lambert)
    const materialOptions = {
      Standard: () =>
        (sphere.material = cube.material = new THREE.MeshStandardMaterial({
          color: 0xff0000,
          metalness: sphereMaterial.metalness,
          roughness: sphereMaterial.roughness,
        })),
      Phong: () =>
        (sphere.material = cube.material = new THREE.MeshPhongMaterial({
          color: 0xff0000,
          shininess: 100,
        })),
      Lambert: () =>
        (sphere.material = cube.material = new THREE.MeshLambertMaterial({
          color: 0xff0000,
        })),
    };

    gui.add(materialOptions, "Standard").name("Use Standard");
    gui.add(materialOptions, "Phong").name("Use Phong");
    gui.add(materialOptions, "Lambert").name("Use Lambert");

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

export default Practica5;
