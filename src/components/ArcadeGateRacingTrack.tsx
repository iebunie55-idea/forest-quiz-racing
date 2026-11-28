import React, { useState, useEffect, useRef, useCallback } from 'react';
import { playLaneSwitchSound, playObstacleBumpSound } from '../utils/sound';

interface Obstacle {
  lane: number;
  z: number;
  type: 'log' | 'rock';
  hit: boolean;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

interface ArcadeGateRacingTrackProps {
  options: [string, string, string, string];
  correctAnswer: 1 | 2 | 3 | 4;
  selectedLane: number | null;
  onSelectLane: (lane: number) => void;
  onPassGate: (lane: number) => void;
  isAnswerLocked: boolean;
  combo: number;
  currentIndex: number;
  totalQuestions: number;
  isMuted: boolean;
}

export function ArcadeGateRacingTrack({
  options,
  correctAnswer,
  selectedLane,
  onSelectLane,
  onPassGate,
  isAnswerLocked,
  combo,
  currentIndex,
  totalQuestions,
  isMuted
}: ArcadeGateRacingTrackProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const noticeTimerRef = useRef<number | null>(null);

  const [activeLane, setActiveLane] = useState<number>(2);
  const [isPausedForRead, setIsPausedForRead] = useState<boolean>(false);
  const [obstacleNotice, setObstacleNotice] = useState<string>('');

  const prefersReducedMotionRef = useRef<boolean>(false);

  const gameStateRef = useRef<{
    lane: number;
    visualLane: number;
    roadScroll: number;
    trackTime: number;
    gateZ: number;
    obstacles: Obstacle[];
    particles: BurstParticle[];
    stumbleTimer: number;
    boostTimer: number;
    gateTriggered: boolean;
  }>({
    lane: 2,
    visualLane: 2,
    roadScroll: 0,
    trackTime: 0,
    gateZ: 0,
    obstacles: [],
    particles: [],
    stumbleTimer: 0,
    boostTimer: 0,
    gateTriggered: false
  });

  const latestPropsRef = useRef({
    options,
    correctAnswer,
    selectedLane,
    onPassGate,
    isAnswerLocked,
    isPausedForRead,
    combo,
    currentIndex,
    totalQuestions,
    isMuted
  });
  latestPropsRef.current = {
    options,
    correctAnswer,
    selectedLane,
    onPassGate,
    isAnswerLocked,
    isPausedForRead,
    combo,
    currentIndex,
    totalQuestions,
    isMuted
  };

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    prefersReducedMotionRef.current = mq.matches;
    const handler = (e: MediaQueryListEvent) => {
      prefersReducedMotionRef.current = e.matches;
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  // Spawn burst particles around the kart
  const spawnBurst = useCallback((colors: string[], count: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const state = gameStateRef.current;
    const W = canvas.width;
    const H = canvas.height;
    const laneNorm = (state.visualLane - 2.5) / 2;
    const cx = W * 0.5 + laneNorm * W * 0.4;
    const cy = H * 0.84;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 90 + Math.random() * 240;
      state.particles.push({
        x: cx + (Math.random() - 0.5) * 36,
        y: cy + (Math.random() - 0.5) * 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 90,
        life: 0.55 + Math.random() * 0.3,
        maxLife: 0.85,
        color: colors[i % colors.length],
        size: 4 + Math.random() * 5
      });
    }
  }, []);

  // Reset gate and obstacles for each new question while maintaining continuous track flow
  useEffect(() => {
    const state = gameStateRef.current;
    state.gateZ = 0;
    state.gateTriggered = false;
    setIsPausedForRead(false);
    setObstacleNotice('');

    const allLanes = [1, 2, 3, 4];
    const availableLanes = allLanes.filter((l) => l !== state.lane);
    const shuffled = [...availableLanes].sort(() => Math.random() - 0.5);

    state.obstacles = [
      { lane: shuffled[0], z: 0.24, type: 'log', hit: false },
      { lane: shuffled[1], z: 0.56, type: 'rock', hit: false }
    ];
  }, [currentIndex]);

  // Apply boost / stumble visual effects on answer resolution
  useEffect(() => {
    if (selectedLane !== null) {
      if (selectedLane === correctAnswer) {
        gameStateRef.current.boostTimer = 1.0;
        spawnBurst(['#10B981', '#F59E0B', '#FEF08A', '#34D399'], 22);
      } else {
        gameStateRef.current.stumbleTimer = 0.8;
        spawnBurst(['#F59E0B', '#CBD5E1', '#94A3B8'], 14);
      }
    }
  }, [selectedLane, correctAnswer, spawnBurst]);

  const changeLane = useCallback((nextLane: number) => {
    const clamped = Math.max(1, Math.min(4, nextLane));
    if (clamped !== gameStateRef.current.lane) {
      playLaneSwitchSound(latestPropsRef.current.isMuted);
    }
    gameStateRef.current.lane = clamped;
    setActiveLane(clamped);
  }, []);

  const triggerGateNow = useCallback(
    (laneNum: number) => {
      if (latestPropsRef.current.isAnswerLocked) return;
      changeLane(laneNum);
      if (!gameStateRef.current.gateTriggered) {
        gameStateRef.current.gateZ = 1;
        gameStateRef.current.gateTriggered = true;
        onPassGate(laneNum);
      }
    },
    [changeLane, onPassGate]
  );

  // Keyboard controls: ArrowLeft/ArrowRight or A/D to steer, Space/Enter to boost through active lane, 1-4 to pick lane directly
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (latestPropsRef.current.isAnswerLocked) return;

      if (event.key === 'ArrowLeft' || event.key === 'a' || event.key === 'A') {
        event.preventDefault();
        changeLane(gameStateRef.current.lane - 1);
      } else if (event.key === 'ArrowRight' || event.key === 'd' || event.key === 'D') {
        event.preventDefault();
        changeLane(gameStateRef.current.lane + 1);
      } else if (event.key === ' ' || event.key === 'Enter') {
        if (document.activeElement?.tagName !== 'BUTTON') {
          event.preventDefault();
          if (!gameStateRef.current.gateTriggered) {
            gameStateRef.current.gateZ = 1;
            gameStateRef.current.gateTriggered = true;
            latestPropsRef.current.onPassGate(gameStateRef.current.lane);
          }
        }
      } else if (['1', '2', '3', '4'].includes(event.key)) {
        const laneNum = Number(event.key);
        changeLane(laneNum);
        if (!gameStateRef.current.gateTriggered) {
          gameStateRef.current.gateZ = 1;
          gameStateRef.current.gateTriggered = true;
          latestPropsRef.current.onPassGate(laneNum);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [changeLane]);

  // Responsive HiDPI Canvas sizing
  useEffect(() => {
    const updateCanvasSize = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssWidth = Math.max(300, Math.floor(rect.width));
      const cssHeight = rect.width < 640 ? 275 : 320;
      canvas.width = Math.floor(cssWidth * dpr);
      canvas.height = Math.floor(cssHeight * dpr);
      canvas.style.height = `${cssHeight}px`;
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);
    return () => window.removeEventListener('resize', updateCanvasSize);
  }, []);

  // 60fps real-time forest racing circuit loop
  useEffect(() => {
    let animationFrameId = 0;
    let lastTimestamp = performance.now();

    const renderLoop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTimestamp) / 1000);
      lastTimestamp = now;

      const canvas = canvasRef.current;
      if (!canvas) {
        animationFrameId = window.requestAnimationFrame(renderLoop);
        return;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        animationFrameId = window.requestAnimationFrame(renderLoop);
        return;
      }

      const W = canvas.width;
      const H = canvas.height;
      const props = latestPropsRef.current;
      const state = gameStateRef.current;
      const reducedMotion = prefersReducedMotionRef.current;

      // 1. Physics & progression update
      const isPaused = props.isPausedForRead && !props.isAnswerLocked;
      const motionFactor = reducedMotion ? 0.6 : 1.0;
      const baseSpeed = isPaused
        ? 0
        : state.stumbleTimer > 0
          ? 0.45
          : state.boostTimer > 0 || props.combo >= 2
            ? 1.42
            : 1.0;

      if (!isPaused) {
        state.trackTime += dt * baseSpeed * motionFactor;
        state.roadScroll = (state.roadScroll + dt * 520 * baseSpeed * motionFactor) % 120;

        if (!props.isAnswerLocked && !state.gateTriggered) {
          const gateSpeed = state.stumbleTimer > 0 ? 0.055 : 0.092;
          state.gateZ += dt * gateSpeed;

          state.obstacles.forEach((obs) => {
            obs.z += dt * 0.27 * baseSpeed;
            if (obs.z > 1.15 && state.gateZ < 0.72) {
              obs.z = -0.15;
              obs.hit = false;
              const candidates = [1, 2, 3, 4].filter((l) => l !== state.lane);
              obs.lane = candidates[Math.floor(Math.random() * candidates.length)];
              obs.type = Math.random() > 0.5 ? 'log' : 'rock';
            }

            if (!obs.hit && obs.z >= 0.83 && obs.z <= 0.94 && obs.lane === state.lane) {
              obs.hit = true;
              state.stumbleTimer = 0.65;
              playObstacleBumpSound(props.isMuted);
              setObstacleNotice('장애물 충돌! 방향키로 통나무와 바위를 피해 보세요.');
              if (noticeTimerRef.current !== null) {
                window.clearTimeout(noticeTimerRef.current);
              }
              noticeTimerRef.current = window.setTimeout(() => {
                setObstacleNotice('');
                noticeTimerRef.current = null;
              }, 1400);
            }
          });

          if (state.gateZ >= 1.0) {
            state.gateZ = 1.0;
            state.gateTriggered = true;
            props.onPassGate(state.lane);
          }
        }
      }

      if (state.stumbleTimer > 0) state.stumbleTimer = Math.max(0, state.stumbleTimer - dt);
      if (state.boostTimer > 0) state.boostTimer = Math.max(0, state.boostTimer - dt);

      // Update burst particles
      for (let i = state.particles.length - 1; i >= 0; i--) {
        const p = state.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 320 * dt;
        p.life -= dt;
        if (p.life <= 0) {
          state.particles.splice(i, 1);
        }
      }

      state.visualLane += (state.lane - state.visualLane) * Math.min(1, dt * 16);

      const curveAmplitude = reducedMotion ? 0.04 : 0.1;
      const curveOffset = Math.sin(state.trackTime * 0.85) * (W * curveAmplitude);

      // Optional subtle impact screen shake
      const shakeX =
        !reducedMotion && state.stumbleTimer > 0
          ? Math.sin(now * 0.09) * (W * 0.006) * state.stumbleTimer
          : 0;

      ctx.save();
      ctx.translate(shakeX, 0);

      // 2. Sunlit forest sky & horizon
      const horizonY = H * 0.26;
      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
      skyGrad.addColorStop(0, '#0EA5E9');
      skyGrad.addColorStop(0.65, '#7DD3FC');
      skyGrad.addColorStop(1, '#E0F2FE');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(-16, 0, W + 32, horizonY + 2);

      // Warm sun glow
      const sunX = W * 0.82 + curveOffset * 0.12;
      const sunY = horizonY * 0.42;
      const sunGrad = ctx.createRadialGradient(sunX, sunY, 2, sunX, sunY, W * 0.09);
      sunGrad.addColorStop(0, 'rgba(254, 249, 195, 0.95)');
      sunGrad.addColorStop(0.4, 'rgba(253, 224, 71, 0.35)');
      sunGrad.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(sunX, sunY, W * 0.09, 0, Math.PI * 2);
      ctx.fill();

      // Drifting clouds
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      const cloudShift = (state.trackTime * 16) % W;
      [0.16, 0.48, 0.78].forEach((ratio, i) => {
        const cx = (W * ratio - cloudShift + W) % W;
        const cy = horizonY * (0.3 + (i % 2) * 0.2);
        ctx.beginPath();
        ctx.arc(cx, cy, W * 0.022, 0, Math.PI * 2);
        ctx.arc(cx + W * 0.019, cy - W * 0.007, W * 0.028, 0, Math.PI * 2);
        ctx.arc(cx + W * 0.04, cy, W * 0.021, 0, Math.PI * 2);
        ctx.fill();
      });

      // Distant misty mountain ridge
      ctx.fillStyle = '#0D9488';
      ctx.beginPath();
      ctx.moveTo(-16, horizonY);
      for (let i = -1; i <= 8; i++) {
        const mx = i * (W * 0.16) + curveOffset * 0.18;
        const peakY = horizonY - horizonY * (0.35 + (Math.abs(i) % 2) * 0.22);
        ctx.lineTo(mx, peakY);
        ctx.lineTo(mx + W * 0.08, horizonY);
      }
      ctx.lineTo(W + 16, horizonY);
      ctx.closePath();
      ctx.fill();

      // Midground pine ridge
      ctx.fillStyle = '#047857';
      for (let i = -2; i < 15; i++) {
        const treeX = i * (W * 0.085) + curveOffset * 0.35;
        const treeH = horizonY * (0.36 + (Math.abs(i) % 3) * 0.11);
        ctx.beginPath();
        ctx.moveTo(treeX, horizonY);
        ctx.lineTo(treeX + W * 0.042, horizonY - treeH);
        ctx.lineTo(treeX + W * 0.085, horizonY);
        ctx.closePath();
        ctx.fill();
      }

      // 3. Meadow grass & perspective 4-lane asphalt track
      const grassGrad = ctx.createLinearGradient(0, horizonY, 0, H);
      grassGrad.addColorStop(0, '#34D399');
      grassGrad.addColorStop(0.55, '#10B981');
      grassGrad.addColorStop(1, '#047857');
      ctx.fillStyle = grassGrad;
      ctx.fillRect(-16, horizonY, W + 32, H - horizonY);

      const projectPoint = (z: number, laneFloat: number) => {
        const clampedZ = Math.max(0, Math.min(1.15, z));
        const perspective = Math.pow(clampedZ, 1.35);
        const y = horizonY + (H - horizonY) * perspective;
        const roadCenterX = W * 0.5 + curveOffset * Math.pow(1 - perspective, 1.6);
        const roadHalfWidth = W * (0.14 + 0.31 * perspective);
        const laneNorm = (laneFloat - 2.5) / 2;
        const x = roadCenterX + laneNorm * roadHalfWidth;
        const scale = 0.34 + 0.66 * perspective;
        return { x, y, roadCenterX, roadHalfWidth, scale };
      };

      const segments = 24;
      for (let s = 0; s < segments; s++) {
        const z1 = s / segments;
        const z2 = (s + 1) / segments;
        const p1 = projectPoint(z1, 2.5);
        const p2 = projectPoint(z2, 2.5);

        const stripePhase = Math.floor(z1 * 12 - state.roadScroll / 60 + 100) % 2 === 0;
        const curbScale = 1.065;

        // Subtle striped grass bands for stronger speed cue
        if (stripePhase) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
          ctx.fillRect(-16, p1.y, W + 32, p2.y - p1.y + 1);
        }

        // Red & white circuit curbs
        ctx.fillStyle = stripePhase ? '#DC2626' : '#F8FAFC';
        ctx.beginPath();
        ctx.moveTo(p1.roadCenterX - p1.roadHalfWidth * curbScale, p1.y);
        ctx.lineTo(p1.roadCenterX + p1.roadHalfWidth * curbScale, p1.y);
        ctx.lineTo(p2.roadCenterX + p2.roadHalfWidth * curbScale, p2.y + 1);
        ctx.lineTo(p2.roadCenterX - p2.roadHalfWidth * curbScale, p2.y + 1);
        ctx.closePath();
        ctx.fill();

        // Asphalt surface
        ctx.fillStyle = stripePhase ? '#293548' : '#334155';
        ctx.beginPath();
        ctx.moveTo(p1.roadCenterX - p1.roadHalfWidth, p1.y);
        ctx.lineTo(p1.roadCenterX + p1.roadHalfWidth, p1.y);
        ctx.lineTo(p2.roadCenterX + p2.roadHalfWidth, p2.y + 1);
        ctx.lineTo(p2.roadCenterX - p2.roadHalfWidth, p2.y + 1);
        ctx.closePath();
        ctx.fill();

        // Targeted lane highlight beam (fixed & completed polygon)
        const targetLane = state.lane;
        const hlLeft1 = projectPoint(z1, targetLane - 0.5).x;
        const hlRight1 = projectPoint(z1, targetLane + 0.5).x;
        const hlLeft2 = projectPoint(z2, targetLane - 0.5).x;
        const hlRight2 = projectPoint(z2, targetLane + 0.5).x;
        ctx.fillStyle =
          state.boostTimer > 0
            ? 'rgba(52, 211, 153, 0.22)'
            : 'rgba(251, 191, 36, 0.14)';
        ctx.beginPath();
        ctx.moveTo(hlLeft1, p1.y);
        ctx.lineTo(hlRight1, p1.y);
        ctx.lineTo(hlRight2, p2.y + 1);
        ctx.lineTo(hlLeft2, p2.y + 1);
        ctx.closePath();
        ctx.fill();

        // Crisp lane dividers between lanes 1-2, 2-3, 3-4
        ctx.strokeStyle = stripePhase
          ? 'rgba(255, 255, 255, 0.88)'
          : 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = Math.max(1.8, 3.6 * p2.scale);
        [1.5, 2.5, 3.5].forEach((dividerLane) => {
          const d1 = projectPoint(z1, dividerLane);
          const d2 = projectPoint(z2, dividerLane);
          ctx.beginPath();
          ctx.moveTo(d1.x, d1.y);
          ctx.lineTo(d2.x, d2.y);
          ctx.stroke();
        });
      }

