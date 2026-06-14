import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Text3D, Center, MeshDistortMaterial, Sparkles, Float } from '@react-three/drei';
import * as THREE from 'three';

const LERP_SPEED = 0.1;

function LiquidText() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<any>(null);
  const { mouse, viewport } = useThree();

  // Font URL: standard three.js helvetiker bold
  const fontUrl = "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/fonts/helvetiker_bold.typeface.json";

  useFrame((state) => {
    if (meshRef.current) {
      // Subtle rotation and mouse interaction
      const targetX = (mouse.x * viewport.width) / 10;
      const targetY = (mouse.y * viewport.height) / 10;
      
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetX * 0.2, LERP_SPEED);
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, -targetY * 0.2, LERP_SPEED);
    }
    
    if (materialRef.current) {
      // Dynamic distortion based on time
      materialRef.current.distort = 0.3 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
      materialRef.current.radius = 1 + Math.sin(state.clock.elapsedTime) * 0.05;
    }
  });

  // Calculate safe dynamic text size & vertical offset to prevent overlapping Hero text
  const textSize = Math.min(viewport.width * 0.085, 1.2);
  const yOffset = viewport.width < 5 ? 2.2 : 1.7;

  return (
    <Center position={[0, yOffset, 0]}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <Text3D
          ref={meshRef}
          font={fontUrl}
          size={textSize}
          height={0.4}
          curveSegments={32}
          bevelEnabled
          bevelThickness={0.1}
          bevelSize={0.05}
          bevelOffset={0}
          bevelSegments={8}
        >
          WEBBYSITES
          <MeshDistortMaterial
            ref={materialRef}
            color="#D6B77A"
            envMapIntensity={2}
            clearcoat={1}
            clearcoatRoughness={0.1}
            metalness={0.9}
            roughness={0.1}
            distort={0.4}
            speed={3}
          />
        </Text3D>
      </Float>
    </Center>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} color="#F7F5F2" />
      <spotLight position={[-10, 5, 10]} intensity={2} color="#D6B77A" />
      
      <LiquidText />
      
      {/* Floating Particles/Dust */}
      <Sparkles count={150} scale={15} size={2} speed={0.4} opacity={0.3} color="#D6B77A" />
      
      <Environment preset="city" />
    </>
  );
}

export function FloatingGoldText() {
  return (
    <div className="absolute inset-0 w-full h-[60vh] md:h-full z-0 pointer-events-none overflow-hidden touch-none" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
