import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Stars, Float, Sparkles, TorusKnot, MeshDistortMaterial, Trail } from '@react-three/drei';
import * as THREE from 'three';

// Confetti particle system for the last page
function Confetti({ active }) {
  const count = 200;
  const mesh = useRef();
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 20;
      const y = (Math.random() - 0.5) * 20 + 10;
      const z = (Math.random() - 0.5) * 20;
      const color = new THREE.Color().setHSL(Math.random(), 0.8, 0.6);
      
      temp.push({
        position: new THREE.Vector3(x, y, z),
        rotation: new THREE.Euler(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI),
        speed: Math.random() * 0.05 + 0.02,
        spin: Math.random() * 0.1 - 0.05,
        color
      });
    }
    return temp;
  }, [count]);

  useEffect(() => {
    if (!mesh.current) return;
    const dummy = new THREE.Object3D();
    particles.forEach((p, i) => {
      dummy.position.copy(p.position);
      dummy.rotation.copy(p.rotation);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
      mesh.current.setColorAt(i, p.color);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
    if (mesh.current.instanceColor) {
      mesh.current.instanceColor.needsUpdate = true;
    }
  }, [particles]);

  useFrame(() => {
    if (!active || !mesh.current) return;
    const dummy = new THREE.Object3D();

    if (!active || !mesh.current) return;
    
    particles.forEach((particle, i) => {
      particle.position.y -= particle.speed;
      particle.rotation.x += particle.spin;
      particle.rotation.y += particle.spin;
      
      // Reset if too low
      if (particle.position.y < -10) {
        particle.position.y = 15;
      }

      dummy.position.copy(particle.position);
      dummy.rotation.copy(particle.rotation);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  if (!active) return null;

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <planeGeometry args={[0.2, 0.4]} />
      <meshBasicMaterial side={THREE.DoubleSide} vertexColors={false} />
    </instancedMesh>
  );
}

// Blobs and shapes that float and react to page changes
function AbstractShape({ currentPage }) {
  const meshRef = useRef();
  
  // Target values based on page
  const pageColors = ["#ff1493", "#9370db", "#00ced1", "#ffb6c1"];
  const targetColor = new THREE.Color(pageColors[currentPage] || pageColors[0]);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
      
      // Smooth color transition
      meshRef.current.material.color.lerp(targetColor, 0.05);
      
      // Scale and position transitions
      const targetScale = currentPage === 1 ? 0.5 : currentPage === 3 ? 1.5 : 1;
      const currentScale = meshRef.current.scale.x;
      meshRef.current.scale.setScalar(THREE.MathUtils.lerp(currentScale, targetScale, 0.05));
      
      // Move abstract shape out of the way for video
      const targetX = currentPage === 2 ? -8 : 0;
      meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, targetX, 0.05);
    }
    
    // Camera movement based on page
    const targetCamZ = currentPage === 0 ? 5 : currentPage === 1 ? 8 : currentPage === 2 ? 10 : 6;
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, 0.05);
    // Slight sway
    state.camera.position.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.5;
    state.camera.position.y = Math.cos(state.clock.elapsedTime * 0.2) * 0.5;
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <Float floatIntensity={2} speed={1.5} rotationIntensity={0.5}>
      <mesh ref={meshRef} position={[0, 0, -2]}>
        <sphereGeometry args={[2, 64, 64]} />
        <MeshDistortMaterial
          color="#ff1493"
          envMapIntensity={0.5}
          clearcoat={1}
          clearcoatRoughness={0.1}
          metalness={0.5}
          roughness={0.2}
          distort={0.4}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

export default function Scene({ currentPage, started }) {
  if (!started) return null;

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} />
      <pointLight position={[-10, -10, -5]} intensity={1} color="#ffb6c1" />
      
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      {/* Background magical sparkles */}
      <Sparkles 
        count={200} 
        scale={12} 
        size={2} 
        speed={0.4} 
        opacity={currentPage === 3 ? 0.8 : 0.3} 
        color={currentPage === 3 ? "yellow" : "pink"} 
      />

      <AbstractShape currentPage={currentPage} />
      
      {/* Show Confetti only on Outro page */}
      <Confetti active={currentPage === 3} />
    </>
  );
}
