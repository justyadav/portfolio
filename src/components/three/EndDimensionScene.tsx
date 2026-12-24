import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { MinecraftPlayer, type PlayerPose } from './MinecraftPlayer';

function createPixelBlockTexture(
  baseHex: string,
  accentHex: string,
  speckHex: string,
  seed: number,
): THREE.CanvasTexture {
  const size = 16;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const r = rand();
      if (r < 0.22) {
        ctx.fillStyle = accentHex;
        ctx.fillRect(x, y, 1, 1);
      } else if (r > 0.88) {
        ctx.fillStyle = speckHex;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }

  // Subtle top/edge pixel bevel
  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  ctx.fillRect(0, 0, size, 1);
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.fillRect(0, size - 1, size, 1);

  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface BlockCoord {
  x: number;
  y: number;
  z: number;
  kind: 'obsidian' | 'endstone' | 'purpur';
}

function generatePlatformBlocks(): BlockCoord[] {
  const blocks: BlockCoord[] = [];
  // Main 5x5 top platform + stepped obsidian base
  for (let x = -2; x <= 2; x++) {
    for (let z = -2; z <= 2; z++) {
      const dist = Math.abs(x) + Math.abs(z);
      if (dist <= 3) {
        const isCenterCross = x === 0 || z === 0;
        blocks.push({
          x,
          y: -0.5,
          z,
          kind: dist === 0 ? 'purpur' : isCenterCross ? 'obsidian' : 'endstone',
        });
      }
      if (dist <= 2) {
        blocks.push({
          x,
          y: -1.5,
          z,
          kind: 'obsidian',
        });
      }
    }
  }
  blocks.push({ x: 0, y: -2.5, z: 0, kind: 'obsidian' });
  // Corner obsidian beacon pillars
  blocks.push({ x: -2, y: 0.5, z: -2, kind: 'obsidian' });
  blocks.push({ x: 2, y: 0.5, z: -2, kind: 'obsidian' });
  return blocks;
}

function FloatingIsland({
  position,
  scale = 1,
  speed = 0.6,
  phase = 0,
  endstoneMat,
  obsidianMat,
}: {
  position: [number, number, number];
  scale?: number;
  speed?: number;
  phase?: number;
  endstoneMat: THREE.Material;
  obsidianMat: THREE.Material;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.position.y = position[1] + Math.sin(t * speed + phase) * 0.22;
  });

  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh position={[0, 0, 0]} material={endstoneMat} receiveShadow>
        <boxGeometry args={[2.2, 0.7, 2.2]} />
      </mesh>
      <mesh position={[0, -0.65, 0]} material={obsidianMat}>
        <boxGeometry args={[1.4, 0.7, 1.4]} />
      </mesh>
      <mesh position={[0, -1.2, 0]} material={obsidianMat}>
        <boxGeometry args={[0.7, 0.6, 0.7]} />
      </mesh>
      <mesh position={[0.45, 0.6, -0.35]} material={obsidianMat}>
        <boxGeometry args={[0.55, 0.65, 0.55]} />
      </mesh>
    </group>
  );
}

function DistantEndPillar({
  position,
  height,
  obsidianMat,
}: {
  position: [number, number, number];
  height: number;
  obsidianMat: THREE.Material;
}) {
  const crystalRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!crystalRef.current) return;
    const t = state.clock.getElapsedTime();
    crystalRef.current.rotation.y = t * 0.9;
    crystalRef.current.rotation.x = t * 0.45;
    crystalRef.current.position.y = height / 2 + 1.0 + Math.sin(t * 1.4 + position[0]) * 0.16;
  });

  return (
    <group position={position}>
      <mesh material={obsidianMat}>
        <boxGeometry args={[1.6, height, 1.6]} />
      </mesh>
      <mesh ref={crystalRef} position={[0, height / 2 + 1.0, 0]}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color="#c084fc"
          emissive="#9333ea"
          emissiveIntensity={2.2}
          roughness={0.2}
          metalness={0.3}
        />
      </mesh>
    </group>
  );
}

