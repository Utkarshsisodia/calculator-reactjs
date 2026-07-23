import React from 'react';
import { Tabs, Tab, Box } from '@mui/material';
import type { ConversionCategory } from '../types';
import {
  Ruler,
  Weight,
  Thermometer,
  Box as BoxIcon,
  Layers,
  Gauge,
  DollarSign,
} from 'lucide-react';

interface CategorySelectorProps {
  category: ConversionCategory;
  onCategoryChange: (category: ConversionCategory) => void;
}

const CATEGORY_ITEMS: { id: ConversionCategory; label: string; icon: React.ReactElement }[] = [
  { id: 'length', label: 'Length', icon: <Ruler size={18} /> },
  { id: 'mass', label: 'Mass', icon: <Weight size={18} /> },
  { id: 'temperature', label: 'Temp', icon: <Thermometer size={18} /> },
  { id: 'volume', label: 'Volume', icon: <BoxIcon size={18} /> },
  { id: 'area', label: 'Area', icon: <Layers size={18} /> },
  { id: 'speed', label: 'Speed', icon: <Gauge size={18} /> },
  { id: 'currency', label: 'Currency', icon: <DollarSign size={18} /> },
];

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  category,
  onCategoryChange,
}) => {
  const handleChange = (_: React.SyntheticEvent, newValue: ConversionCategory) => {
    onCategoryChange(newValue);
  };

  return (
    <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
      <Tabs
        value={category}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons="auto"
        aria-label="converter category tabs"
      >
        {CATEGORY_ITEMS.map((item) => (
          <Tab
            key={item.id}
            value={item.id}
            label={item.label}
            icon={item.icon}
            iconPosition="start"
            sx={{ minHeight: 48, fontWeight: 500 }}
          />
        ))}
      </Tabs>
    </Box>
  );
};
