import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Paper, Box, useTheme } from '@mui/material';
import type { EquationConfig, GraphViewport, Point2D } from '../types';
import { renderGraph, canvasToWorld } from '../utils/canvasRenderer';

interface GraphCanvasProps {
  equations: EquationConfig[];
  viewport: GraphViewport;
  onViewportChange: (viewport: Partial<GraphViewport>) => void;
  hoverPoint: Point2D | null;
  onHoverPointChange: (pt: Point2D | null) => void;
}

export const GraphCanvas: React.FC<GraphCanvasProps> = ({
  equations,
  viewport,
  onViewportChange,
  hoverPoint,
  onHoverPointChange,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === 'dark';

  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);

  // Redraw Graph Canvas whenever state updates
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    renderGraph({
      ctx,
      width: canvas.width,
      height: canvas.height,
      viewport,
      equations,
      hoverPoint,
      isDarkMode,
    });
  }, [viewport, equations, hoverPoint, isDarkMode]);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current && canvasRef.current) {
        const { clientWidth } = containerRef.current;
        const targetHeight = Math.min(Math.max(clientWidth * 0.55, 280), 550);

        canvasRef.current.width = clientWidth;
        canvasRef.current.height = targetHeight;
        draw();
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [draw]);

  useEffect(() => {
    draw();
  }, [draw]);

  // Mouse Drag Panning
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    const worldPt = canvasToWorld(px, py, viewport, canvas.width, canvas.height);
    onHoverPointChange(worldPt);

    if (isDragging && dragStart) {
      const dxPx = e.clientX - dragStart.x;
      const dyPx = e.clientY - dragStart.y;

      const xSpan = viewport.xMax - viewport.xMin;
      const ySpan = viewport.yMax - viewport.yMin;

      const dxWorld = (dxPx / canvas.width) * xSpan;
      const dyWorld = (dyPx / canvas.height) * ySpan;

      onViewportChange({
        xMin: viewport.xMin - dxWorld,
        xMax: viewport.xMax - dxWorld,
        yMin: viewport.yMin + dyWorld,
        yMax: viewport.yMax + dyWorld,
      });

      setDragStart({ x: e.clientX, y: e.clientY });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setDragStart(null);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    setDragStart(null);
    onHoverPointChange(null);
  };

  // Mouse Scroll Wheel Zooming
  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const zoomFactor = e.deltaY < 0 ? 0.9 : 1.1;

    const { xMin, xMax, yMin, yMax } = viewport;
    const xCenter = (xMin + xMax) / 2;
    const yCenter = (yMin + yMax) / 2;
    const xSpan = (xMax - xMin) * zoomFactor * 0.5;
    const ySpan = (yMax - yMin) * zoomFactor * 0.5;

    onViewportChange({
      xMin: xCenter - xSpan,
      xMax: xCenter + xSpan,
      yMin: yCenter - ySpan,
      yMax: yCenter + ySpan,
    });
  };

  return (
    <Paper
      ref={containerRef}
      elevation={4}
      sx={{
        width: '100%',
        overflow: 'hidden',
        borderRadius: 2,
        position: 'relative',
        cursor: isDragging ? 'grabbing' : 'crosshair',
        mb: 3,
      }}
    >
      <Box component="canvas"
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onWheel={handleWheel}
        sx={{ display: 'block', width: '100%' }}
      />
    </Paper>
  );
};
