import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Float,
  Environment,
  ContactShadows,
  OrbitControls,
  Sparkles,
} from '@react-three/drei';

function Burger(props) {
  const group = useRef();
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.getElapsedTime() * 0.4;
    }
  });
  return (
    <group ref={group} {...props}>
      {/* bottom bun */}
      <mesh position={[0, -0.55, 0]} castShadow>
        <cylinderGeometry args={[1, 1, 0.35, 48]} />
        <meshStandardMaterial color="#d98a3d" roughness={0.6} />
      </mesh>
      {/* patty */}
      <mesh position={[0, -0.25, 0]} castShadow>
        <cylinderGeometry args={[1.02, 1.02, 0.28, 48]} />
        <meshStandardMaterial color="#5b3220" roughness={0.8} />
      </mesh>
      {/* cheese */}
      <mesh position={[0, -0.05, 0]} rotation={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[1.9, 0.08, 1.9]} />
        <meshStandardMaterial color="#f6b41a" roughness={0.4} />
      </mesh>
      {/* lettuce */}
      <mesh position={[0, 0.05, 0]} castShadow>
        <cylinderGeometry args={[1.12, 1.05, 0.14, 48]} />
        <meshStandardMaterial color="#5aa02c" roughness={0.7} />
      </mesh>
      {/* top bun */}
      <mesh position={[0, 0.42, 0]} castShadow>
        <sphereGeometry args={[1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#e0973f" roughness={0.55} />
      </mesh>
      {/* sesame seeds */}
      {Array.from({ length: 10 }).map((_, i) => {
        const a = (i / 10) * Math.PI * 2;
        const r = 0.55;
        return (
          <mesh key={i} position={[Math.cos(a) * r, 0.72, Math.sin(a) * r]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial color="#fff2cc" />
          </mesh>
        );
      })}
    </group>
  );
}

function Donut({ color = '#ff5fa2', ...props }) {
  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <mesh {...props} castShadow>
        <torusGeometry args={[0.45, 0.2, 24, 48]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
    </Float>
  );
}

function Drink(props) {
  return (
    <Float speed={1.6} rotationIntensity={0.6} floatIntensity={1.6}>
      <group {...props}>
        <mesh castShadow>
          <cylinderGeometry args={[0.35, 0.28, 1, 32]} />
          <meshStandardMaterial color="#ff3b3b" roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.7, 0]} rotation={[0, 0, 0.3]}>
          <cylinderGeometry args={[0.03, 0.03, 0.8, 12]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      </group>
    </Float>
  );
}

export default function FoodScene() {
  return (
    <Canvas shadows camera={{ position: [0, 1.5, 6], fov: 45 }} dpr={[1, 2]}>
      <color attach="background" args={['#fff1e0']} />
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.4}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <Suspense fallback={null}>
        <Float speed={1.2} rotationIntensity={0.4} floatIntensity={1.2}>
          <Burger position={[0, 0.2, 0]} scale={1.1} />
        </Float>
        <Donut color="#ff5fa2" position={[-2.6, 0.8, -0.5]} />
        <Donut color="#a06bff" position={[2.6, 1.1, -0.8]} scale={0.85} />
        <Donut color="#ffb703" position={[2.2, -1.1, 0.5]} scale={0.7} />
        <Drink position={[-2.4, -1, 0.6]} />
        <Sparkles count={40} scale={8} size={4} speed={0.4} color="#ff9a3d" />
        <ContactShadows
          position={[0, -1.4, 0]}
          opacity={0.35}
          scale={12}
          blur={2.6}
          far={4}
        />
        <Environment preset="sunset" />
      </Suspense>
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.8}
        autoRotate
        autoRotateSpeed={0.6}
      />
    </Canvas>
  );
}
