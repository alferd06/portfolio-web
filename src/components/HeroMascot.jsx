'use client';

import { useEffect, useRef } from 'react';

const CONFIG = {
  // Paths relative to /public (all PNGs loaded before animation starts)
  assets: {
    walk1: '/mascot/walk-1.webp',
    walk2: '/mascot/walk-2.webp',
    waveA: '/mascot/wave-a.webp', // hand raised high
    waveB: '/mascot/wave-b.webp', // hand raised, forearm only
    idle: '/mascot/idle.webp', // arms crossed, final resting pose
    // Optional: peek: '/mascot/peek.png',
  },

  // Walking physics & timing
  walkSpeedPxPerSec: 240, // Base speed at speedRefWidthPx
  speedRefWidthPx: 1280, // Container width corresponding to 1.0x speed
  minSpeedScale: 0.6, // Lower speed clamp for narrow viewports
  maxSpeedScale: 1.3, // Upper speed clamp for ultrawide viewports
  walkFrameMs: 220, // Alternating interval for walk-1 / walk-2
  walkBobAmplitudePx: 4, // Peak upward bob per step

  // Waving & idle motion
  waveFrameMs: 300, // Alternating interval for wave-a / wave-b
  waveDurationMs: 3000, // Total wave duration before settling into the idle pose
  idleBreathAmount: 0.012, // Subtle vertical scale (1.2%) anchored at the feet
  idleBreathPeriodMs: 3200, // Full breathing cycle

  // Sizing & positioning
  heightRatio: 0.92, // Fraction of the strip height (sprite is cropped tight)
  maxSpriteHeightPx: 420, // Hard cap for sprite height in CSS pixels
  contentMaxWidthPx: 1152, // Same as Tailwind max-w-6xl used by the hero content
  desktopMinWidthPx: 1024, // From this width the mascot stops at the content's right edge
  stageCenterRatio: 0.79, // Desktop: mascot centre as a fraction of the content width (right column of a 7/5 split)
  shadowAlpha: 0.12, // Soft ground shadow under the feet (0 disables)
  bottomOffsetPx: 10, // Resting clearance above bottom edge (room for the shadow)
  entryOffsetPx: 0, // Extra distance past right edge when entering

  // Frame clamping
  maxDeltaMs: 50, // Caps dt after tab switches or frame stalls
};

