import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { ToastContainer } from '@/shared';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Box,
  Button as MuiButton,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
} from '@mui/material';
import {
  Calculator,
  ArrowLeftRight,
  Landmark,
  LineChart,
  History,
  Settings,
  Menu as MenuIcon,
  X as CloseIcon,
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Calculator', path: '/calculator', icon: <Calculator size={20} /> },
  { label: 'Converter', path: '/converter', icon: <ArrowLeftRight size={20} /> },
  { label: 'Finance', path: '/finance', icon: <Landmark size={20} /> },
  { label: 'Grapher', path: '/graphing', icon: <LineChart size={20} /> },
  { label: 'History', path: '/history', icon: <History size={20} /> },
  { label: 'Settings', path: '/settings', icon: <Settings size={20} /> },
];

export const RootLayout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
        color: 'text.primary',
      }}
    >
      {/* Top Application Bar */}
      <AppBar position="static" color="primary" elevation={2}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', px: { xs: 2, sm: 1 } }}>
            <NavLink to="/calculator" style={{ textDecoration: 'none', color: 'inherit' }}>
              <Typography variant="h6" component="div" sx={{ fontWeight: 'bold', letterSpacing: 0.5 }}>
                OmniCalc Studio
              </Typography>
            </NavLink>

            {/* Desktop Navigation Group (Visible on md+) */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
              {NAV_ITEMS.map((item) => (
                <MuiButton
                  key={item.path}
                  component={NavLink}
                  to={item.path}
                  color="inherit"
                  startIcon={item.icon}
                  sx={{ fontWeight: 500, borderRadius: 2 }}
                >
                  {item.label}
                </MuiButton>
              ))}
            </Box>

            {/* Mobile Hamburger Button (Visible on xs and sm) */}
            <IconButton
              color="inherit"
              aria-label="open navigation menu"
              edge="end"
              onClick={handleDrawerToggle}
              sx={{ display: { xs: 'flex', md: 'none' } }}
            >
              <MenuIcon size={24} />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Sliding Navigation Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        slotProps={{
          paper: { sx: { width: 280, bgcolor: 'background.paper' } },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
            Navigation Menu
          </Typography>
          <IconButton onClick={handleDrawerToggle} size="small">
            <CloseIcon size={20} />
          </IconButton>
        </Box>
        <Divider />
        <List>
          {NAV_ITEMS.map((item) => (
            <ListItem key={item.path} disablePadding>
              <ListItemButton
                component={NavLink}
                to={item.path}
                onClick={handleDrawerToggle}
                sx={{
                  py: 1.5,
                  '&.active': {
                    bgcolor: 'action.selected',
                    fontWeight: 'bold',
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40, color: 'primary.main' }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  slotProps={{ primary: { sx: { fontWeight: 500 } } }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* Main Responsive Content Shell */}
      <Container
        component="main"
        maxWidth="lg"
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          py: { xs: 2.5, sm: 4 },
          px: { xs: 1.5, sm: 3 },
        }}
      >
        <Outlet />
      </Container>

      {/* Toast Notifications */}
      <ToastContainer />
    </Box>
  );
};