function EndParticles({ count, reducedMotion }: { count: number; reducedMotion: boolean }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (i % 7);
      const radius = 1.6 + ((i * 37) % 100) / 14;
      const y = -2 + ((i * 53) % 100) / 12;
      const speed = 0.25 + ((i * 17) % 100) / 160;
      const size = 0.035 + ((i * 13) % 10) * 0.004;
      arr.push({ angle, radius, y, speed, size, offset: i * 0.43 });
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = reducedMotion ? 0 : state.clock.getElapsedTime();
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const yPos = ((p.y + t * p.speed) % 8) - 2.2;
      const theta = p.angle + t * 0.12;
      dummy.position.set(
        Math.cos(theta) * p.radius,
        yPos,
        Math.sin(theta) * p.radius,
      );
      dummy.rotation.set(t * 0.6 + p.offset, t * 0.4, 0);
      dummy.scale.setScalar(p.size);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color="#c084fc" transparent opacity={0.72} />
    </instancedMesh>
  );
}

function WorldParallaxGroup({
  pointerRef,
  scrollProgressRef,
  reducedMotion,
  children,
}: {
  pointerRef: React.RefObject<{ x: number; y: number }>;
  scrollProgressRef: React.RefObject<number>;
  reducedMotion: boolean;
  children: React.ReactNode;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current || reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    const pointer = pointerRef.current ?? { x: 0, y: 0 };
    const scroll = scrollProgressRef.current ?? 0;

    const targetRotY = pointer.x * 0.08 - scroll * 0.45;
    const targetPosY = scroll * 0.45;
    const targetRotX = -pointer.y * 0.03 + scroll * 0.08;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, dt * 3);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, dt * 3);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetPosY, dt * 3);
  });

  return <group ref={groupRef}>{children}</group>;
}

export interface EndDimensionSceneProps {
  skinUrl: string;
  emissiveSkinUrl?: string | null;
  slimArms?: boolean;
  pose: PlayerPose;
  pointerRef: React.RefObject<{ x: number; y: number }>;
  scrollProgressRef: React.RefObject<number>;
  particleCount: number;
  reducedMotion: boolean;
  onPlayerInteract?: () => void;
}

