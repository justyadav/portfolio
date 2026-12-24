import { Canvas } from '@react-three/fiber';
import { EndDimensionScene, type EndDimensionSceneProps } from './EndDimensionScene';

interface EndCanvasProps extends Omit<EndDimensionSceneProps, 'particleCount'> {
  isMobile: boolean;
}

export default function EndCanvas({
  isMobile,
  skinUrl,
  emissiveSkinUrl,
  slimArms,
  pose,
  pointerRef,
  scrollProgressRef,
  reducedMotion,
  onPlayerInteract,
}: EndCanvasProps) {
  return (
    <Canvas
      shadows
      dpr={[1, isMobile ? 1.5 : 2]}
      camera={{ position: [0.35, 1.65, 4.35], fov: isMobile ? 45 : 38 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      className="w-full h-full touch-pan-y"
    >
      <EndDimensionScene
        skinUrl={skinUrl}
        emissiveSkinUrl={emissiveSkinUrl}
        slimArms={slimArms}
        pose={pose}
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
        particleCount={isMobile ? 55 : 150}
        reducedMotion={reducedMotion}
        onPlayerInteract={onPlayerInteract}
      />
    </Canvas>
  );
}
