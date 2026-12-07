import React, { useState, useEffect, useRef } from 'react';
import { evaluateExpression } from '../utils/mathEngine';

interface InteractiveGraphProps {
  expr: string;
  target: number | 'Infinity' | '-Infinity';
  hSlider: number; // 0.001 to 1.0
  onHSliderChange: (val: number) => void;
}

export const InteractiveGraph: React.FC<InteractiveGraphProps> = ({
  expr,
  target,
  hSlider,
  onHSliderChange,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const lastMousePos = useRef({ x: 0, y: 0 });

  const a = typeof target === 'number' ? target : 0;
  const isAtInfinity = target === 'Infinity' || target === '-Infinity';

  // Reset view when target or expr changes
  useEffect(() => {
    setPanOffset({ x: 0, y: 0 });
    setZoom(1);
  }, [expr, target]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    // Viewport mapping configuration
    const centerX = width / 2 + panOffset.x;
    const centerY = height / 2 + panOffset.y;
    const scale = (Math.min(width, height) / 8) * zoom;

    // Coordinate conversion helpers
    const toScreenX = (x: number) => centerX + x * scale;
    const toScreenY = (y: number) => centerY - y * scale;
    const toMathX = (px: number) => (px - centerX) / scale;
    const toMathY = (py: number) => (centerY - py) / scale;

    // 1. Draw Grid Lines & Axes
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;

    // Determine grid step
    let gridStep = 1;
    if (scale < 30) gridStep = 5;
    if (scale > 150) gridStep = 0.5;

    const minXMath = toMathX(0);
    const maxXMath = toMathX(width);
    const minYMath = toMathY(height);
    const maxYMath = toMathY(0);

    // Vertical grid lines
    const startXGrid = Math.floor(minXMath / gridStep) * gridStep;
    for (let x = startXGrid; x <= maxXMath; x += gridStep) {
      const sx = toScreenX(x);
      ctx.beginPath();
      ctx.moveTo(sx, 0);
      ctx.lineTo(sx, height);
      ctx.stroke();

      // Axis labels
      if (Math.abs(x) > 0.0001) {
        ctx.fillStyle = '#64748b';
        ctx.font = '10px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(x.toFixed(x < 1 ? 1 : 0), sx, Math.min(Math.max(centerY + 12, 15), height - 5));
      }
    }

    // Horizontal grid lines
    const startYGrid = Math.floor(minYMath / gridStep) * gridStep;
    for (let y = startYGrid; y <= maxYMath; y += gridStep) {
      const sy = toScreenY(y);
      ctx.beginPath();
      ctx.moveTo(0, sy);
      ctx.lineTo(width, sy);
      ctx.stroke();

      if (Math.abs(y) > 0.0001) {
        ctx.fillStyle = '#64748b';
        ctx.font = '10px Inter, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(y.toFixed(y < 1 ? 1 : 0), Math.min(Math.max(centerX - 8, 25), width - 5), sy + 3);
      }
    }

    // Main Axes (X and Y)
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    // X Axis
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.stroke();
    // Y Axis
    ctx.beginPath();
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, height);
    ctx.stroke();

    // 2. Plot Function Curve
    ctx.strokeStyle = '#6366f1'; // Indigo-500
    ctx.lineWidth = 2.5;
    ctx.beginPath();

    let isDrawing = false;
    const stepPx = 2; // draw every 2 pixels for smooth curve

    for (let px = 0; px <= width; px += stepPx) {
      const xVal = toMathX(px);
      const yVal = evaluateExpression(expr, xVal);

      if (typeof yVal === 'number' && !isNaN(yVal) && isFinite(yVal)) {
        const py = toScreenY(yVal);
        // Clip if excessively out of bounds
        if (py >= -height && py <= height * 2) {
          if (!isDrawing) {
            ctx.moveTo(px, py);
            isDrawing = true;
          } else {
            ctx.lineTo(px, py);
          }
        } else {
          isDrawing = false;
        }
      } else {
        isDrawing = false;
      }
    }
    ctx.stroke();

    // 3. Highlight Target Point x = a (if finite)
    if (!isAtInfinity && typeof target === 'number') {
      // Draw vertical dashed guideline at x = a
      ctx.strokeStyle = '#cbd5e1';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(toScreenX(a), 0);
      ctx.lineTo(toScreenX(a), height);
      ctx.stroke();
      ctx.setLineDash([]); // reset dash

      const fA = evaluateExpression(expr, a);
      const limitValAtA = evaluateExpression(expr, a + 0.0001); // approximate limit

      // Draw Approach Points based on hSlider
      const h = hSlider;
      const leftX = a - h;
      const rightX = a + h;
      const leftY = evaluateExpression(expr, leftX);
      const rightY = evaluateExpression(expr, rightX);

      // Left approach point (Amber / Coral)
      if (typeof leftY === 'number' && !isNaN(leftY) && isFinite(leftY)) {
        ctx.fillStyle = '#f59e0b'; // Amber-500
        ctx.beginPath();
        ctx.arc(toScreenX(leftX), toScreenY(leftY), 6, 0, 2 * Math.PI);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Right approach point (Teal / Blue)
      if (typeof rightY === 'number' && !isNaN(rightY) && isFinite(rightY)) {
        ctx.fillStyle = '#06b6d4'; // Cyan-500
        ctx.beginPath();
        ctx.arc(toScreenX(rightX), toScreenY(rightY), 6, 0, 2 * Math.PI);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Discontinuity hole / filled dot at x = a
      if (typeof limitValAtA === 'number' && !isNaN(limitValAtA) && isFinite(limitValAtA)) {
        const holeScreenX = toScreenX(a);
        const holeScreenY = toScreenY(limitValAtA);

        if (isNaN(fA as number) || fA !== limitValAtA) {
          // Hollow open circle for removable discontinuity
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(holeScreenX, holeScreenY, 7, 0, 2 * Math.PI);
          ctx.fill();
          ctx.strokeStyle = '#6366f1';
          ctx.lineWidth = 2.5;
          ctx.stroke();
        } else {
          // Solid filled dot for continuous point
          ctx.fillStyle = '#10b981'; // Emerald-500
          ctx.beginPath();
          ctx.arc(holeScreenX, holeScreenY, 6, 0, 2 * Math.PI);
          ctx.fill();
        }

        // If f(a) is defined differently elsewhere
        if (typeof fA === 'number' && !isNaN(fA) && isFinite(fA) && fA !== limitValAtA) {
          ctx.fillStyle = '#ef4444'; // Red-500 for separate f(a)
          ctx.beginPath();
          ctx.arc(toScreenX(a), toScreenY(fA), 5, 0, 2 * Math.PI);
          ctx.fill();
        }
      }
    }
  }, [expr, target, hSlider, panOffset, zoom]);

  // Mouse pan & zoom handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    lastMousePos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - lastMousePos.current.x;
    const dy = e.clientY - lastMousePos.current.y;
    lastMousePos.current = { x: e.clientX, y: e.clientY };
    setPanOffset(prev => ({ x: prev.x + dx, y: prev.y + dy }));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const zoomFactor = e.deltaY < 0 ? 1.15 : 0.85;
    setZoom(prev => Math.min(Math.max(prev * zoomFactor, 0.2), 10));
  };

  return (
    <div className="relative w-full flex flex-col bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      {/* Graph Toolbar */}
      <div className="flex flex-wrap items-center justify-between px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
        <div className="flex items-center space-x-3">
          <span className="font-semibold text-slate-900 dark:text-white">Interactive Grapher</span>
          <span className="hidden sm:inline">• Pan (Drag) & Zoom (Scroll)</span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => { setPanOffset({ x: 0, y: 0 }); setZoom(1); }}
            className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
          >
            Reset View
          </button>
          <div className="flex items-center space-x-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md px-2 py-1">
            <span>Zoom: {zoom.toFixed(1)}x</span>
          </div>
        </div>
      </div>

      {/* Canvas Viewport */}
      <div className="relative w-full h-[360px] sm:h-[420px] cursor-crosshair">
        <canvas
          ref={canvasRef}
          width={700}
          height={420}
          className="w-full h-full object-cover"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
        />

        {/* Legend Overlay */}
        <div className="absolute top-3 left-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 shadow-sm text-xs space-y-1.5 pointer-events-none">
          <div className="font-semibold text-slate-800 dark:text-slate-200">Curve Legend</div>
          <div className="flex items-center space-x-2">
            <span className="w-3 h-0.5 bg-indigo-500 inline-block"></span>
            <span className="text-slate-600 dark:text-slate-400">f(x) Curve</span>
          </div>
          {!isAtInfinity && (
            <>
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span>
                <span className="text-slate-600 dark:text-slate-400">Left approach (a - h)</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 inline-block"></span>
                <span className="text-slate-600 dark:text-slate-400">Right approach (a + h)</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full border-2 border-indigo-500 bg-white inline-block"></span>
                <span className="text-slate-600 dark:text-slate-400">Limit Point (Hole/Value)</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Approach Slider Toolbar (if finite target) */}
      {!isAtInfinity && (
        <div className="p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-slate-900 dark:text-white">Approach Distance ($\delta$-Tracer):</span>
              <span className="font-mono bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 px-2 py-0.5 rounded border border-indigo-200 dark:border-indigo-800">
                h = {hSlider.toFixed(4)}
              </span>
            </div>
            <div className="flex items-center space-x-3 text-slate-500">
              <span className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-amber-500 inline-block"></span>
                <span>x = {(a - hSlider).toFixed(4)}</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-cyan-500 inline-block"></span>
                <span>x = {(a + hSlider).toFixed(4)}</span>
              </span>
            </div>
          </div>
          <input
            type="range"
            min="0.001"
            max="1.0"
            step="0.001"
            value={hSlider}
            onChange={(e) => onHSliderChange(parseFloat(e.target.value))}
            className="w-full accent-indigo-600 cursor-pointer h-2 bg-slate-200 dark:bg-slate-700 rounded-lg"
          />
          <div className="flex justify-between text-[11px] text-slate-400 font-mono">
            <span>h = 0.001 (Very Close)</span>
            <span>h = 0.5</span>
            <span>h = 1.0 (Far)</span>
          </div>
        </div>
      )}
    </div>
  );
};
