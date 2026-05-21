import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, Typography, TextField, IconButton, List, ListItem, ListItemText, Avatar, Chip, Snackbar, Alert } from '@mui/material';
import { Send, OnlinePrediction, SignalCellularOff } from '@mui/icons-material';
import { useTheme } from '../contexts/ThemeContext';

const LivePortal = () => {
  const { colors } = useTheme();
  const [messages, setMessages] = useState([
    { id: 1, user: 'System', message: 'Welcome to Live Support!', time: new Date(), type: 'system' },
    { id: 2, user: 'Alice (Support)', message: 'How can I help you?', time: new Date(), type: 'support' },
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: '' });
  const [onlineUsers] = useState([
    { id: 1, name: 'John Customer', role: 'customer', status: 'online', avatar: 'https://randomuser.me/api/portraits/men/10.jpg' },
    { id: 2, name: 'Alice Support', role: 'support', status: 'online', avatar: 'https://randomuser.me/api/portraits/women/10.jpg' },
    { id: 3, name: 'Bob Customer', role: 'customer', status: 'online', avatar: 'https://randomuser.me/api/portraits/men/11.jpg' },
  ]);

  const sendMessage = () => {
    if (newMessage.trim()) {
      setMessages([...messages, { id: messages.length + 1, user: 'You', message: newMessage, time: new Date(), type: 'user' }]);
      setNewMessage('');
      setSnackbar({ open: true, message: 'Message sent!', severity: 'success' });
      setTimeout(() => {
        setMessages(prev => [...prev, { id: prev.length + 1, user: 'Support Bot', message: 'Thank you! A representative will assist shortly.', time: new Date(), type: 'system' }]);
      }, 1000);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: '20px', background: colors.bgGradient, minHeight: '100vh' }}>
      <Typography variant="h4" style={{ color: colors.text, marginBottom: '20px', fontWeight: '400' }}>Live Support Portal</Typography>
      
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {/* Chat Area */}
        <div style={{ flex: 2, minWidth: '300px' }}>
          <Card style={{ height: '70vh', display: 'flex', flexDirection: 'column', background: colors.cardGradient, borderRadius: '15px', border: `1px solid ${colors.border}` }}>
            <CardContent style={{ flex: 1, overflowY: 'auto' }}>
              {messages.map((msg) => (
                <div key={msg.id} style={{ display: 'flex', justifyContent: msg.type === 'user' ? 'flex-end' : 'flex-start', marginBottom: '10px' }}>
                  <div style={{ 
                    maxWidth: '70%', 
                    padding: '10px 14px', 
                    borderRadius: '18px', 
                    background: msg.type === 'user' ? colors.accent : msg.type === 'support' ? colors.success : colors.bgGradient, 
                    color: msg.type === 'user' ? '#FFFFFF' : colors.text, 
                    border: `1px solid ${colors.border}`
                  }}>
                    <Typography variant="caption" style={{ fontWeight: 'bold', display: 'block' }}>{msg.user}</Typography>
                    <Typography variant="body2">{msg.message}</Typography>
                    <Typography variant="caption" style={{ fontSize: '10px', opacity: 0.6, display: 'block', marginTop: '4px' }}>
                      {msg.time.toLocaleTimeString()}
                    </Typography>
                  </div>
                </div>
              ))}
            </CardContent>
            <div style={{ padding: '15px', borderTop: `1px solid ${colors.border}`, display: 'flex', gap: '10px' }}>
              <TextField 
                fullWidth 
                variant="outlined" 
                placeholder="Type a message..." 
                value={newMessage} 
                onChange={(e) => setNewMessage(e.target.value)} 
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()} 
                size="small" 
                sx={{ input: { color: colors.text }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: colors.border } } }}
              />
              <IconButton onClick={sendMessage} style={{ background: colors.accent, color: '#FFFFFF' }}>
                <Send />
              </IconButton>
            </div>
          </Card>
        </div>
        
        {/* Online Users Panel */}
        <div style={{ flex: 1, minWidth: '250px' }}>
          <Card style={{ background: colors.cardGradient, borderRadius: '15px', border: `1px solid ${colors.border}` }}>
            <CardContent>
              <Typography variant="h6" style={{ color: colors.text, marginBottom: '15px' }}>
                Online Users ({onlineUsers.filter(u => u.status === 'online').length})
              </Typography>
              <List>
                {onlineUsers.map((user) => (
                  <ListItem key={user.id} disablePadding style={{ marginBottom: '10px' }}>
                    <Avatar src={user.avatar} style={{ marginRight: '12px' }} />
                    <ListItemText 
                      primary={user.name} 
                      secondary={user.role}
                      primaryTypographyProps={{ style: { color: colors.text } }}
                      secondaryTypographyProps={{ style: { color: colors.textMuted } }}
                    />
                    <Chip 
                      icon={user.status === 'online' ? <OnlinePrediction /> : <SignalCellularOff />} 
                      label={user.status} 
                      size="small" 
                      style={{ background: user.status === 'online' ? colors.success : colors.bgGradient, color: user.status === 'online' ? '#FFFFFF' : colors.textMuted }} 
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert severity={snackbar.severity} sx={{ background: colors.cardGradient, color: colors.text, border: `1px solid ${colors.border}` }}>{snackbar.message}</Alert>
      </Snackbar>
    </motion.div>
  );
};

export default LivePortal;