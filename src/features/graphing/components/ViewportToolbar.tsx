import React from 'react';
import { Box, ButtonGroup, Button, Tooltip, Typography } from '@mui/material';
import { ZoomIn, ZoomOut, RefreshCw, Grid as GridIcon } from 'lucide-react';
import type { GraphViewport } from '../types';

interface ViewportToolbarProps {
  viewport: GraphViewport;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
  onToggleGrid: () => void;
}

export const ViewportToolbar: React.FC<ViewportToolbarProps> = ({
  viewport,
  onZoomIn,
  onZoomOut,
  onResetView,
  onToggleGrid,
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        justify: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 1.5,
        mb: 2,
      }}
    >
      <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
        Viewport: X [{viewport.xMin.toFixed(1)}, {viewport.xMax.toFixed(1)}] | Y [
        {viewport.yMin.toFixed(1)}, {viewport.yMax.toFixed(1)}]
      </Typography>

      <ButtonGroup variant="outlined" color="primary" size="small" sx={{ flexWrap: 'wrap' }}>
        <Tooltip title="Zoom In">
          <Button onClick={onZoomIn} startIcon={<ZoomIn size={16} />}>
            <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>Zoom In</Box>
          </Button>
        </Tooltip>
        <Tooltip title="Zoom Out">
          <Button onClick={onZoomOut} startIcon={<ZoomOut size={16} />}>
            <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>Zoom Out</Box>
          </Button>
        </Tooltip>
        <Tooltip title="Reset Viewport">
          <Button onClick={onResetView} startIcon={<RefreshCw size={16} />}>
            <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>Reset</Box>
          </Button>
        </Tooltip>
        <Tooltip title="Toggle Grid Lines">
          <Button
            onClick={onToggleGrid}
            variant={viewport.showGrid ? 'contained' : 'outlined'}
            startIcon={<GridIcon size={16} />}
          >
            Grid
          </Button>
        </Tooltip>
      </ButtonGroup>
    </Box>
  );
};
