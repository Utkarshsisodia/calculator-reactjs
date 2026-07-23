import type { EquationConfig, GraphViewport, Point2D } from '../types';
import { sampleFunctionPoints } from './graphEvaluator';

export interface DrawGraphParams {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  viewport: GraphViewport;
  equations: EquationConfig[];
  hoverPoint?: Point2D | null;
  isDarkMode?: boolean;
}

/**
 * Transforms world coordinates (x, y) to canvas pixel coordinates (px, py).
 */
export const worldToCanvas = (
  x: number,
  y: number,
  viewport: GraphViewport,
  width: number,
  height: number
) => {
  const px = ((x - viewport.xMin) / (viewport.xMax - viewport.xMin)) * width;
  const py = height - ((y - viewport.yMin) / (viewport.yMax - viewport.yMin)) * height;
  return { px, py };
};

/**
 * Transforms canvas pixel coordinates (px, py) to world coordinates (x, y).
 */
export const canvasToWorld = (
  px: number,
  py: number,
  viewport: GraphViewport,
  width: number,
  height: number
): Point2D => {
  const x = viewport.xMin + (px / width) * (viewport.xMax - viewport.xMin);
  const y = viewport.yMin + ((height - py) / height) * (viewport.yMax - viewport.yMin);
  return { x, y };
};

/**
 * Renders the entire 2D Cartesian graph onto the HTML5 Canvas.
 */
export const renderGraph = ({
  ctx,
  width,
  height,
  viewport,
  equations,
  hoverPoint,
  isDarkMode = true,
}: DrawGraphParams) => {
  // Clear canvas
  ctx.clearRect(0, 0, width, height);

  // Background color
  ctx.fillStyle = isDarkMode ? '#1e1e2e' : '#ffffff';
  ctx.fillRect(0, 0, width, height);

  const gridColor = isDarkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)';
  const axisColor = isDarkMode ? '#89b4fa' : '#1e66f5';
  const textColor = isDarkMode ? '#a6adc8' : '#4c4f69';

  // 1. Draw Grid Lines & Tick Labels
  if (viewport.showGrid) {
    ctx.lineWidth = 1;
    ctx.strokeStyle = gridColor;
    ctx.fillStyle = textColor;
    ctx.font = '11px sans-serif';

    const xRange = viewport.xMax - viewport.xMin;
    const xStep = Math.pow(10, Math.floor(Math.log10(xRange))) / 2 || 1;

    // Vertical grid lines
    const startX = Math.ceil(viewport.xMin / xStep) * xStep;
    for (let x = startX; x <= viewport.xMax; x += xStep) {
      const { px } = worldToCanvas(x, 0, viewport, width, height);
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, height);
      ctx.stroke();

      const { py: originPy } = worldToCanvas(0, 0, viewport, width, height);
      const labelY = Math.max(15, Math.min(height - 5, originPy + 15));
      ctx.fillText(x.toFixed(xStep < 1 ? 2 : 0), px + 4, labelY);
    }

    // Horizontal grid lines
    const yRange = viewport.yMax - viewport.yMin;
    const yStep = Math.pow(10, Math.floor(Math.log10(yRange))) / 2 || 1;

    const startY = Math.ceil(viewport.yMin / yStep) * yStep;
    for (let y = startY; y <= viewport.yMax; y += yStep) {
      const { py } = worldToCanvas(0, y, viewport, width, height);
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(width, py);
      ctx.stroke();

      const { px: originPx } = worldToCanvas(0, 0, viewport, width, height);
      const labelX = Math.max(5, Math.min(width - 35, originPx + 5));
      ctx.fillText(y.toFixed(yStep < 1 ? 2 : 0), labelX, py - 4);
    }
  }

  // 2. Draw Main Axes (X & Y Axis)
  const origin = worldToCanvas(0, 0, viewport, width, height);

  ctx.lineWidth = 2;
  ctx.strokeStyle = axisColor;

  // X Axis
  ctx.beginPath();
  ctx.moveTo(0, origin.py);
  ctx.lineTo(width, origin.py);
  ctx.stroke();

  // Y Axis
  ctx.beginPath();
  ctx.moveTo(origin.px, 0);
  ctx.lineTo(origin.px, height);
  ctx.stroke();

  // 3. Draw Plotted Functions
  equations.forEach((eq) => {
    if (!eq || !eq.visible || typeof eq.expression !== 'string' || !eq.expression.trim()) return;

    const sampled = sampleFunctionPoints(eq.expression, viewport.xMin, viewport.xMax, width);

    ctx.beginPath();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = eq.color;

    let isDrawing = false;

    sampled.forEach((pt) => {
      if (isNaN(pt.y)) {
        isDrawing = false;
        return;
      }

      const { px, py } = worldToCanvas(pt.x, pt.y, viewport, width, height);

      // Clip bounds check to prevent erratic lines off-screen
      if (py < -height || py > height * 2) {
        isDrawing = false;
        return;
      }

      if (!isDrawing) {
        ctx.moveTo(px, py);
        isDrawing = true;
      } else {
        ctx.lineTo(px, py);
      }
    });

    ctx.stroke();
  });

  // 4. Draw Hover Inspection Crosshairs & Tooltip
  if (hoverPoint) {
    const { px, py } = worldToCanvas(hoverPoint.x, hoverPoint.y, viewport, width, height);

    // Crosshair dashed lines
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = isDarkMode ? '#f38ba8' : '#d20f39';
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.moveTo(px, 0);
    ctx.lineTo(px, height);
    ctx.moveTo(0, py);
    ctx.lineTo(width, py);
    ctx.stroke();
    ctx.restore();

    // Hover Point Dot
    ctx.fillStyle = isDarkMode ? '#f38ba8' : '#d20f39';
    ctx.beginPath();
    ctx.arc(px, py, 5, 0, Math.PI * 2);
    ctx.fill();

    // Tooltip Card
    const labelText = `(${hoverPoint.x.toFixed(2)}, ${hoverPoint.y.toFixed(2)})`;
    ctx.font = '12px monospace';
    const textWidth = ctx.measureText(labelText).width;

    ctx.fillStyle = isDarkMode ? 'rgba(24, 24, 37, 0.9)' : 'rgba(255, 255, 255, 0.9)';
    ctx.strokeStyle = isDarkMode ? '#f38ba8' : '#d20f39';
    ctx.lineWidth = 1;

    const boxX = Math.min(px + 10, width - textWidth - 20);
    const boxY = Math.max(py - 30, 10);

    ctx.fillRect(boxX, boxY, textWidth + 16, 24);
    ctx.strokeRect(boxX, boxY, textWidth + 16, 24);

    ctx.fillStyle = isDarkMode ? '#cdd6f4' : '#4c4f69';
    ctx.fillText(labelText, boxX + 8, boxY + 16);
  }
};
