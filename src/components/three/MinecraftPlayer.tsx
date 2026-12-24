import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export type PlayerPose = 'idle' | 'wave' | 'walk';

interface FaceRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface BoxUVSpec {
  left: FaceRect;   // +x face
  right: FaceRect;  // -x face
  top: FaceRect;    // +y face
  bottom: FaceRect; // -y face
  front: FaceRect;  // +z face
  back: FaceRect;   // -z face
}

const TEX_SIZE = 64;
const PX = 1 / 16; // 1 Minecraft pixel = 0.0625 Three.js world units (character height = 2.0)

function setFaceUV(
  uvAttr: THREE.BufferAttribute,
  faceIndex: number,
  rect: FaceRect,
) {
  const u0 = rect.x / TEX_SIZE;
  const u1 = (rect.x + rect.w) / TEX_SIZE;
  const v1 = 1 - rect.y / TEX_SIZE;
  const v0 = 1 - (rect.y + rect.h) / TEX_SIZE;

  const base = faceIndex * 4;
  uvAttr.setXY(base + 0, u0, v1);
  uvAttr.setXY(base + 1, u1, v1);
  uvAttr.setXY(base + 2, u0, v0);
  uvAttr.setXY(base + 3, u1, v0);
}

function createMinecraftBox(
  widthPx: number,
  heightPx: number,
  depthPx: number,
  uvs: BoxUVSpec,
  inflatePx = 0,
): THREE.BoxGeometry {
  const geom = new THREE.BoxGeometry(
    (widthPx + inflatePx) * PX,
    (heightPx + inflatePx) * PX,
    (depthPx + inflatePx) * PX,
  );
  const uvAttr = geom.getAttribute('uv') as THREE.BufferAttribute;
  // Three.js BoxGeometry face order: +x, -x, +y, -y, +z, -z
  setFaceUV(uvAttr, 0, uvs.left);
  setFaceUV(uvAttr, 1, uvs.right);
  setFaceUV(uvAttr, 2, uvs.top);
  setFaceUV(uvAttr, 3, uvs.bottom);
  setFaceUV(uvAttr, 4, uvs.front);
  setFaceUV(uvAttr, 5, uvs.back);
  uvAttr.needsUpdate = true;
  return geom;
}

