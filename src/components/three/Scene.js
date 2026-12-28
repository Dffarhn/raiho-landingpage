"use client";

import { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { SETUP, POSES } from "./poses";

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Model({ name, state, size, turn, tilt, drag, wall }) {
  const gltf = useLoader(GLTFLoader, `/models/${name}.glb`);
  const root = useRef(null);
  const invalidate = useThree((three) => three.invalidate);

  const { scene, nodes } = useMemo(() => {
    const scene = gltf.scene.clone(true);
    const nodes = {};
    scene.traverse((node) => {
      if (node.isMesh) {
        node.castShadow = true;
        node.receiveShadow = true;
      }
      if (node.name) nodes[node.name] = node;
    });
    SETUP[name]?.(nodes, scene);
    for (const node of Object.values(nodes)) {
      node.userData.rest = { position: node.position.clone(), rotation: node.rotation.clone(), scale: node.scale.clone() };
    }
    return { scene, nodes };
  }, [gltf, name]);

  const floor = useMemo(() => new THREE.Box3().setFromObject(scene).min.y, [scene]);

  useEffect(() => invalidate(), [state, turn, tilt, invalidate]);

  useFrame((_, delta) => {
    const dt = still() ? 10 : Math.min(delta, 0.05);
    let moving = false;
    // Menuju nilai target dengan halus; `true` selama belum sampai.
    const go = (holder, key, target, speed = 7) => {
      const next = THREE.MathUtils.damp(holder[key], target, speed, dt);
      const done = Math.abs(next - target) < 0.0008;
      holder[key] = done ? target : next;
      if (!done) moving = true;
    };
    go(root.current.rotation, "y", turn + drag.current.x);
    go(root.current.rotation, "x", tilt + drag.current.y);
    POSES[name]?.(nodes, state, go);
    if (moving) invalidate();
  });

  return (
    <>
      <group ref={root} rotation={[tilt, turn, 0]} scale={size}>
        <primitive object={scene} />
      </group>
      <mesh
        receiveShadow
        position={wall ? [0, 0, -0.6] : [0, floor * size - 0.01, 0]}
        rotation={wall ? [0, 0, 0] : [-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[14, 14]} />
        <shadowMaterial color="#0a1540" opacity={0.28} />
      </mesh>
    </>
  );
}

function Drag({ drag }) {
  const { gl, invalidate } = useThree();
  useLayoutEffect(() => {
    const el = gl.domElement;
    let from = null;
    const down = (e) => {
      from = { x: e.clientX, y: e.clientY };
      el.setPointerCapture(e.pointerId);
    };
    const move = (e) => {
      if (!from) return;
      drag.current = {
        x: THREE.MathUtils.clamp((e.clientX - from.x) / 160, -1.1, 1.1),
        y: THREE.MathUtils.clamp((e.clientY - from.y) / 300, -0.35, 0.35),
      };
      invalidate();
    };
    const up = () => {
      from = null;
      drag.current = { x: 0, y: 0 };
      invalidate();
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, [gl, invalidate, drag]);
  return null;
}

/** Jarak kamera mengikuti bentuk wadah supaya model tidak terpotong. */
function Fit({ distance }) {
  const { camera, size, invalidate } = useThree();
  useLayoutEffect(() => {
    camera.position.z = distance * Math.max(1, 1.05 / (size.width / size.height));
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, size, distance, invalidate]);
  return null;
}

export default function Scene({ visible, model, state, size = 1, turn = -0.35, tilt = 0.12, height = 0.6, distance = 5, wall = false }) {
  const drag = useRef({ x: 0, y: 0 });
  return (
    <Canvas
      flat
      shadows="percentage"
      dpr={[1, 2]}
      frameloop={visible ? "demand" : "never"}
      camera={{ fov: 30, position: [0, height, distance] }}
      gl={{ alpha: true, antialias: true }}
      className="cursor-grab active:cursor-grabbing"
      style={{ position: "absolute", inset: 0, touchAction: "pan-y" }}
      aria-hidden
    >
      <Fit distance={distance} />
      <Drag drag={drag} />
      <hemisphereLight args={["#ffffff", "#9db4ee", 1.9]} />
      <directionalLight
        castShadow
        position={[-2.5, 4, 4.5]}
        intensity={2.1}
        shadow-mapSize={[1024, 1024]}
        shadow-radius={8}
        shadow-bias={-0.0006}
        shadow-normalBias={0.02}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={3}
        shadow-camera-bottom={-3}
      />
      <Suspense fallback={null}>
        <Model key={model} name={model} state={state} size={size} turn={turn} tilt={tilt} drag={drag} wall={wall} />
      </Suspense>
    </Canvas>
  );
}
