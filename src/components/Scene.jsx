import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';

function DNAHelix(props) {
  const ref = useRef();
  
  // Create a 3D DNA Double Helix shape purely out of points
  const count = 2000;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // 10 full turns for the helix
      const t = (i / count) * Math.PI * 20; 
      const r = 0.8; // radius
      
      // Two strands offset by PI
      const offset = i % 2 === 0 ? 0 : Math.PI;
      
      pos[i * 3] = r * Math.cos(t + offset);     // x
      pos[i * 3 + 1] = (i / count) * 8 - 4;      // y (height spanning -4 to 4)
      pos[i * 3 + 2] = r * Math.sin(t + offset); // z
      
      // Add microscopic jitter/noise to the points
      pos[i * 3] += (Math.random() - 0.5) * 0.1;
      pos[i * 3 + 1] += (Math.random() - 0.5) * 0.1;
      pos[i * 3 + 2] += (Math.random() - 0.5) * 0.1;
    }
    return pos;
  }, [count]);

  useFrame((state, delta) => {
    // Elegant slow rotation on Y-axis and slight bobbing
    if (ref.current) {
      ref.current.rotation.y += delta * 0.2;
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <group rotation={[0.4, 0, -0.2]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#00f0ff"
          size={0.015}
          sizeAttenuation={true}
          depthWrite={false}
          blending={2} // Additive blending for that glowing bioluminescent look
        />
      </Points>
    </group>
  );
}

// Background floating dust/cells
function FloatingDust() {
  const ref = useRef();
  const count = 1000;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, [count]);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta * 0.05;
      ref.current.rotation.y -= delta * 0.05;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#39ff14"
        size={0.01}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.4}
      />
    </Points>
  );
}

export default function Scene() {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1 }}>
      {/* 
        Linear rendering for better colors, fov adjusted for perspective.
        This provides the award-winning futuristic background without blocking UI 
      */}
      <Canvas camera={{ position: [0, 0, 4], fov: 60 }}>
        <fog attach="fog" args={['#050508', 3, 8]} />
        <DNAHelix />
        <FloatingDust />
      </Canvas>
      {/* Subtle radial gradient overlay to darken the edges and emphasize the center 3D element */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at center, transparent 0%, #050508 100%)',
        pointerEvents: 'none',
      }} />
    </div>
  );
}
