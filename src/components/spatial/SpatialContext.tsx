'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
  useSyncExternalStore,
  ReactNode,
  MutableRefObject,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  SPATIAL_WAYPOINTS,
  SpatialWaypoint,
  QualityTier,
  QUALITY_PRESETS,
  getWaypointByPath,
  getWaypointIndex,
} from './spatialConfig';

export type StagePhase = 'flying' | 'arrived';

export interface ScrollState {
  progress: number;
  scrollTop: number;
}

export interface SimTelemetry {
  gridSize: number;
  generation: number;
  aliveCount: number;
}

export interface RippleEvent {
  x: number;
  z: number;
  seedPattern: boolean;
}

interface SpatialContextValue {
  activeWaypoint: SpatialWaypoint;
  activeIndex: number;
  travelDirection: 1 | -1;
  flightId: number;
  stagePhase: StagePhase;
  isTransitioning: boolean;
  notifyFlightArrived: (arrivedFlightId: number) => void;
  exploreMode: boolean;
  setExploreMode: (value: boolean) => void;
  toggleExploreMode: () => void;
  reducedMotion: boolean;
  qualityTier: QualityTier;
  setQualityTier: (tier: QualityTier) => void;
  isScrolled: boolean;
  scrollRef: MutableRefObject<ScrollState>;
  progressBarRef: MutableRefObject<HTMLDivElement | null>;
  reportScroll: (scrollTop: number, scrollHeight: number, clientHeight: number) => void;
  telemetry: SimTelemetry;
  updateTelemetry: (next: SimTelemetry) => void;
  seedBurstCount: number;
  triggerSeedBurst: () => void;
  rippleQueueRef: MutableRefObject<RippleEvent[]>;
  enqueueRipple: (x: number, z: number, seedPattern?: boolean) => void;
  navigateToIndex: (index: number) => void;
  navigateStep: (delta: 1 | -1) => void;
}

const SpatialContext = createContext<SpatialContextValue | null>(null);

const emptySubscribe = () => () => {};

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function detectInitialQuality(): QualityTier {
  const width = window.innerWidth;
  const cores = navigator.hardwareConcurrency || 4;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || width < 768 || (isTouch && width < 1024) || cores <= 4) {
    return 'balanced';
  }
  if (width >= 1440 && cores >= 8) {
    return 'ultra';
  }
  return 'high';
}

