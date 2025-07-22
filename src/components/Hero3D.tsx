import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useRef } from 'react';
import { Button } from './ui/button';
import * as THREE from 'three';

function BrainMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <mesh ref={meshRef} scale={1.7}>
      <sphereGeometry args={[1, 64, 64]} />
      <meshPhongMaterial 
        color="#FFD400"
        shininess={100}
        specular="#FFFFFF"
      />
    </mesh>
  );
}

export function Hero3D() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-background">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0">
        <Canvas
          camera={{ position: [0, 0, 6], fov: 45 }}
          className="w-full h-full"
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <pointLight position={[-10, -10, -5]} intensity={0.5} color="#FF9200" />
          <pointLight position={[10, -10, -5]} intensity={0.5} color="#6234FF" />
          
          <BrainMesh />
          
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
          />
        </Canvas>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-background/20 to-background/60" />

      {/* Hero Content */}
      <div className="relative z-10 flex items-center justify-center h-full px-6">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="font-title text-6xl md:text-8xl font-medium mb-8 leading-tight bg-gradient-to-b from-foreground to-foreground/30 bg-clip-text text-transparent">
            We Are Yellow Tech
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Guidiamo l'Italia nel futuro attraverso la trasformazione AI.
          </p>
          
          {/* CTA button moved to Index component */}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-muted-foreground animate-bounce">
        <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center">
          <div className="w-1 h-3 bg-current rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}