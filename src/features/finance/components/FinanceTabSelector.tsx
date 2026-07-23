import React from 'react';
import { Tabs, Tab, Box } from '@mui/material';
import { Landmark, TrendingUp, Percent, Receipt } from 'lucide-react';
import type { FinanceTab } from '../types';

interface FinanceTabSelectorProps {
  activeTab: FinanceTab;
  onTabChange: (tab: FinanceTab) => void;
}

const TAB_ITEMS: { id: FinanceTab; label: string; icon: React.ReactElement }[] = [
  { id: 'emi', label: 'Loan EMI (INR)', icon: <Landmark size={18} /> },
  { id: 'compound', label: 'SIP & Wealth Growth', icon: <TrendingUp size={18} /> },
  { id: 'gst', label: 'GST Calculator', icon: <Percent size={18} /> },
  { id: 'tip', label: 'Bill & Tip Splitter', icon: <Receipt size={18} /> },
];

export const FinanceTabSelector: React.FC<FinanceTabSelectorProps> = ({
  activeTab,
  onTabChange,
}) => {
  const handleChange = (_: React.SyntheticEvent, newValue: FinanceTab) => {
    onTabChange(newValue);
  };

  return (
    <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
      <Tabs
        value={activeTab}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons="auto"
        aria-label="indian finance tool category tabs"
      >
        {TAB_ITEMS.map((item) => (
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
