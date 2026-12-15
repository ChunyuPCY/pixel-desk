'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, type ThreeEvent } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import type { HardwareDevice, HardwarePart } from '@/data/hardware/adept';
import { withBase } from '@/lib/paths';

export interface HardwareSceneProps {
  device: HardwareDevice;
  explode: number;
  selectedPart: string | null;
  activeGroup: string;
  autoRotate: boolean;
  onSelect: (id: string | null) => void;
}

function usePartMaterials(object: THREE.Object3D) {
  const materials = useMemo(() => {
    const collected = new Map<THREE.Mesh, THREE.MeshStandardMaterial[]>();
    object.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh) return;
      const source = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      const clones = source.map((material) => {
        const clone = material.clone() as THREE.MeshStandardMaterial;
        if ('flatShading' in clone) {
          clone.flatShading = true;
        }
        if ('roughness' in clone) {
          clone.roughness = Math.min(1, Math.max(0.35, clone.roughness));
        }
        clone.needsUpdate = true;
        return clone;
      });
      mesh.material = Array.isArray(mesh.material) ? clones : clones[0]!;
      collected.set(mesh, clones);
    });
    return collected;
  }, [object]);

  return materials;
}

function PartNode({
  object,
  part,
  targetExplode,
  visible,
  selected,
  onSelect,
}: {
  object: THREE.Object3D;
  part: HardwarePart;
  targetExplode: number;
  visible: boolean;
  selected: boolean;
  onSelect: (id: string | null) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const base = useMemo(() => object.position.clone(), [object]);
  const materials = usePartMaterials(object);
  const smoothExplode = useRef(0);

  useEffect(() => {
    materials.forEach((list) => {
      list.forEach((material) => {
        if (material.emissive) {
          material.emissive.set(selected ? '#e4554d' : hovered ? '#f2b5c0' : '#000000');
          material.emissiveIntensity = selected ? 0.28 : hovered ? 0.14 : 0;
        }
      });
    });
    return () => {
      materials.forEach((list) => {
        list.forEach((material) => {
          if (material.emissive) {
            material.emissive.set('#000000');
            material.emissiveIntensity = 0;
          }
        });
      });
    };
  }, [materials, selected, hovered]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    smoothExplode.current = THREE.MathUtils.damp(smoothExplode.current, targetExplode, 5, dt);
    const t = smoothExplode.current;
    const [ex, ey, ez] = part.explode;
    const bob = selected ? 0.16 * (1 + Math.sin(state.clock.elapsedTime * 4.5) * 0.25) : 0;
    object.position.set(base.x + ex * t, base.y + ey * t + bob, base.z + ez * t);
    object.visible = visible;
  });

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (visible) onSelect(selected ? null : part.id);
  };

  return (
    <primitive
      object={object}
      onClick={handleClick}
      onPointerOver={(event: ThreeEvent<PointerEvent>) => {
        event.stopPropagation();
        if (visible) setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    />
  );
}

function Model({
  device,
  explode,
  selectedPart,
  activeGroup,
  onSelect,
}: Omit<HardwareSceneProps, 'autoRotate'>) {
  const gltf = useGLTF(withBase(device.model.file));
  const partsById = useMemo(
    () => new Map(device.parts.map((part) => [part.id, part])),
    [device.parts],
  );

  const children = useMemo(
    () => gltf.scene.children.filter((child) => child.name && !child.name.startsWith('_')),
    [gltf.scene],
  );

  return (
    <group rotation={device.model.rotation ?? [0, 0, 0]} scale={device.model.scale ?? 1}>
      {children.map((child) => {
        const id = child.name.replace(/\.\d+$/, '');
        const part = partsById.get(id);
        if (!part) {
          return <primitive key={id} object={child} />;
        }
        const visible = activeGroup === 'all' || part.group === activeGroup;
        return (
          <PartNode
            key={id}
            object={child}
            part={part}
            targetExplode={explode}
            visible={visible}
            selected={selectedPart === id}
            onSelect={onSelect}
          />
        );
      })}
    </group>
  );
}

export default function HardwareScene({
  device,
  explode,
  selectedPart,
  activeGroup,
  autoRotate,
  onSelect,
}: HardwareSceneProps) {
  return (
    <div className="absolute inset-0">
      <Canvas
        className="pixel-canvas"
        style={{ position: 'absolute', inset: 0 }}
        dpr={0.55}
        flat
        gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
        camera={{
          position: device.model.camera,
          fov: 32,
          near: 0.1,
          far: 200,
        }}
        onPointerMissed={() => onSelect(null)}
      >
        <color attach="background" args={['#e9e1cf']} />
        <hemisphereLight args={['#fff8ea', '#b7a98f', 1.0]} />
        <ambientLight intensity={0.35} />
        <directionalLight position={[9, 14, 8]} intensity={1.7} color="#fff4df" />
        <directionalLight position={[-8, 6, -9]} intensity={0.7} color="#cfe8f5" />
        <Suspense fallback={null}>
          <Model
            device={device}
            explode={explode}
            selectedPart={selectedPart}
            activeGroup={activeGroup}
            onSelect={onSelect}
          />
        </Suspense>
        <gridHelper
          args={[30, 30, '#c9bca3', '#d8ccb6']}
          position={[device.model.target[0], -3.4, device.model.target[2]]}
        />
        <OrbitControls
          target={device.model.target}
          enablePan={false}
          enableDamping
          dampingFactor={0.08}
          minDistance={7}
          maxDistance={36}
          autoRotate={autoRotate}
          autoRotateSpeed={1.3}
        />
      </Canvas>
    </div>
  );
}
