import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Button, IconButton, Menu, MenuItem, Badge, Snackbar, Alert } from '@mui/material';
import { Dashboard, ShoppingCart, People, Inventory, ReportProblem, Chat, Logout, AccountCircle, List, Reviews, Event, Notifications } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const Navbar = ({ setIsAuthenticated }) => {
  const navigate = useNavigate();
  const { colors } = useTheme();
  const [anchorEl, setAnchorEl] = useState(null);
  const [notifAnchor, setNotifAnchor] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: '' });
  
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'New order #145 received', time: '2 min ago', read: false },
    { id: 2, text: 'Low stock alert: Dining Table', time: '1 hour ago', read: false },
    { id: 3, text: 'New customer review posted', time: '3 hours ago', read: true },
  ]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    navigate('/login');
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
    setSnackbar({ open: true, message: 'Notification marked as read', severity: 'info' });
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <>
      <AppBar position="static" style={{ background: colors.bgGradient, boxShadow: '0 4px 20px rgba(0,0,0,0.3)', borderBottom: `1px solid ${colors.border}` }}>
        <Toolbar>
          <Typography variant="h6" style={{ flexGrow: 1, cursor: 'pointer', color: colors.accent, fontFamily: 'Georgia, serif', letterSpacing: '2px', fontWeight: '500' }} onClick={() => navigate('/dashboard')}>🪑 FURNITURA</Typography>
          
          <Button color="inherit" onClick={() => navigate('/dashboard')} style={{ color: colors.text, textTransform: 'none' }}><Dashboard style={{ marginRight: '5px' }} /> Dash</Button>
          <Button color="inherit" onClick={() => navigate('/orders')} style={{ color: colors.text, textTransform: 'none' }}><ShoppingCart style={{ marginRight: '5px' }} /> Orders</Button>
          <Button color="inherit" onClick={() => navigate('/employees')} style={{ color: colors.text, textTransform: 'none' }}><People style={{ marginRight: '5px' }} /> Staff</Button>
          <Button color="inherit" onClick={() => navigate('/inventory')} style={{ color: colors.text, textTransform: 'none' }}><Inventory style={{ marginRight: '5px' }} /> Stock</Button>
          <Button color="inherit" onClick={() => navigate('/complaints')} style={{ color: colors.text, textTransform: 'none' }}><ReportProblem style={{ marginRight: '5px' }} /> Issues</Button>
          <Button color="inherit" onClick={() => navigate('/reviews')} style={{ color: colors.text, textTransform: 'none' }}><Reviews style={{ marginRight: '5px' }} /> Reviews</Button>
          <Button color="inherit" onClick={() => navigate('/live-portal')} style={{ color: colors.text, textTransform: 'none' }}><Chat style={{ marginRight: '5px' }} /> Live</Button>
          <Button color="inherit" onClick={() => navigate('/meetings')} style={{ color: colors.text, textTransform: 'none' }}><Event style={{ marginRight: '5px' }} /> Meetings</Button>
          <Button color="inherit" onClick={() => navigate('/users')} style={{ color: colors.text, textTransform: 'none' }}><List style={{ marginRight: '5px' }} /> Users</Button>
          
          <IconButton color="inherit" onClick={(e) => setNotifAnchor(e.currentTarget)} style={{ color: colors.text }}>
            <Badge badgeContent={unreadCount} color="error"><Notifications /></Badge>
          </IconButton>
          
          <IconButton color="inherit" onClick={(e) => setAnchorEl(e.currentTarget)} style={{ color: colors.text }}><AccountCircle /></IconButton>
          
          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)} sx={{ '& .MuiPaper-root': { background: colors.cardGradient, color: colors.text, border: `1px solid ${colors.border}` } }}>
            <MenuItem onClick={handleLogout}><Logout style={{ marginRight: '10px' }} /> Logout</MenuItem>
          </Menu>
          
          <Menu anchorEl={notifAnchor} open={Boolean(notifAnchor)} onClose={() => setNotifAnchor(null)} sx={{ '& .MuiPaper-root': { background: colors.cardGradient, color: colors.text, width: '320px', border: `1px solid ${colors.border}` } }}>
            <div style={{ padding: '10px' }}>
              <Typography variant="subtitle1" style={{ fontWeight: 'bold', color: colors.accent, marginBottom: '10px' }}>Notifications</Typography>
              {notifications.map(notif => (
                <MenuItem key={notif.id} onClick={() => markAsRead(notif.id)} style={{ borderBottom: `1px solid ${colors.border}`, whiteSpace: 'normal', display: 'block', padding: '10px' }}>
                  <Typography variant="body2" style={{ fontWeight: notif.read ? 'normal' : 'bold', color: colors.text }}>{notif.text}</Typography>
                  <Typography variant="caption" style={{ color: colors.textMuted }}>{notif.time}</Typography>
                </MenuItem>
              ))}
            </div>
          </Menu>
        </Toolbar>
      </AppBar>
      
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert severity={snackbar.severity} sx={{ background: colors.cardGradient, color: colors.text, border: `1px solid ${colors.border}` }}>{snackbar.message}</Alert>
      </Snackbar>
    </>
  );
};

export default Navbar;