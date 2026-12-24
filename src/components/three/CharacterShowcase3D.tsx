import { Component, Suspense, lazy, useEffect, useState, type ReactNode } from 'react';
import { isWebGLAvailable } from '../../utils/webgl';
import type { PlayerPose } from './MinecraftPlayer';

const LazyEndCanvas = lazy(() => import('./EndCanvas'));

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function LightweightFallback({ handle }: { handle: string }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-[#fff5ec]/80 border border-[#1d232a]/12 rounded-3xl p-6 text-center relative overflow-hidden">
      <div className="editorial-dot-grid absolute inset-0 opacity-60" />
      <div className="relative z-10 flex flex-col items-center">
        <svg viewBox="0 0 96 144" className="w-28 h-40 mb-4 drop-shadow-[0_12px_28px_rgba(124,58,237,0.22)]" aria-hidden="true">
          <rect x="24" y="8" width="48" height="44" fill="#14131c" stroke="#2d2445" strokeWidth="2" />
          <rect x="30" y="16" width="36" height="30" fill="#c48966" />
          <rect x="30" y="16" width="36" height="8" fill="#110f18" />
          <rect x="34" y="29" width="8" height="4" fill="#a855f7" />
          <rect x="37" y="30" width="4" height="3" fill="#f3e8ff" />
          <rect x="54" y="29" width="8" height="4" fill="#a855f7" />
          <rect x="57" y="30" width="4" height="3" fill="#f3e8ff" />
          <rect x="24" y="54" width="48" height="48" fill="#14131c" stroke="#2d2445" strokeWidth="2" />
          <rect x="44" y="66" width="8" height="8" fill="#a855f7" />
          <rect x="10" y="54" width="12" height="44" fill="#111018" />
          <rect x="74" y="54" width="12" height="44" fill="#111018" />
          <rect x="26" y="104" width="20" height="34" fill="#161722" />
          <rect x="50" y="104" width="20" height="34" fill="#161722" />
        </svg>
        <p className="font-mono text-xs text-[#1d232a] tracking-wider uppercase">{handle}</p>
        <p className="text-xs text-[#3b4252] mt-1">3D Character Viewport</p>
      </div>
    </div>
  );
}

interface CharacterShowcase3DProps {
  skinUrl: string;
  emissiveSkinUrl?: string | null;
  slimArms?: boolean;
  pose: PlayerPose;
  pointerRef: React.RefObject<{ x: number; y: number }>;
  scrollProgressRef: React.RefObject<number>;
  reducedMotion: boolean;
  handle: string;
  onPlayerInteract?: () => void;
}

export function CharacterShowcase3D({
  skinUrl,
  emissiveSkinUrl,
  slimArms,
  pose,
  pointerRef,
  scrollProgressRef,
  reducedMotion,
  handle,
  onPlayerInteract,
}: CharacterShowcase3DProps) {
  const [canRender3D] = useState(() => isWebGLAvailable());
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  );

  useEffect(() => {
    const updateSize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  if (!canRender3D) {
    return <LightweightFallback handle={handle} />;
  }

  return (
    <CanvasErrorBoundary fallback={<LightweightFallback handle={handle} />}>
      <Suspense fallback={<LightweightFallback handle={handle} />}>
        <LazyEndCanvas
          isMobile={isMobile}
          skinUrl={skinUrl}
          emissiveSkinUrl={emissiveSkinUrl}
          slimArms={slimArms}
          pose={pose}
          pointerRef={pointerRef}
          scrollProgressRef={scrollProgressRef}
          reducedMotion={reducedMotion}
          onPlayerInteract={onPlayerInteract}
        />
      </Suspense>
    </CanvasErrorBoundary>
  );
}