      // Lane numbers painted on asphalt
      [1, 2, 3, 4].forEach((laneNum) => {
        const markPos = projectPoint(0.75, laneNum);
        const isCurrent = state.lane === laneNum;
        ctx.save();
        ctx.fillStyle = isCurrent
          ? 'rgba(254, 243, 199, 0.96)'
          : 'rgba(255, 255, 255, 0.42)';
        ctx.font = `800 ${Math.max(13, Math.round(22 * markPos.scale * (W / 680)))}px Outfit, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${laneNum}`, markPos.x, markPos.y);
        ctx.restore();
      });

      // Roadside pine trees rushing past
      for (let t = 0; t < 6; t++) {
        const treeZ = (t / 6 + (state.roadScroll / 120) / 6) % 1;
        const leftEdge = projectPoint(treeZ, 0.15);
        const rightEdge = projectPoint(treeZ, 4.85);
        const treeSize = 36 * leftEdge.scale * (W / 680);

        [leftEdge.x, rightEdge.x].forEach((tx) => {
          // Ground shadow
          ctx.fillStyle = 'rgba(6, 78, 59, 0.28)';
          ctx.beginPath();
          ctx.ellipse(tx, leftEdge.y + 2, treeSize * 0.48, treeSize * 0.13, 0, 0, Math.PI * 2);
          ctx.fill();

          // Trunk
          ctx.fillStyle = '#78350F';
          ctx.fillRect(
            tx - treeSize * 0.12,
            leftEdge.y - treeSize * 0.36,
            treeSize * 0.24,
            treeSize * 0.38
          );

          // Layered pine foliage
          ctx.fillStyle = '#065F46';
          ctx.beginPath();
          ctx.moveTo(tx, leftEdge.y - treeSize * 1.15);
          ctx.lineTo(tx - treeSize * 0.54, leftEdge.y - treeSize * 0.3);
          ctx.lineTo(tx + treeSize * 0.54, leftEdge.y - treeSize * 0.3);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = '#059669';
          ctx.beginPath();
          ctx.moveTo(tx, leftEdge.y - treeSize * 1.45);
          ctx.lineTo(tx - treeSize * 0.4, leftEdge.y - treeSize * 0.72);
          ctx.lineTo(tx + treeSize * 0.4, leftEdge.y - treeSize * 0.72);
          ctx.closePath();
          ctx.fill();
        });
      }

      // 4. Track obstacles (logs & boulders)
      state.obstacles.forEach((obs) => {
        if (obs.z < 0.04 || obs.z > 1.05) return;
        const pos = projectPoint(obs.z, obs.lane);
        const obsW = pos.roadHalfWidth * 0.35;
        const obsH = obsW * 0.5;

        ctx.save();
        ctx.translate(pos.x, pos.y);
        if (obs.hit) ctx.globalAlpha = 0.4;

        // Ground shadow
        ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
        ctx.beginPath();
        ctx.ellipse(0, 2, obsW * 0.52, obsH * 0.24, 0, 0, Math.PI * 2);
        ctx.fill();

        if (obs.type === 'log') {
          ctx.fillStyle = '#78350F';
          ctx.beginPath();
          ctx.roundRect(-obsW / 2, -obsH, obsW, obsH, obsH * 0.35);
          ctx.fill();
          ctx.strokeStyle = '#451A03';
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.fillStyle = '#FDE68A';
          ctx.beginPath();
          ctx.arc(obsW / 2 - obsH * 0.42, -obsH / 2, obsH * 0.35, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#92400E';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        } else {
          ctx.fillStyle = '#64748B';
          ctx.beginPath();
          ctx.moveTo(-obsW * 0.46, 0);
          ctx.lineTo(-obsW * 0.32, -obsH * 0.95);
          ctx.lineTo(obsW * 0.14, -obsH * 1.12);
          ctx.lineTo(obsW * 0.48, 0);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 2;
          ctx.stroke();

          // Rock highlight facet
          ctx.fillStyle = 'rgba(226, 232, 240, 0.35)';
          ctx.beginPath();
          ctx.moveTo(-obsW * 0.26, -obsH * 0.85);
          ctx.lineTo(obsW * 0.1, -obsH * 1.0);
          ctx.lineTo(0, -obsH * 0.4);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      });

      // 5. Approaching 4-lane quiz gate gantry
      const gateZ = Math.min(0.92, state.gateZ * 0.92);
      if (gateZ > 0.04) {
        const gateCenter = projectPoint(gateZ, 2.5);
        const gateY = gateCenter.y;
        const gateTotalW = gateCenter.roadHalfWidth * 2;
        const singleGateW = gateTotalW / 4;
        const gateH = Math.max(38, 70 * gateCenter.scale * (W / 680));

        // Left & right gantry pillars
        const pillarW = Math.max(4, 9 * gateCenter.scale);
        ctx.fillStyle = '#064E3B';
        ctx.fillRect(
          gateCenter.roadCenterX - gateCenter.roadHalfWidth - pillarW,
          gateY - gateH - 12 * gateCenter.scale,
          pillarW,
          gateH + 12 * gateCenter.scale
        );
        ctx.fillRect(
          gateCenter.roadCenterX + gateCenter.roadHalfWidth,
          gateY - gateH - 12 * gateCenter.scale,
          pillarW,
          gateH + 12 * gateCenter.scale
        );

        // Top overhead gantry beam
        ctx.fillStyle = '#065F46';
        ctx.fillRect(
          gateCenter.roadCenterX - gateCenter.roadHalfWidth - pillarW,
          gateY - gateH - 12 * gateCenter.scale,
          gateTotalW + pillarW * 2,
          10 * gateCenter.scale
        );

        props.options.forEach((optText, idx) => {
          const laneNum = idx + 1;
          const lanePos = projectPoint(gateZ, laneNum);
          const gx = lanePos.x - singleGateW * 0.46;
          const gw = singleGateW * 0.92;
          const gy = gateY - gateH;

          const isTargeted = state.lane === laneNum;
          const isAnswered = props.selectedLane !== null;
          const isRightOption = props.correctAnswer === laneNum;

          let fillBg = 'rgba(255, 255, 255, 0.95)';
          let borderCol = '#059669';
          let textCol = '#064E3B';

          if (isAnswered) {
            if (isRightOption) {
              fillBg = '#059669';
              borderCol = '#FFFFFF';
              textCol = '#FFFFFF';
            } else if (props.selectedLane === laneNum) {
              fillBg = '#D97706';
              borderCol = '#FFFFFF';
              textCol = '#FFFFFF';
            } else {
              fillBg = 'rgba(30, 41, 59, 0.78)';
              borderCol = '#475569';
              textCol = '#94A3B8';
            }
          } else if (isTargeted) {
            fillBg = '#FEF3C7';
            borderCol = '#D97706';
            textCol = '#78350F';
          }

          ctx.save();
          ctx.fillStyle = fillBg;
          ctx.strokeStyle = borderCol;
          ctx.lineWidth = isTargeted ? 3.5 : 2;
          ctx.beginPath();
          ctx.roundRect(gx, gy, gw, gateH, 8 * gateCenter.scale);
          ctx.fill();
          ctx.stroke();

          const fontSize = Math.max(10, Math.round(14 * gateCenter.scale * (W / 640)));
          ctx.fillStyle = textCol;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = `700 ${Math.max(9, fontSize - 2)}px Outfit, "Noto Sans KR", sans-serif`;
          ctx.fillText(`${laneNum}번`, lanePos.x, gy + gateH * 0.28);

          ctx.font = `800 ${fontSize}px "Noto Sans KR", sans-serif`;
          ctx.fillText(optText, lanePos.x, gy + gateH * 0.68, gw * 0.88);
          ctx.restore();
        });
      }

      // 6. Player racing kart & helmeted driver
      const kartPos = projectPoint(0.89, state.visualLane);
      const kartScale = (W / 800) * (state.boostTimer > 0 ? 1.07 : 1.0);
      const tiltAngle =
        state.stumbleTimer > 0
          ? Math.sin(state.stumbleTimer * 35) * (reducedMotion ? 0.08 : 0.22)
          : (state.lane - state.visualLane) * 0.18;

      ctx.save();
      ctx.translate(kartPos.x, kartPos.y);
      ctx.rotate(tiltAngle);
      ctx.scale(kartScale, kartScale);

      // Ground shadow
      ctx.fillStyle = 'rgba(6, 78, 59, 0.42)';
      ctx.beginPath();
      ctx.ellipse(0, 12, 46, 10, 0, 0, Math.PI * 2);
      ctx.fill();

      // Booster flames when combo >= 1 or answering correctly
      if (state.boostTimer > 0 || props.combo >= 1) {
        const flicker = Math.sin(now * 0.045) * 6;
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.moveTo(-22, 4);
        ctx.lineTo(-14, 24 + flicker);
        ctx.lineTo(-6, 4);
        ctx.moveTo(6, 4);
        ctx.lineTo(14, 24 + flicker);
        ctx.lineTo(22, 4);
        ctx.fill();

        ctx.fillStyle = '#EF4444';
        ctx.beginPath();
        ctx.moveTo(-8, 5);
        ctx.lineTo(0, 29 + flicker);
        ctx.lineTo(8, 5);
        ctx.fill();
      }

      // Rear tires
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.roundRect(-46, -24, 16, 30, 5);
      ctx.roundRect(30, -24, 16, 30, 5);
      ctx.fill();

      // Kart body
      ctx.fillStyle = '#059669';
      ctx.beginPath();
      ctx.roundRect(-34, -36, 68, 34, 12);
      ctx.fill();

      // Center racing stripe
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.moveTo(-12, -36);
      ctx.lineTo(12, -36);
      ctx.lineTo(16, -2);
      ctx.lineTo(-16, -2);
      ctx.closePath();
      ctx.fill();

      // Rear wing spoiler
      ctx.fillStyle = '#10B981';
      ctx.strokeStyle = '#064E3B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-32, -48, 64, 8, 4);
      ctx.fill();
      ctx.stroke();

      // Driver helmet with bear ears
      ctx.fillStyle = '#D97706';
      ctx.beginPath();
      ctx.arc(-16, -70, 7, 0, Math.PI * 2);
      ctx.arc(16, -70, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F59E0B';
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, -56, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Goggles strap
      ctx.fillStyle = '#064E3B';
      ctx.fillRect(-20, -61, 40, 7);

      ctx.restore();

      // 7. Burst particles overlay
      state.particles.forEach((p) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      ctx.restore();

      animationFrameId = window.requestAnimationFrame(renderLoop);
    };

    animationFrameId = window.requestAnimationFrame(renderLoop);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, []);

  // Road-aligned click/tap mapping on the canvas
  const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    if (isAnswerLocked) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    // Map road span (~0.10 to 0.90 of canvas width) to lanes 1..4 cleanly
    const normalizedRoad = (relX - 0.1) / 0.8;
    const laneClicked = Math.min(4, Math.max(1, Math.floor(normalizedRoad * 4) + 1));
    changeLane(laneClicked);
    if (!gameStateRef.current.gateTriggered) {
      gameStateRef.current.gateZ = 1;
      gameStateRef.current.gateTriggered = true;
      onSelectLane(laneClicked);
    }
  };

  const isAnswered = selectedLane !== null;

  return (
    <div
      ref={containerRef}
      className="w-full rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-900 select-none"
    >
      {/* Top live racing HUD strip */}
      <div className="bg-emerald-950 text-white px-4 py-2 flex items-center justify-between gap-3 text-xs sm:text-sm">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="font-display font-bold text-amber-300 tabular-nums whitespace-nowrap shrink-0">
            {activeLane}번 차선
          </span>
          <span className="text-emerald-700" aria-hidden="true">
            /
          </span>
          <span
            className={`font-medium truncate ${
              obstacleNotice ? 'text-amber-300 font-bold' : 'text-emerald-100/90'
            }`}
          >
            {obstacleNotice || '통나무·바위 장애물을 피해 정답 게이트를 통과하세요.'}
          </span>
        </div>

        <button
          type="button"
          disabled={isAnswerLocked}
          onClick={() => setIsPausedForRead((prev) => !prev)}
          className="px-3 py-1 rounded-lg bg-emerald-900 hover:bg-emerald-800 text-emerald-100 font-semibold text-xs border border-emerald-700/80 transition-colors disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isPausedForRead ? '주행 재개' : '잠시 정지'}
        </button>
      </div>

      {/* 60fps 3D perspective forest circuit canvas */}
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        className="w-full block cursor-pointer"
        aria-label="숲속 상식 레이싱 트랙 화면"
      />

      {/* Synchronized 4-lane gate option strip (immediately readable from second 0) */}
      <div className="bg-slate-900/95 px-3 pt-3 pb-2 border-t border-slate-800">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {options.map((optText, idx) => {
            const laneNum = idx + 1;
            const isTargeted = activeLane === laneNum;
            const isRight = correctAnswer === laneNum;
            const isPicked = selectedLane === laneNum;

            let cardStyle =
              'bg-slate-800/90 border-slate-700 text-slate-100 hover:border-emerald-400 hover:bg-slate-800';
            let numStyle = 'text-emerald-300';
            let statusLabel: string | null = null;

            if (isAnswered) {
              if (isRight) {
                cardStyle = 'bg-emerald-600 border-emerald-400 text-white';
                numStyle = 'text-emerald-100';
                statusLabel = '정답';
              } else if (isPicked) {
                cardStyle = 'bg-amber-600 border-amber-400 text-white';
                numStyle = 'text-amber-100';
                statusLabel = '오답';
              } else {
                cardStyle = 'bg-slate-800/40 border-slate-800 text-slate-500';
                numStyle = 'text-slate-600';
              }
            } else if (isTargeted) {
              cardStyle = 'bg-amber-500/20 border-amber-400 text-amber-100';
              numStyle = 'text-amber-300';
            }

            return (
              <button
                key={laneNum}
                type="button"
                disabled={isAnswerLocked}
                onClick={() => triggerGateNow(laneNum)}
                className={`min-h-[52px] px-3 py-2 rounded-xl border text-left transition-colors duration-150 flex flex-col justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${cardStyle} ${
                  isAnswerLocked ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-[11px] font-bold mb-0.5">
                  <span className={`font-display tabular-nums ${numStyle}`}>
                    {laneNum}번 게이트
                  </span>
                  {statusLabel && (
                    <span className="font-extrabold text-white">{statusLabel}</span>
                  )}
                </div>
                <span className="text-sm font-bold leading-tight truncate">
                  {optText}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom steering & booster pad */}
      <div className="bg-slate-900 px-3 pb-3 pt-1 flex items-center justify-between gap-2">
        <button
          type="button"
          disabled={isAnswerLocked}
          onClick={() => changeLane(activeLane - 1)}
          className="flex-1 min-h-[44px] px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 active:bg-emerald-700 text-slate-100 font-bold text-xs sm:text-sm transition-colors disabled:opacity-45 cursor-pointer whitespace-nowrap"
        >
          ← 왼쪽 회피
        </button>

        <button
          type="button"
          disabled={isAnswerLocked}
          onClick={() => triggerGateNow(activeLane)}
          className="flex-[1.4] min-h-[44px] px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-slate-950 font-extrabold text-xs sm:text-sm transition-colors disabled:opacity-45 cursor-pointer whitespace-nowrap"
        >
          {activeLane}번 게이트 부스터 돌파
        </button>

        <button
          type="button"
          disabled={isAnswerLocked}
          onClick={() => changeLane(activeLane + 1)}
          className="flex-1 min-h-[44px] px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 active:bg-emerald-700 text-slate-100 font-bold text-xs sm:text-sm transition-colors disabled:opacity-45 cursor-pointer whitespace-nowrap"
        >
          오른쪽 회피 →
        </button>
      </div>
    </div>
  );
}