// Official Minecraft 64x64 1.8+ skin UV coordinates
const SKIN_UV = {
  head: {
    top: { x: 8, y: 0, w: 8, h: 8 },
    bottom: { x: 16, y: 0, w: 8, h: 8 },
    right: { x: 0, y: 8, w: 8, h: 8 },
    front: { x: 8, y: 8, w: 8, h: 8 },
    left: { x: 16, y: 8, w: 8, h: 8 },
    back: { x: 24, y: 8, w: 8, h: 8 },
  },
  hat: {
    top: { x: 40, y: 0, w: 8, h: 8 },
    bottom: { x: 48, y: 0, w: 8, h: 8 },
    right: { x: 32, y: 8, w: 8, h: 8 },
    front: { x: 40, y: 8, w: 8, h: 8 },
    left: { x: 48, y: 8, w: 8, h: 8 },
    back: { x: 56, y: 8, w: 8, h: 8 },
  },
  torso: {
    top: { x: 20, y: 16, w: 8, h: 4 },
    bottom: { x: 28, y: 16, w: 8, h: 4 },
    right: { x: 16, y: 20, w: 4, h: 12 },
    front: { x: 20, y: 20, w: 8, h: 12 },
    left: { x: 28, y: 20, w: 4, h: 12 },
    back: { x: 32, y: 20, w: 8, h: 12 },
  },
  jacket: {
    top: { x: 20, y: 32, w: 8, h: 4 },
    bottom: { x: 28, y: 32, w: 8, h: 4 },
    right: { x: 16, y: 36, w: 4, h: 12 },
    front: { x: 20, y: 36, w: 8, h: 12 },
    left: { x: 28, y: 36, w: 4, h: 12 },
    back: { x: 32, y: 36, w: 8, h: 12 },
  },
  rightArm: {
    top: { x: 44, y: 16, w: 4, h: 4 },
    bottom: { x: 48, y: 16, w: 4, h: 4 },
    right: { x: 40, y: 20, w: 4, h: 12 },
    front: { x: 44, y: 20, w: 4, h: 12 },
    left: { x: 48, y: 20, w: 4, h: 12 },
    back: { x: 52, y: 20, w: 4, h: 12 },
  },
  rightSleeve: {
    top: { x: 44, y: 32, w: 4, h: 4 },
    bottom: { x: 48, y: 32, w: 4, h: 4 },
    right: { x: 40, y: 36, w: 4, h: 12 },
    front: { x: 44, y: 36, w: 4, h: 12 },
    left: { x: 48, y: 36, w: 4, h: 12 },
    back: { x: 52, y: 36, w: 4, h: 12 },
  },
  leftArm: {
    top: { x: 36, y: 48, w: 4, h: 4 },
    bottom: { x: 40, y: 48, w: 4, h: 4 },
    right: { x: 32, y: 52, w: 4, h: 12 },
    front: { x: 36, y: 52, w: 4, h: 12 },
    left: { x: 40, y: 52, w: 4, h: 12 },
    back: { x: 44, y: 52, w: 4, h: 12 },
  },
  leftSleeve: {
    top: { x: 52, y: 48, w: 4, h: 4 },
    bottom: { x: 56, y: 48, w: 4, h: 4 },
    right: { x: 48, y: 52, w: 4, h: 12 },
    front: { x: 52, y: 52, w: 4, h: 12 },
    left: { x: 56, y: 52, w: 4, h: 12 },
    back: { x: 60, y: 52, w: 4, h: 12 },
  },
  rightLeg: {
    top: { x: 4, y: 16, w: 4, h: 4 },
    bottom: { x: 8, y: 16, w: 4, h: 4 },
    right: { x: 0, y: 20, w: 4, h: 12 },
    front: { x: 4, y: 20, w: 4, h: 12 },
    left: { x: 8, y: 20, w: 4, h: 12 },
    back: { x: 12, y: 20, w: 4, h: 12 },
  },
  rightPant: {
    top: { x: 4, y: 32, w: 4, h: 4 },
    bottom: { x: 8, y: 32, w: 4, h: 4 },
    right: { x: 0, y: 36, w: 4, h: 12 },
    front: { x: 4, y: 36, w: 4, h: 12 },
    left: { x: 8, y: 36, w: 4, h: 12 },
    back: { x: 12, y: 36, w: 4, h: 12 },
  },
  leftLeg: {
    top: { x: 20, y: 48, w: 4, h: 4 },
    bottom: { x: 24, y: 48, w: 4, h: 4 },
    right: { x: 16, y: 52, w: 4, h: 12 },
    front: { x: 20, y: 52, w: 4, h: 12 },
    left: { x: 24, y: 52, w: 4, h: 12 },
    back: { x: 28, y: 52, w: 4, h: 12 },
  },
  leftPant: {
    top: { x: 4, y: 48, w: 4, h: 4 },
    bottom: { x: 8, y: 48, w: 4, h: 4 },
    right: { x: 0, y: 52, w: 4, h: 12 },
    front: { x: 4, y: 52, w: 4, h: 12 },
    left: { x: 8, y: 52, w: 4, h: 12 },
    back: { x: 12, y: 52, w: 4, h: 12 },
  },
} satisfies Record<string, BoxUVSpec>;

function configurePixelTexture(tex: THREE.Texture) {
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
}

interface MinecraftPlayerProps {
  skinUrl: string;
  emissiveSkinUrl?: string | null;
  slimArms?: boolean;
  pose?: PlayerPose;
  pointerRef: React.RefObject<{ x: number; y: number }>;
  reducedMotion?: boolean;
  onInteract?: () => void;
  position?: [number, number, number];
  scale?: number;
}

