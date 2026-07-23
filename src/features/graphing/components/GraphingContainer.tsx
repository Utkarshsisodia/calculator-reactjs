import React from 'react';
import { Box, Typography } from '@mui/material';
import { useGraphingStore } from '../store/useGraphingStore';
import { PresetSelector } from './PresetSelector';
import { ViewportToolbar } from './ViewportToolbar';
import { GraphCanvas } from './GraphCanvas';
import { EquationControls } from './EquationControls';

export const GraphingContainer: React.FC = () => {
  const {
    equations,
    viewport,
    hoverPoint,
    addEquation,
    updateEquation,
    toggleEquationVisibility,
    removeEquation,
    setViewport,
    toggleGrid,
    zoomIn,
    zoomOut,
    resetViewport,
    setHoverPoint,
    loadPreset,
  } = useGraphingStore();

  return (
    <Box sx={{ width: '100%', maxWidth: 880, mx: 'auto', p: { xs: 1, sm: 2 } }}>
      <Typography variant="h4" component="h1" align="center" gutterBottom sx={{ fontWeight: 'bold' }}>
        2D Function Visualizer Grapher
      </Typography>
      <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 3 }}>
        Plot, compare, and analyze mathematical curves in real-time with dynamic HTML5 Canvas rendering.
      </Typography>

      <PresetSelector onSelectPreset={loadPreset} />

      <ViewportToolbar
        viewport={viewport}
        onZoomIn={zoomIn}
        onZoomOut={zoomOut}
        onResetView={resetViewport}
        onToggleGrid={toggleGrid}
      />

      <GraphCanvas
        equations={equations}
        viewport={viewport}
        onViewportChange={setViewport}
        hoverPoint={hoverPoint}
        onHoverPointChange={setHoverPoint}
      />

      <EquationControls
        equations={equations}
        onAddEquation={addEquation}
        onUpdateEquation={updateEquation}
        onToggleVisibility={toggleEquationVisibility}
        onRemoveEquation={removeEquation}
      />
    </Box>
  );
};
