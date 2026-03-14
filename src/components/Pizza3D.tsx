'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PizzaInfo } from './PizzaData';

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function ToppingItems({ pizza, radius }: { pizza: PizzaInfo; radius: number }) {
  const toppingPositions = useMemo(() => {
    const items: { pos: [number, number, number]; type: string; scale: number; color: string }[] = [];
    let seed = pizza.name.length * 7;

    for (const topping of pizza.toppings) {
      if (topping === 'fold') continue;
      const count = topping === 'mozzarella' ? 8 : 6;

      for (let i = 0; i < count; i++) {
        seed++;
        const angle = seededRandom(seed) * Math.PI * 2;
        seed++;
        const dist = seededRandom(seed) * (radius - 0.15) * 0.85;
        const x = Math.cos(angle) * dist;
        const z = Math.sin(angle) * dist;

        let color = '#f5f5dc';
        let scale = 0.08;

        switch (topping) {
          case 'mozzarella':
            color = '#fff8e7';
            scale = 0.06 + seededRandom(seed + 50) * 0.06;
            break;
          case 'tomato':
            color = '#cc2222';
            scale = 0.06;
            break;
          case 'pepperoni':
            color = '#8b1a1a';
            scale = 0.09;
            break;
          case 'olive':
            color = '#2d2d2d';
            scale = 0.05;
            break;
          case 'mushroom':
            color = '#c4a882';
            scale = 0.07;
            break;
          case 'ham':
            color = '#e8a0a0';
            scale = 0.12;
            break;
          case 'arugula':
            color = '#3a7d3a';
            scale = 0.08;
            break;
          case 'tuna':
            color = '#8faab8';
            scale = 0.07;
            break;
          case 'gorgonzola':
            color = '#d4d4aa';
            scale = 0.07;
            break;
          case 'parmesan':
            color = '#f0e68c';
            scale = 0.04;
            break;
        }

        items.push({ pos: [x, 0.08, z], type: topping, scale, color });
      }
    }
    return items;
  }, [pizza, radius]);

  return (
    <>
      {toppingPositions.map((t, i) => (
        <mesh key={i} position={t.pos}>
          {t.type === 'pepperoni' || t.type === 'olive' ? (
            <torusGeometry args={[t.scale, t.scale * 0.4, 8, 16]} />
          ) : t.type === 'arugula' ? (
            <planeGeometry args={[t.scale * 2, t.scale * 1.5]} />
          ) : (
            <sphereGeometry args={[t.scale, 8, 6]} />
          )}
          <meshStandardMaterial
            color={t.color}
            roughness={0.7}
            flatShading={t.type === 'arugula'}
            side={t.type === 'arugula' ? THREE.DoubleSide : THREE.FrontSide}
          />
        </mesh>
      ))}
    </>
  );
}

function CalzoneModel() {
  return (
    <group>
      {/* Bottom half - full circle */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.85, 0.9, 0.08, 32]} />
        <meshStandardMaterial color="#e8c87a" roughness={0.8} />
      </mesh>
      {/* Top fold - half sphere */}
      <mesh position={[0, 0.1, 0]} rotation={[0, 0, 0]}>
        <sphereGeometry args={[0.82, 32, 16, 0, Math.PI]} />
        <meshStandardMaterial color="#d4a54a" roughness={0.7} />
      </mesh>
      {/* Crimp edge */}
      <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.82, 0.04, 8, 32, Math.PI]} />
        <meshStandardMaterial color="#c49a3a" roughness={0.6} />
      </mesh>
    </group>
  );
}

export default function Pizza3D({
  pizza,
  isActive,
  onClick,
}: {
  pizza: PizzaInfo;
  isActive: boolean;
  onClick?: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const isCalzone = pizza.toppings.includes('fold');
  const radius = 0.85;

  useFrame((_, delta) => {
    if (groupRef.current && isActive) {
      groupRef.current.rotation.y += delta * 0.3;
    }
  });

  if (isCalzone) {
    return (
      <group ref={groupRef} onClick={onClick}>
        <CalzoneModel />
      </group>
    );
  }

  return (
    <group ref={groupRef} onClick={onClick}>
      {/* Dough base */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[radius, radius + 0.05, 0.1, 32]} />
        <meshStandardMaterial color="#e8c87a" roughness={0.8} />
      </mesh>
      {/* Crust rim */}
      <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius - 0.02, 0.06, 8, 32]} />
        <meshStandardMaterial color="#d4a54a" roughness={0.6} />
      </mesh>
      {/* Sauce layer */}
      <mesh position={[0, 0.055, 0]}>
        <cylinderGeometry args={[radius - 0.1, radius - 0.1, 0.015, 32]} />
        <meshStandardMaterial color="#b83220" roughness={0.9} />
      </mesh>
      {/* Cheese base */}
      <mesh position={[0, 0.065, 0]}>
        <cylinderGeometry args={[radius - 0.12, radius - 0.12, 0.015, 32]} />
        <meshStandardMaterial color={pizza.toppingColor} roughness={0.85} />
      </mesh>
      {/* Toppings */}
      <ToppingItems pizza={pizza} radius={radius} />
    </group>
  );
}