export function MinecraftPlayer({
  skinUrl,
  emissiveSkinUrl = null,
  slimArms = false,
  pose = 'idle',
  pointerRef,
  reducedMotion = false,
  onInteract,
  position = [0, 0, 0],
  scale = 1,
}: MinecraftPlayerProps) {
  const rootRef = useRef<THREE.Group>(null);
  const upperBodyRef = useRef<THREE.Group>(null);
  const headPivotRef = useRef<THREE.Group>(null);
  const rightArmPivotRef = useRef<THREE.Group>(null);
  const leftArmPivotRef = useRef<THREE.Group>(null);
  const rightLegPivotRef = useRef<THREE.Group>(null);
  const leftLegPivotRef = useRef<THREE.Group>(null);
  const hoverImpulseRef = useRef(0);

  const armWidth = slimArms ? 3 : 4;

  // Load replaceable 64x64 Minecraft skin texture + optional emissive mask
  const { baseMaterial, overlayMaterial } = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const skinTex = loader.load(skinUrl, configurePixelTexture);
    configurePixelTexture(skinTex);

    let emissiveTex: THREE.Texture | null = null;
    if (emissiveSkinUrl) {
      emissiveTex = loader.load(emissiveSkinUrl, configurePixelTexture);
      configurePixelTexture(emissiveTex);
    }

    const baseMat = new THREE.MeshStandardMaterial({
      map: skinTex,
      roughness: 0.78,
      metalness: 0.08,
      emissive: emissiveTex ? new THREE.Color('#ffffff') : new THREE.Color('#000000'),
      emissiveMap: emissiveTex,
      emissiveIntensity: emissiveTex ? 1.55 : 0,
    });

    const overlayMat = new THREE.MeshStandardMaterial({
      map: skinTex,
      roughness: 0.72,
      metalness: 0.1,
      transparent: true,
      alphaTest: 0.45,
      side: THREE.DoubleSide,
      emissive: emissiveTex ? new THREE.Color('#ffffff') : new THREE.Color('#000000'),
      emissiveMap: emissiveTex,
      emissiveIntensity: emissiveTex ? 1.35 : 0,
    });

    return { baseMaterial: baseMat, overlayMaterial: overlayMat };
  }, [skinUrl, emissiveSkinUrl]);

  // Geometries for base limbs and outer hoodie/trouser layers
  const geometries = useMemo(() => {
    return {
      head: createMinecraftBox(8, 8, 8, SKIN_UV.head, 0),
      hat: createMinecraftBox(8, 8, 8, SKIN_UV.hat, 0.75),
      torso: createMinecraftBox(8, 12, 4, SKIN_UV.torso, 0),
      jacket: createMinecraftBox(8, 12, 4, SKIN_UV.jacket, 0.55),
      rightArm: createMinecraftBox(armWidth, 12, 4, SKIN_UV.rightArm, 0),
      rightSleeve: createMinecraftBox(armWidth, 12, 4, SKIN_UV.rightSleeve, 0.45),
      leftArm: createMinecraftBox(armWidth, 12, 4, SKIN_UV.leftArm, 0),
      leftSleeve: createMinecraftBox(armWidth, 12, 4, SKIN_UV.leftSleeve, 0.45),
      rightLeg: createMinecraftBox(4, 12, 4, SKIN_UV.rightLeg, 0),
      rightPant: createMinecraftBox(4, 12, 4, SKIN_UV.rightPant, 0.4),
      leftLeg: createMinecraftBox(4, 12, 4, SKIN_UV.leftLeg, 0),
      leftPant: createMinecraftBox(4, 12, 4, SKIN_UV.leftPant, 0.4),
    };
  }, [armWidth]);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
      baseMaterial.map?.dispose();
      baseMaterial.emissiveMap?.dispose();
      baseMaterial.dispose();
      overlayMaterial.dispose();
    };
  }, [geometries, baseMaterial, overlayMaterial]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);
    const pointer = pointerRef.current ?? { x: 0, y: 0 };

    if (hoverImpulseRef.current > 0) {
      hoverImpulseRef.current = Math.max(0, hoverImpulseRef.current - dt * 1.4);
    }

    const motionScale = reducedMotion ? 0.15 : 1;

    // Gentle idle breathing & float
    const breath = Math.sin(t * 2.1) * 0.014 * motionScale;

    if (rootRef.current) {
      // Subtle character rotation responding to mouse + gentle idle turn
      const targetRotY = -0.28 + pointer.x * 0.34 + Math.sin(t * 0.45) * 0.07 * motionScale;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, dt * 3.5);
      rootRef.current.position.y = position[1] + (pose === 'walk' ? Math.abs(Math.sin(t * 5.2)) * 0.04 * motionScale : 0);
    }

    if (upperBodyRef.current) {
      upperBodyRef.current.position.y = 12 * PX + breath;
      const torsoPitch = pointer.y * 0.06 * motionScale;
      upperBodyRef.current.rotation.x = THREE.MathUtils.lerp(upperBodyRef.current.rotation.x, torsoPitch, dt * 4);
    }

    if (headPivotRef.current) {
      const targetHeadY = pointer.x * 0.42 * motionScale;
      const targetHeadX = -pointer.y * 0.24 * motionScale + Math.sin(t * 1.6) * 0.02 * motionScale;
      headPivotRef.current.rotation.y = THREE.MathUtils.lerp(headPivotRef.current.rotation.y, targetHeadY, dt * 6);
      headPivotRef.current.rotation.x = THREE.MathUtils.lerp(headPivotRef.current.rotation.x, targetHeadX, dt * 6);
    }

    const isWaving = pose === 'wave' || hoverImpulseRef.current > 0.15;
    const isWalking = pose === 'walk';

    if (rightArmPivotRef.current && leftArmPivotRef.current) {
      if (isWaving && !reducedMotion) {
        // Right arm raised & waving smoothly
        const waveAngle = -2.45 + Math.sin(t * 7.5) * 0.32;
        rightArmPivotRef.current.rotation.z = THREE.MathUtils.lerp(rightArmPivotRef.current.rotation.z, 0.35 + Math.sin(t * 7.5) * 0.22, dt * 9);
        rightArmPivotRef.current.rotation.x = THREE.MathUtils.lerp(rightArmPivotRef.current.rotation.x, waveAngle * 0.4, dt * 9);
        leftArmPivotRef.current.rotation.x = THREE.MathUtils.lerp(leftArmPivotRef.current.rotation.x, Math.sin(t * 2.1) * 0.05, dt * 6);
        leftArmPivotRef.current.rotation.z = THREE.MathUtils.lerp(leftArmPivotRef.current.rotation.z, 0.04, dt * 6);
      } else if (isWalking && !reducedMotion) {
        const swing = Math.sin(t * 5.2) * 0.58;
        rightArmPivotRef.current.rotation.x = THREE.MathUtils.lerp(rightArmPivotRef.current.rotation.x, swing, dt * 10);
        leftArmPivotRef.current.rotation.x = THREE.MathUtils.lerp(leftArmPivotRef.current.rotation.x, -swing, dt * 10);
        rightArmPivotRef.current.rotation.z = THREE.MathUtils.lerp(rightArmPivotRef.current.rotation.z, -0.05, dt * 8);
        leftArmPivotRef.current.rotation.z = THREE.MathUtils.lerp(leftArmPivotRef.current.rotation.z, 0.05, dt * 8);
      } else {
        // Natural relaxed developer stance with subtle sway
        const sway = Math.sin(t * 1.9) * 0.045 * motionScale;
        rightArmPivotRef.current.rotation.x = THREE.MathUtils.lerp(rightArmPivotRef.current.rotation.x, sway, dt * 5);
        leftArmPivotRef.current.rotation.x = THREE.MathUtils.lerp(leftArmPivotRef.current.rotation.x, -sway, dt * 5);
        rightArmPivotRef.current.rotation.z = THREE.MathUtils.lerp(rightArmPivotRef.current.rotation.z, -0.05 - Math.abs(breath) * 0.8, dt * 5);
        leftArmPivotRef.current.rotation.z = THREE.MathUtils.lerp(leftArmPivotRef.current.rotation.z, 0.05 + Math.abs(breath) * 0.8, dt * 5);
      }
    }

    if (rightLegPivotRef.current && leftLegPivotRef.current) {
      if (isWalking && !reducedMotion) {
        const legSwing = Math.sin(t * 5.2) * 0.52;
        rightLegPivotRef.current.rotation.x = THREE.MathUtils.lerp(rightLegPivotRef.current.rotation.x, -legSwing, dt * 10);
        leftLegPivotRef.current.rotation.x = THREE.MathUtils.lerp(leftLegPivotRef.current.rotation.x, legSwing, dt * 10);
      } else {
        rightLegPivotRef.current.rotation.x = THREE.MathUtils.lerp(rightLegPivotRef.current.rotation.x, 0, dt * 6);
        leftLegPivotRef.current.rotation.x = THREE.MathUtils.lerp(leftLegPivotRef.current.rotation.x, 0, dt * 6);
      }
    }
  });

  const handleClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    hoverImpulseRef.current = 1.0;
    onInteract?.();
  };

  const armOffsetX = (4 + armWidth / 2) * PX;

  return (
    <group
      ref={rootRef}
      position={position}
      scale={scale}
      onClick={handleClick}
      onPointerOver={() => {
        document.body.dataset.hoverInteractive = 'true';
      }}
      onPointerOut={() => {
        delete document.body.dataset.hoverInteractive;
      }}
    >
      {/* RIGHT LEG (Character's right = -X) */}
      <group ref={rightLegPivotRef} position={[-2 * PX, 12 * PX, 0]}>
        <mesh geometry={geometries.rightLeg} material={baseMaterial} position={[0, -6 * PX, 0]} castShadow receiveShadow />
        <mesh geometry={geometries.rightPant} material={overlayMaterial} position={[0, -6 * PX, 0]} castShadow />
      </group>

      {/* LEFT LEG (Character's left = +X) */}
      <group ref={leftLegPivotRef} position={[2 * PX, 12 * PX, 0]}>
        <mesh geometry={geometries.leftLeg} material={baseMaterial} position={[0, -6 * PX, 0]} castShadow receiveShadow />
        <mesh geometry={geometries.leftPant} material={overlayMaterial} position={[0, -6 * PX, 0]} castShadow />
      </group>

      {/* UPPER BODY GROUP (Torso + Head + Arms) */}
      <group ref={upperBodyRef} position={[0, 12 * PX, 0]}>
        {/* TORSO */}
        <mesh geometry={geometries.torso} material={baseMaterial} position={[0, 6 * PX, 0]} castShadow receiveShadow />
        <mesh geometry={geometries.jacket} material={overlayMaterial} position={[0, 6 * PX, 0]} castShadow />

        {/* HEAD */}
        <group ref={headPivotRef} position={[0, 12 * PX, 0]}>
          <mesh geometry={geometries.head} material={baseMaterial} position={[0, 4 * PX, 0]} castShadow receiveShadow />
          <mesh geometry={geometries.hat} material={overlayMaterial} position={[0, 4 * PX, 0]} castShadow />
        </group>

        {/* RIGHT ARM */}
        <group ref={rightArmPivotRef} position={[-armOffsetX, 10 * PX, 0]}>
          <mesh geometry={geometries.rightArm} material={baseMaterial} position={[0, -4 * PX, 0]} castShadow receiveShadow />
          <mesh geometry={geometries.rightSleeve} material={overlayMaterial} position={[0, -4 * PX, 0]} castShadow />
        </group>

        {/* LEFT ARM */}
        <group ref={leftArmPivotRef} position={[armOffsetX, 10 * PX, 0]}>
          <mesh geometry={geometries.leftArm} material={baseMaterial} position={[0, -4 * PX, 0]} castShadow receiveShadow />
          <mesh geometry={geometries.leftSleeve} material={overlayMaterial} position={[0, -4 * PX, 0]} castShadow />
        </group>
      </group>
    </group>
  );
}
