'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { useRef, useState, useCallback } from 'react';
import Pizza3D from './Pizza3D';
import { PIZZAS } from './PizzaData';

function Scene({ activeIndex }: { activeIndex: number }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow />
      <pointLight position={[-3, 4, -3]} intensity={0.5} color="#d4a574" />

      {PIZZAS.map((pizza, i) => {
        const offset = i - activeIndex;
        const isActive = i === activeIndex;
        const x = offset * 3;
        const scale = isActive ? 1.2 : 0.6;
        const y = isActive ? 0.3 : -0.1;
        const opacity = Math.abs(offset) > 2 ? 0 : 1;

        return (
          <group
            key={pizza.name}
            position={[x, y, 0]}
            scale={[scale, scale, scale]}
            visible={opacity > 0}
          >
            <Pizza3D pizza={pizza} isActive={isActive} />
          </group>
        );
      })}

      <ContactShadows
        position={[0, -0.5, 0]}
        opacity={0.6}
        scale={10}
        blur={2}
        far={4}
      />
      <Environment preset="city" />
    </>
  );
}

export default function PizzaCarousel({
  activeIndex,
  setActiveIndex,
}: {
  activeIndex: number;
  setActiveIndex: (i: number) => void;
}) {
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  const handleStart = useCallback((clientX: number, clientY: number) => {
    touchStartX.current = clientX;
    touchStartY.current = clientY;
    setIsDragging(true);
  }, []);

  const handleEnd = useCallback(
    (clientX: number) => {
      if (!isDragging) return;
      setIsDragging(false);
      const diff = touchStartX.current - clientX;
      if (Math.abs(diff) > 40) {
        if (diff > 0 && activeIndex < PIZZAS.length - 1) {
          setActiveIndex(activeIndex + 1);
        } else if (diff < 0 && activeIndex > 0) {
          setActiveIndex(activeIndex - 1);
        }
      }
    },
    [isDragging, activeIndex, setActiveIndex]
  );

  return (
    <div
      className="w-full h-[45vh] min-h-[300px] touch-pan-y"
      onTouchStart={(e) => handleStart(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchEnd={(e) => handleEnd(e.changedTouches[0].clientX)}
      onMouseDown={(e) => handleStart(e.clientX, e.clientY)}
      onMouseUp={(e) => handleEnd(e.clientX)}
    >
      <Canvas
        camera={{ position: [0, 3, 5], fov: 40 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene activeIndex={activeIndex} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={false}
        />
      </Canvas>
    </div>
  );
}