export function EndDimensionScene({
  skinUrl,
  emissiveSkinUrl,
  slimArms,
  pose,
  pointerRef,
  scrollProgressRef,
  particleCount,
  reducedMotion,
  onPlayerInteract,
}: EndDimensionSceneProps) {
  const platformBlocks = useMemo(() => generatePlatformBlocks(), []);

  const { obsidianMat, endstoneMat, purpurMat } = useMemo(() => {
    const obsidianTex = createPixelBlockTexture('#110e1a', '#1b152b', '#2c1f47', 101);
    const endstoneTex = createPixelBlockTexture('#1e1b29', '#292538', '#15121d', 202);
    const purpurTex = createPixelBlockTexture('#271d3a', '#392857', '#6b21a8', 303);

    return {
      obsidianMat: new THREE.MeshStandardMaterial({
        map: obsidianTex,
        roughness: 0.85,
        metalness: 0.18,
      }),
      endstoneMat: new THREE.MeshStandardMaterial({
        map: endstoneTex,
        roughness: 0.92,
        metalness: 0.05,
      }),
      purpurMat: new THREE.MeshStandardMaterial({
        map: purpurTex,
        roughness: 0.72,
        metalness: 0.22,
        emissive: new THREE.Color('#3b0764'),
        emissiveIntensity: 0.45,
      }),
    };
  }, []);

  useEffect(() => {
    return () => {
      obsidianMat.map?.dispose();
      obsidianMat.dispose();
      endstoneMat.map?.dispose();
      endstoneMat.dispose();
      purpurMat.map?.dispose();
      purpurMat.dispose();
    };
  }, [obsidianMat, endstoneMat, purpurMat]);

  return (
    <>
      {/* Transparent canvas so the character floats in the golden-hour hero sky */}
      <hemisphereLight args={['#fff1e6', '#2a1f3d', 0.85]} />
      <ambientLight intensity={0.8} color="#fde7d5" />
      <directionalLight
        position={[4.5, 7.5, 5.0]}
        intensity={2.1}
        color="#fff6ec"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={22}
        shadow-camera-left={-4.5}
        shadow-camera-right={4.5}
        shadow-camera-top={4.5}
        shadow-camera-bottom={-4.5}
        shadow-bias={-0.0005}
      />
      {/* Enderman Violet Rim Light */}
      <pointLight position={[-3.2, 2.8, -2.5]} intensity={14} distance={14} color="#a855f7" />
      {/* Subtle Under-Platform Core Glow */}
      <pointLight position={[0, -0.6, 1.2]} intensity={4.5} distance={7} color="#7c3aed" />

      {/* World Group with Scroll & Pointer Parallax (never fights OrbitControls) */}
      <WorldParallaxGroup
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
        reducedMotion={reducedMotion}
      >
        {/* Main Custom 3D Minecraft Player Standing on Block Platform */}
        <MinecraftPlayer
          skinUrl={skinUrl}
          emissiveSkinUrl={emissiveSkinUrl}
          slimArms={slimArms}
          pose={pose}
          pointerRef={pointerRef}
          reducedMotion={reducedMotion}
          onInteract={onPlayerInteract}
          position={[0, 0, 0]}
          scale={1.06}
        />

        {/* Block Platform */}
        <group>
          {platformBlocks.map((b, i) => (
            <mesh
              key={`${b.x}_${b.y}_${b.z}_${i}`}
              position={[b.x, b.y, b.z]}
              material={
                b.kind === 'obsidian'
                  ? obsidianMat
                  : b.kind === 'purpur'
                    ? purpurMat
                    : endstoneMat
              }
              receiveShadow
              castShadow
            >
              <boxGeometry args={[1, 1, 1]} />
            </mesh>
          ))}

          {/* Small floating End crystal accent on back pillar */}
          <mesh position={[-2, 1.35, -2]}>
            <octahedronGeometry args={[0.16, 0]} />
            <meshStandardMaterial color="#e9d5ff" emissive="#a855f7" emissiveIntensity={2.5} />
          </mesh>
          <mesh position={[2, 1.35, -2]}>
            <octahedronGeometry args={[0.16, 0]} />
            <meshStandardMaterial color="#e9d5ff" emissive="#a855f7" emissiveIntensity={2.5} />
          </mesh>
        </group>

        {/* Floating End Islands */}
        <FloatingIsland
          position={[-5.2, 1.3, -4.5]}
          scale={0.85}
          speed={0.55}
          phase={0.4}
          endstoneMat={endstoneMat}
          obsidianMat={obsidianMat}
        />
        <FloatingIsland
          position={[5.4, 1.8, -5.8]}
          scale={1.05}
          speed={0.45}
          phase={1.8}
          endstoneMat={endstoneMat}
          obsidianMat={obsidianMat}
        />
        <FloatingIsland
          position={[-6.8, -1.4, -2.5]}
          scale={0.65}
          speed={0.7}
          phase={3.1}
          endstoneMat={endstoneMat}
          obsidianMat={obsidianMat}
        />

        {/* Distant Obsidian End Pillars */}
        <DistantEndPillar position={[-9.5, 0.5, -13]} height={11} obsidianMat={obsidianMat} />
        <DistantEndPillar position={[10.5, 1.2, -14.5]} height={13} obsidianMat={obsidianMat} />
        <DistantEndPillar position={[2.2, -1.2, -16.5]} height={9} obsidianMat={obsidianMat} />

        {/* Floating Enderman Violet Particles */}
        <EndParticles count={particleCount} reducedMotion={reducedMotion} />
      </WorldParallaxGroup>

      {/* Smooth Camera Controls (Zoom disabled so page scrolling remains smooth) */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3.4}
        maxPolarAngle={Math.PI / 1.95}
        target={[0, 1.05, 0]}
        rotateSpeed={0.55}
      />
    </>
  );
}
