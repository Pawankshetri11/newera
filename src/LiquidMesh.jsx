import React, { useEffect, useRef } from 'react';

/**
 * LiquidTradingBackground
 * Subtle Financial Trading Background:
 * - Japanese Candlesticks in muted, low-opacity Red (bearish) & Green (bullish)
 * - Delicate financial coordinates (+), market deltas (▲/▼), and currency marks
 * - Organic, calm liquid wave motion with gentle hover physics
 */
export default function LiquidMesh({ theme = 'blue' }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId;
    let width = 0;
    let height = 0;
    let points = [];
    let cols = 0;
    let rows = 0;
    const spacing = 36;

    // Very low color, soft muted trading palette
    const colors = {
      // Bullish items: soft muted financial green (very low color)
      up: {
        idle: 'rgba(46, 204, 113, 0.14)',
        active: 'rgba(46, 204, 113, 0.40)',
        glow: 'rgba(46, 204, 113, 0.16)'
      },
      // Bearish items: soft muted financial red (very low color)
      down: {
        idle: 'rgba(239, 68, 68, 0.14)',
        active: 'rgba(239, 68, 68, 0.40)',
        glow: 'rgba(239, 68, 68, 0.16)'
      },
      // Coordinate ticks & symbols: subtle low-contrast slate
      neutral: {
        idle: 'rgba(148, 163, 184, 0.10)',
        active: 'rgba(203, 213, 225, 0.30)',
        glow: 'rgba(203, 213, 225, 0.12)'
      },
      hoverGlow: 'rgba(148, 163, 184, 0.02)'
    };

    // Smooth mouse tracking
    const mouse = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      vx: 0,
      vy: 0,
      isHovered: false,
      hoverTransition: 0,
      radius: 135
    };

    // Trading glyph types
    const ITEM_TYPES = [
      'crosshair',    // + Chart grid coordinate crosshair
      'crosshair',    // +
      'candle-up',    // ⯅ Green Bullish Japanese Candlestick
      'candle-down',  // ⯆ Red Bearish Japanese Candlestick
      'arrow-up',     // ▲ Green Uptrend delta
      'arrow-down',   // ▼ Red Downtrend delta
      'dollar',       // $
      'euro',         // €
      'bitcoin',      // ₿
      'percent',      // %
      'dot',          // · Micro anchor dot
      'dot',          // ·
    ];

    // Deterministic distribution
    const getTypeForPos = (r, c) => {
      const hash = Math.abs(Math.sin(r * 12.9898 + c * 78.233) * 43758.5453);
      const idx = Math.floor(hash) % ITEM_TYPES.length;
      return ITEM_TYPES[idx];
    };

    // Initialize/rebuild grid
    const initGrid = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      cols = Math.ceil(width / spacing) + 2;
      rows = Math.ceil(height / spacing) + 2;

      points = [];
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const originX = offsetX + c * spacing;
          const originY = offsetY + r * spacing;
          const type = getTypeForPos(r, c);
          points.push({
            originX,
            originY,
            x: originX,
            y: originY,
            vx: 0,
            vy: 0,
            type,
            glow: 0
          });
        }
      }
    };

    initGrid();

    const resizeObserver = new ResizeObserver(() => {
      initGrid();
    });
    resizeObserver.observe(container);

    const heroEl = container.closest('.hero') || container.parentElement || container;

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const currentX = e.clientX - rect.left;
      const currentY = e.clientY - rect.top;

      mouse.vx = currentX - mouse.targetX;
      mouse.vy = currentY - mouse.targetY;
      mouse.targetX = currentX;
      mouse.targetY = currentY;
      mouse.isHovered = true;
    };

    const handlePointerEnter = (e) => {
      handlePointerMove(e);
      mouse.x = mouse.targetX;
      mouse.y = mouse.targetY;
      mouse.isHovered = true;
    };

    const handlePointerLeave = () => {
      mouse.isHovered = false;
    };

    heroEl.addEventListener('pointermove', handlePointerMove, { passive: true });
    heroEl.addEventListener('pointerenter', handlePointerEnter, { passive: true });
    heroEl.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    let time = 0;

    // Drawing helper for individual trading items
    const drawTradingItem = (p) => {
      const g = p.glow;
      const isHovered = g > 0.05;

      // Up = Green, Down = Red, Others = Neutral (All very low, muted color)
      let pal = colors.neutral;
      if (p.type === 'candle-up' || p.type === 'arrow-up') {
        pal = colors.up;
      } else if (p.type === 'candle-down' || p.type === 'arrow-down') {
        pal = colors.down;
      }

      const color = isHovered ? pal.active : pal.idle;
      const scale = isHovered ? (1.0 + g * 0.25) : 1.0;

      ctx.save();
      ctx.translate(p.x, p.y);
      if (scale !== 1.0) ctx.scale(scale, scale);

      ctx.strokeStyle = color;
      ctx.fillStyle = color;

      switch (p.type) {
        // 1. Japanese Candlestick Bullish (Green, subtle low color)
        case 'candle-up': {
          ctx.lineWidth = 1;
          // Upper & lower wick
          ctx.beginPath();
          ctx.moveTo(0, -6);
          ctx.lineTo(0, 6);
          ctx.stroke();
          // Candlestick body
          ctx.fillRect(-2, -3.5, 4, 7);
          break;
        }

        // 2. Japanese Candlestick Bearish (Red, subtle low color)
        case 'candle-down': {
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(0, -6);
          ctx.lineTo(0, 6);
          ctx.stroke();
          ctx.fillRect(-2, -3, 4, 6);
          break;
        }

        // 3. Market Uptrend Delta Arrow (▲ Green)
        case 'arrow-up': {
          ctx.beginPath();
          ctx.moveTo(0, -4.5);
          ctx.lineTo(3.5, 2.5);
          ctx.lineTo(-3.5, 2.5);
          ctx.closePath();
          ctx.fill();
          break;
        }

        // 4. Market Downtrend Delta Arrow (▼ Red)
        case 'arrow-down': {
          ctx.beginPath();
          ctx.moveTo(0, 4.5);
          ctx.lineTo(3.5, -2.5);
          ctx.lineTo(-3.5, -2.5);
          ctx.closePath();
          ctx.fill();
          break;
        }

        // 5. Financial Chart Coordinate Crosshair (+)
        case 'crosshair': {
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(-3, 0);
          ctx.lineTo(3, 0);
          ctx.moveTo(0, -3);
          ctx.lineTo(0, 3);
          ctx.stroke();
          break;
        }

        // 6. Currency / Metric Glyphs
        case 'dollar':
        case 'euro':
        case 'bitcoin':
        case 'percent': {
          const char = p.type === 'dollar' ? '$' : p.type === 'euro' ? '€' : p.type === 'bitcoin' ? '₿' : '%';
          ctx.font = `500 8.5px 'Plus Jakarta Sans', system-ui, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(char, 0, 0.5);
          break;
        }

        // 7. Micro coordinate anchor dot
        case 'dot':
        default: {
          ctx.beginPath();
          ctx.arc(0, 0, isHovered ? 1.3 : 0.95, 0, Math.PI * 2);
          ctx.fill();
          break;
        }
      }

      ctx.restore();
    };

    const render = () => {
      time += 0.02;

      // Smooth mouse interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.15;
      mouse.y += (mouse.targetY - mouse.y) * 0.15;
      mouse.vx *= 0.8;
      mouse.vy *= 0.8;

      if (mouse.isHovered) {
        mouse.hoverTransition += (1 - mouse.hoverTransition) * 0.06;
      } else {
        mouse.hoverTransition += (0 - mouse.hoverTransition) * 0.04;
      }

      ctx.clearRect(0, 0, width, height);

      // Very soft, barely noticeable ambient cursor vignette
      if (mouse.hoverTransition > 0.02 && mouse.x > -50 && mouse.x < width + 50) {
        const glowRad = mouse.radius * 1.05;
        const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, glowRad);
        grad.addColorStop(0, colors.hoverGlow);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, glowRad, 0, Math.PI * 2);
        ctx.fill();
      }

      const hoverRad = mouse.radius;

      // Update positions with liquid physics & draw trading items
      for (let i = 0; i < points.length; i++) {
        const p = points[i];

        // 1. Gentle undulating fluid ambient drift
        const wave1 = Math.sin(p.originX * 0.005 + time + p.originY * 0.004) * 1.5;
        const wave2 = Math.cos(p.originX * 0.004 - p.originY * 0.005 + time * 0.8) * 1.2;
        let targetX = p.originX + wave1;
        let targetY = p.originY + wave2;

        // 2. Liquid mouse hover displacement
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < hoverRad && mouse.hoverTransition > 0.01) {
          const factor = (1 - dist / hoverRad) * mouse.hoverTransition;

          const push = factor * factor * 10;
          const angle = Math.atan2(dy, dx);

          targetX += Math.cos(angle) * push;
          targetY += Math.sin(angle) * push;

          targetX += mouse.vx * factor * 0.12;
          targetY += mouse.vy * factor * 0.12;

          p.glow += (factor - p.glow) * 0.18;
        } else {
          p.glow += (0 - p.glow) * 0.06;
        }

        // Spring damping
        const ax = (targetX - p.x) * 0.12;
        const ay = (targetY - p.y) * 0.12;
        p.vx = (p.vx + ax) * 0.82;
        p.vy = (p.vy + ay) * 0.82;
        p.x += p.vx;
        p.y += p.vy;

        // 3. Render trading item
        drawTradingItem(p);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      heroEl.removeEventListener('pointermove', handlePointerMove);
      heroEl.removeEventListener('pointerenter', handlePointerEnter);
      heroEl.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [theme]);

  return (
    <div
      ref={containerRef}
      className="hero-liquid-mesh"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} />
    </div>
  );
}