export function SpatialProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  const detectedQuality = useMemo<QualityTier>(
    () => (isClient ? detectInitialQuality() : 'high'),
    [isClient]
  );

  const activeWaypoint = useMemo(() => getWaypointByPath(pathname), [pathname]);
  const activeIndex = useMemo(() => getWaypointIndex(pathname), [pathname]);

  const [qualityOverride, setQualityOverride] = useState<QualityTier | null>(null);
  const qualityTier = qualityOverride ?? detectedQuality;

  // Start in 'flying' so the opening 3D camera descent completes before the page rises,
  // and switch synchronously to 'flying' the instant a route changes so the incoming page
  // NEVER appears before the 3D camera completes its movement.
  const [routeTracking, setRouteTracking] = useState<{
    lastIndex: number;
    direction: 1 | -1;
    phase: StagePhase;
    flightId: number;
    stepSpan: number;
  }>({
    lastIndex: activeIndex,
    direction: 1,
    phase: 'flying',
    flightId: 1,
    stepSpan: 0,
  });

  if (routeTracking.lastIndex !== activeIndex) {
    const span = Math.abs(activeIndex - routeTracking.lastIndex);
    setRouteTracking({
      lastIndex: activeIndex,
      direction: activeIndex >= routeTracking.lastIndex ? 1 : -1,
      phase: 'flying',
      flightId: routeTracking.flightId + 1,
      stepSpan: span,
    });
  }

  const travelDirection = routeTracking.direction;
  const flightId = routeTracking.flightId;
  const stagePhase: StagePhase = reducedMotion ? 'arrived' : routeTracking.phase;
  const isTransitioning = stagePhase === 'flying';

  const [exploreMode, setExploreMode] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [seedBurstCount, setSeedBurstCount] = useState(0);
  const [telemetry, setTelemetry] = useState<SimTelemetry>({
    gridSize: QUALITY_PRESETS.high.gridSize,
    generation: 0,
    aliveCount: 0,
  });

  const scrollRef = useRef<ScrollState>({ progress: 0, scrollTop: 0 });
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const rippleQueueRef = useRef<RippleEvent[]>([]);
  const isScrolledRef = useRef(false);

  const notifyFlightArrived = useCallback((arrivedFlightId: number) => {
    setRouteTracking((prev) => {
      if (prev.flightId !== arrivedFlightId || prev.phase === 'arrived') {
        return prev;
      }
      return { ...prev, phase: 'arrived' };
    });
  }, []);

  // Reset scroll progress on flight start + safety fallback timer (e.g., 2D Canvas fallback / background tab)
  useEffect(() => {
    if (stagePhase !== 'flying') return;

    scrollRef.current.progress = 0;
    scrollRef.current.scrollTop = 0;
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = 'scaleX(0)';
    }

    const fallbackMs =
      routeTracking.stepSpan === 0
        ? 850
        : Math.min(1480, 960 + routeTracking.stepSpan * 100);
    const currentId = flightId;
    const timer = window.setTimeout(() => {
      notifyFlightArrived(currentId);
    }, fallbackMs);
    return () => window.clearTimeout(timer);
  }, [stagePhase, flightId, routeTracking.stepSpan, notifyFlightArrived]);

  // Sync CSS custom property --domain-accent smoothly with active route
  useEffect(() => {
    document.documentElement.style.setProperty('--domain-accent', activeWaypoint.accent);
    document.documentElement.style.setProperty(
      '--domain-accent-secondary',
      activeWaypoint.secondaryAccent
    );
  }, [activeWaypoint]);

  const setQualityTier = useCallback((tier: QualityTier) => {
    setQualityOverride(tier);
  }, []);

  const toggleExploreMode = useCallback(() => {
    setExploreMode((prev) => !prev);
  }, []);

  const navigateToIndex = useCallback(
    (index: number) => {
      const clamped =
        ((index % SPATIAL_WAYPOINTS.length) + SPATIAL_WAYPOINTS.length) %
        SPATIAL_WAYPOINTS.length;
      const target = SPATIAL_WAYPOINTS[clamped];
      if (target && target.path !== activeWaypoint.path) {
        router.push(target.path);
      }
    },
    [activeWaypoint.path, router]
  );

  const navigateStep = useCallback(
    (delta: 1 | -1) => {
      navigateToIndex(activeIndex + delta);
    },
    [activeIndex, navigateToIndex]
  );

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'Escape' && exploreMode) {
        setExploreMode(false);
        return;
      }

      if (e.altKey && e.key === 'ArrowRight') {
        e.preventDefault();
        navigateStep(1);
        return;
      }
      if (e.altKey && e.key === 'ArrowLeft') {
        e.preventDefault();
        navigateStep(-1);
        return;
      }

      if (exploreMode && e.key === 'ArrowRight') {
        e.preventDefault();
        navigateStep(1);
      } else if (exploreMode && e.key === 'ArrowLeft') {
        e.preventDefault();
        navigateStep(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [exploreMode, navigateStep]);

  const reportScroll = useCallback(
    (scrollTop: number, scrollHeight: number, clientHeight: number) => {
      const maxScroll = Math.max(1, scrollHeight - clientHeight);
      const progress = Math.min(1, Math.max(0, scrollTop / maxScroll));
      scrollRef.current.scrollTop = scrollTop;
      scrollRef.current.progress = progress;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }

      const nextScrolled = scrollTop > 24;
      if (nextScrolled !== isScrolledRef.current) {
        isScrolledRef.current = nextScrolled;
        setIsScrolled(nextScrolled);
      }
    },
    []
  );

  const updateTelemetry = useCallback((next: SimTelemetry) => {
    setTelemetry(next);
  }, []);

  const triggerSeedBurst = useCallback(() => {
    setSeedBurstCount((c) => c + 1);
  }, []);

  const enqueueRipple = useCallback((x: number, z: number, seedPattern = true) => {
    if (rippleQueueRef.current.length < 12) {
      rippleQueueRef.current.push({ x, z, seedPattern });
    }
  }, []);

  const displayedTelemetry = useMemo<SimTelemetry>(
    () => ({
      gridSize:
        telemetry.generation > 0 ? telemetry.gridSize : QUALITY_PRESETS[qualityTier].gridSize,
      generation: telemetry.generation,
      aliveCount: telemetry.aliveCount,
    }),
    [telemetry, qualityTier]
  );

  const value = useMemo<SpatialContextValue>(
    () => ({
      activeWaypoint,
      activeIndex,
      travelDirection,
      flightId,
      stagePhase,
      isTransitioning,
      notifyFlightArrived,
      exploreMode,
      setExploreMode,
      toggleExploreMode,
      reducedMotion,
      qualityTier,
      setQualityTier,
      isScrolled,
      scrollRef,
      progressBarRef,
      reportScroll,
      telemetry: displayedTelemetry,
      updateTelemetry,
      seedBurstCount,
      triggerSeedBurst,
      rippleQueueRef,
      enqueueRipple,
      navigateToIndex,
      navigateStep,
    }),
    [
      activeWaypoint,
      activeIndex,
      travelDirection,
      flightId,
      stagePhase,
      isTransitioning,
      notifyFlightArrived,
      exploreMode,
      toggleExploreMode,
      reducedMotion,
      qualityTier,
      setQualityTier,
      isScrolled,
      reportScroll,
      displayedTelemetry,
      updateTelemetry,
      seedBurstCount,
      triggerSeedBurst,
      enqueueRipple,
      navigateToIndex,
      navigateStep,
    ]
  );

  return <SpatialContext.Provider value={value}>{children}</SpatialContext.Provider>;
}

export function useSpatial(): SpatialContextValue {
  const ctx = useContext(SpatialContext);
  if (!ctx) {
    throw new Error('useSpatial must be used inside a SpatialProvider');
  }
  return ctx;
}