// align: 'right' = stands in the right column on desktop, centered on smaller screens; 'center' = always centered.
// Vertical position and height come from className (see Hero.jsx).
export default function HeroMascot({ className = 'bottom-0 h-56 md:h-64', align = 'right' }) {
  const alignRef = useRef(align);
  alignRef.current = align;

  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const hitboxRef = useRef(null);
  const replayWaveRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const hitbox = hitboxRef.current;
    if (!container || !canvas || !hitbox) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;
    let ready = false;
    let rafId = null;
    let lastTimestamp = null;

    // State machine: "walk" | "wave" | "idle"
    let state = 'walk';
    let stateElapsedMs = 0;
    let posX = 0;
    let hasInitializedX = false;

    const metrics = {
      width: 0,
      height: 0,
      dpr: 1,
      aspect: 0,
      spriteW: 0,
      spriteH: 0,
      targetX: 0,
    };

    const images = {};
    const createdImages = [];

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = mediaQuery.matches;
    let isTabVisible = document.visibilityState !== 'hidden';
    let isInView = typeof IntersectionObserver === 'undefined';

    const shouldAnimate = () =>
      ready && !reducedMotion && isInView && isTabVisible;

    const syncHitbox = (x, y, width, height, interactive) => {
      hitbox.style.width = `${width}px`;
      hitbox.style.height = `${height}px`;
      hitbox.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      hitbox.style.pointerEvents = interactive ? 'auto' : 'none';
      hitbox.style.visibility = interactive ? 'visible' : 'hidden';
      hitbox.tabIndex = interactive ? 0 : -1;
    };

    const getFrameData = () => {
      if (reducedMotion) {
        return { img: images.idle, offsetY: 0, scaleY: 1 };
      }

      if (state === 'walk') {
        const idx = Math.floor(stateElapsedMs / CONFIG.walkFrameMs) % 2;
        const img = idx === 0 ? images.walk1 : images.walk2;
        const offsetY =
          -Math.abs(Math.sin((stateElapsedMs / CONFIG.walkFrameMs) * Math.PI)) *
          CONFIG.walkBobAmplitudePx;
        return { img, offsetY, scaleY: 1 };
      }

      if (state === 'wave') {
        const idx = Math.floor(stateElapsedMs / CONFIG.waveFrameMs) % 2;
        return {
          img: idx === 0 ? images.waveA : images.waveB,
          offsetY: 0,
          scaleY: 1,
        };
      }

      // "idle": arms crossed, breathing (scaled from the feet so they stay planted)
      const phase = (stateElapsedMs / CONFIG.idleBreathPeriodMs) * Math.PI * 2;
      return {
        img: images.idle,
        offsetY: 0,
        scaleY: 1 + Math.sin(phase) * CONFIG.idleBreathAmount,
      };
    };

    const render = () => {
      if (!ready || metrics.width === 0 || metrics.height === 0) return;

      const { img, offsetY, scaleY } = getFrameData();
      if (!img) return;

      const drawW = metrics.spriteH * (img.naturalWidth / img.naturalHeight);
      const drawH = metrics.spriteH * scaleY;
      const drawX = posX + (metrics.spriteW - drawW) / 2;
      const drawY = metrics.height - drawH - CONFIG.bottomOffsetPx + offsetY;

      ctx.clearRect(0, 0, metrics.width, metrics.height);

      if (CONFIG.shadowAlpha > 0) {
        ctx.save();
        ctx.fillStyle = `rgba(15, 23, 42, ${CONFIG.shadowAlpha})`;
        ctx.beginPath();
        ctx.ellipse(
          drawX + drawW / 2,
          metrics.height - CONFIG.bottomOffsetPx,
          drawW * 0.3,
          metrics.spriteH * 0.018,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.restore();
      }

      ctx.drawImage(img, drawX, drawY, drawW, drawH);

      const isInteractive = !reducedMotion && state !== 'walk';
      syncHitbox(drawX, drawY, drawW, drawH, isInteractive);
    };

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const dpr = window.devicePixelRatio || 1;

      if (width === 0 || height === 0) return;

      const backingW = Math.round(width * dpr);
      const backingH = Math.round(height * dpr);
      if (canvas.width !== backingW || canvas.height !== backingH) {
        canvas.width = backingW;
        canvas.height = backingH;
      }

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      metrics.width = width;
      metrics.height = height;
      metrics.dpr = dpr;

      if (metrics.aspect > 0) {
        metrics.spriteH = Math.min(
          height * CONFIG.heightRatio,
          CONFIG.maxSpriteHeightPx
        );
        metrics.spriteW = metrics.spriteH * metrics.aspect;
        if (alignRef.current === 'right' && width >= CONFIG.desktopMinWidthPx) {
          const contentW = Math.min(width, CONFIG.contentMaxWidthPx);
          const contentLeft = (width - contentW) / 2;
          metrics.targetX = Math.max(
            0,
            contentLeft + contentW * CONFIG.stageCenterRatio - metrics.spriteW / 2
          );
        } else {
          metrics.targetX = Math.max(0, (width - metrics.spriteW) / 2);
        }

        if (reducedMotion) {
          state = 'idle';
          stateElapsedMs = 0;
          posX = metrics.targetX;
        } else if (state === 'walk' && !hasInitializedX) {
          posX = width + CONFIG.entryOffsetPx;
          hasInitializedX = true;
        } else if (state !== 'walk') {
          posX = metrics.targetX;
        } else {
          posX = Math.min(posX, width + CONFIG.entryOffsetPx);
          if (posX <= metrics.targetX) {
            posX = metrics.targetX;
            state = 'wave';
            stateElapsedMs = 0;
          }
        }
      }

      render();
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTimestamp = null;
    };

    const tick = (timestamp) => {
      if (cancelled || !shouldAnimate()) {
        stopLoop();
        return;
      }

      const currentDpr = window.devicePixelRatio || 1;
      if (currentDpr !== metrics.dpr) {
        updateSize();
      }

      if (lastTimestamp === null) {
        lastTimestamp = timestamp;
        render();
        rafId = requestAnimationFrame(tick);
        return;
      }

      const dtMs = Math.min(
        Math.max(0, timestamp - lastTimestamp),
        CONFIG.maxDeltaMs
      );
      lastTimestamp = timestamp;
      stateElapsedMs += dtMs;

      if (state === 'walk') {
        const rawScale = metrics.width / CONFIG.speedRefWidthPx;
        const speedScale = Math.min(
          Math.max(rawScale, CONFIG.minSpeedScale),
          CONFIG.maxSpeedScale
        );
        posX -= CONFIG.walkSpeedPxPerSec * speedScale * (dtMs / 1000);

        if (posX <= metrics.targetX) {
          posX = metrics.targetX;
          state = 'wave';
          stateElapsedMs = 0;
        }
      } else if (state === 'wave') {
        if (stateElapsedMs >= CONFIG.waveDurationMs) {
          state = 'idle';
          stateElapsedMs = 0;
        }
      }

      render();
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId !== null || !shouldAnimate()) return;
      lastTimestamp = null;
      rafId = requestAnimationFrame(tick);
    };

    replayWaveRef.current = () => {
      if (!ready || reducedMotion || state === 'walk') return;
      posX = metrics.targetX;
      state = 'wave';
      stateElapsedMs = 0;
      render();
      startLoop();
    };

    const handleVisibilityChange = () => {
      isTabVisible = document.visibilityState !== 'hidden';
      if (shouldAnimate()) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    const handleMotionChange = (event) => {
      reducedMotion = event.matches;
      if (reducedMotion) {
        stopLoop();
        state = 'idle';
        stateElapsedMs = 0;
        posX = metrics.targetX;
        render();
      } else if (ready) {
        state = 'idle';
        stateElapsedMs = 0;
        posX = metrics.targetX;
        render();
        startLoop();
      }
    };

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    let intersectionObserver = null;
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isInView = Boolean(entry?.isIntersecting);
          if (shouldAnimate()) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0.4 }
      );
      intersectionObserver.observe(container);
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);
    mediaQuery.addEventListener('change', handleMotionChange);

    const loadImage = (src) =>
      new Promise((resolve, reject) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error(`Failed to load ${src}`));
        img.src = src;
        createdImages.push(img);
      });

    const assetEntries = Object.entries(CONFIG.assets);
    Promise.all(
      assetEntries.map(([key, src]) =>
        loadImage(src).then((img) => [key, img])
      )
    )
      .then((loaded) => {
        if (cancelled) return;
        for (const [key, img] of loaded) {
          images[key] = img;
        }
        metrics.aspect = images.idle.naturalWidth / images.idle.naturalHeight;
        ready = true;

        if (reducedMotion) {
          state = 'idle';
        }
        updateSize();
        startLoop();
      })
      .catch((error) => {
        if (!cancelled) {
          console.warn('[HeroMascot] Preload failed:', error.message);
        }
      });

    return () => {
      cancelled = true;
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      mediaQuery.removeEventListener('change', handleMotionChange);
      replayWaveRef.current = null;
      for (const img of createdImages) {
        img.onload = null;
        img.onerror = null;
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          bottom: 0,
          width: '100%',
          height: '100%',
          display: 'block',
          pointerEvents: 'none',
        }}
      />
      <button
        ref={hitboxRef}
        type="button"
        aria-label="Replay mascot wave animation"
        onClick={() => replayWaveRef.current?.()}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          margin: 0,
          padding: 0,
          border: 'none',
          background: 'transparent',
          cursor: 'pointer',
          pointerEvents: 'none',
          visibility: 'hidden',
          WebkitTapHighlightColor: 'transparent',
        }}
      />
    </div>
  );
}