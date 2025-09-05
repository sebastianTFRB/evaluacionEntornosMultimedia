import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { DirectionalLightHelper } from "three";
import { PointLightHelper } from "three";

const Practica3 = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mountRef.current.appendChild(renderer.domElement);

    // Scene & Camera
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x111111);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(5, 5, 10);
    scene.add(camera);

    // Orbit
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    // Suelo
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(20, 20),
      new THREE.MeshStandardMaterial({ color: 0x333333 })
    );
    plane.rotation.x = -Math.PI / 2;
    plane.receiveShadow = true;
    scene.add(plane);

    // Esfera para ver sombras
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(1, 32, 32),
      new THREE.MeshStandardMaterial({ color: 0xff8844, metalness: 0.2, roughness: 0.5 })
    );
    sphere.position.set(0, 1, 0);
    sphere.castShadow = true;
    scene.add(sphere);

    // 🔆 AmbientLight (BASE)
    const ambient = new THREE.AmbientLight(0xF54927, 0.2); // corregido (hex)
    scene.add(ambient);

    // ☀ DirectionalLight con sombra (BASE)
    const dirLight = new THREE.DirectionalLight(0xffffff, 1);
    dirLight.position.set(5, 10, 5);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(1024, 1024);
    scene.add(dirLight);

    // 💡 PointLight (BASE)
    const pointLight = new THREE.PointLight(0x00ffff, 1, 15, 2);
    pointLight.position.set(-3, 4, 0);
    pointLight.castShadow = true;
    scene.add(pointLight);

    // Helpers (opcional para ubicar luces)
    const dirHelper = new DirectionalLightHelper(dirLight, 1, 0xffffff);
    const pointHelper = new PointLightHelper(pointLight, 0.3, 0x00ffff);
    scene.add(dirHelper, pointHelper);

    // Estados "base" y "alt" para experimentar (antes/después)
    const BASE = {
      ambient: { intensity: 0.2, color: 0xF54927 },
      dir:     { intensity: 1.0, pos: new THREE.Vector3(5, 10, 5) },
      point:   { color: 0x00ffff, intensity: 1.0, distance: 15, pos: new THREE.Vector3(-3, 4, 0) }
    };

    const ALT = {
      dir:   { intensity: 2.0, pos: new THREE.Vector3(-6, 12, -4) },
      point: { color: 0xff8844, intensity: 3.0, distance: 10 },
      ambientIntensities: [0.1, 1.0, 2.5],
      ambientColors: [0xff0000, 0x00ff00, 0x0000ff, 0xffffff] // rojo, verde, azul, blanco
    };

    let dirAlt = false;
    let pointAlt = false;
    let ambientIntensityIndex = 0;
    let ambientColorIndex = 0;

    const applyBase = () => {
      // Ambient
      ambient.intensity = BASE.ambient.intensity;
      ambient.color.setHex(BASE.ambient.color);
      ambientIntensityIndex = 0;
      ambientColorIndex = 0;

      // Directional
      dirLight.intensity = BASE.dir.intensity;
      dirLight.position.copy(BASE.dir.pos);
      dirHelper.update();

      // Point
      pointLight.color.setHex(BASE.point.color);
      pointLight.intensity = BASE.point.intensity;
      pointLight.distance = BASE.point.distance;
      pointLight.position.copy(BASE.point.pos);
      pointHelper.update();
    };

    const toggleDirectional = () => {
      dirAlt = !dirAlt;
      if (dirAlt) {
        dirLight.intensity = ALT.dir.intensity;
        dirLight.position.copy(ALT.dir.pos);
      } else {
        dirLight.intensity = BASE.dir.intensity;
        dirLight.position.copy(BASE.dir.pos);
      }
      dirHelper.update();
    };

    const togglePoint = () => {
      pointAlt = !pointAlt;
      if (pointAlt) {
        pointLight.color.setHex(ALT.point.color);
        pointLight.intensity = ALT.point.intensity;
        pointLight.distance = ALT.point.distance;
      } else {
        pointLight.color.setHex(BASE.point.color);
        pointLight.intensity = BASE.point.intensity;
        pointLight.distance = BASE.point.distance;
      }
      pointHelper.update();
    };

    const cycleAmbientIntensity = () => {
      ambientIntensityIndex = (ambientIntensityIndex + 1) % ALT.ambientIntensities.length;
      ambient.intensity = ALT.ambientIntensities[ambientIntensityIndex];
    };

    const cycleAmbientColor = () => {
      ambientColorIndex = (ambientColorIndex + 1) % ALT.ambientColors.length;
      ambient.color.setHex(ALT.ambientColors[ambientColorIndex]);
    };

    // Inicial
    applyBase();

    // HUD simple con atajos
    const hud = document.createElement("div");
    hud.style.position = "absolute";
    hud.style.top = "12px";
    hud.style.left = "12px";
    hud.style.padding = "8px 10px";
    hud.style.background = "rgba(0,0,0,0.45)";
    hud.style.color = "#fff";
    hud.style.fontFamily = "monospace";
    hud.style.fontSize = "12px";
    hud.style.borderRadius = "8px";
    hud.style.pointerEvents = "none";
    hud.innerHTML =
      "Practica-3 (Experimentos luces)<br/>" +
      "[1] Toggle Directional (intensity/position)<br/>" +
      "[2] Toggle Point (color/intensity/distance)<br/>" +
      "[3] Cycle Ambient Intensity<br/>" +
      "[4] Cycle Ambient Color<br/>" +
      "[R] Reset";
    // Colocar HUD como hermano del canvas
    mountRef.current.style.position = "relative";
    mountRef.current.appendChild(hud);

    // Keyboard
    const onKey = (e) => {
      switch (e.key.toLowerCase()) {
        case "1": toggleDirectional(); break;
        case "2": togglePoint(); break;
        case "3": cycleAmbientIntensity(); break;
        case "4": cycleAmbientColor(); break;
        case "r": applyBase(); break;
        default: break;
      }
    };
    window.addEventListener("keydown", onKey);

    // Resize
    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    // Loop
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Cleanup
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
      if (mountRef.current) {
        // remover HUD y canvas
        try { mountRef.current.removeChild(hud); } catch {}
        try { mountRef.current.removeChild(renderer.domElement); } catch {}
      }
      dirHelper.dispose?.();
      pointHelper.dispose?.();
      renderer.dispose();
      // scene/camera objetos se liberan por GC si no hay refs
    };
  }, []);

  return <div ref={mountRef} />;
};

export default Practica3;