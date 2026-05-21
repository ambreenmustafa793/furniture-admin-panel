import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent, Typography, CircularProgress, Alert, Button, Grid, Avatar, Chip, Snackbar } from '@mui/material';
import { ArrowBack, Email, Phone, Business, LocationOn, Web } from '@mui/icons-material';

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const colors = { bg: '#0F172A', card: '#1E293B', accent: '#3B82F6', text: '#FFFFFF', textMuted: '#94A3B8', border: '#334155' };

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(response => { if (!response.ok) throw new Error('User not found'); return response.json(); })
      .then(data => { setUser(data); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  }, [id]);

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: colors.bg }}><CircularProgress sx={{ color: colors.accent }} /><Typography style={{ color: colors.text, marginLeft: '20px' }}>Loading...</Typography></div>;
  if (error) return <div style={{ padding: '20px', background: colors.bg }}><Alert severity="error" sx={{ background: colors.card, color: colors.text }}>Error: {error}</Alert><Button variant="contained" onClick={() => navigate('/users')} style={{ marginTop: '20px', background: colors.accent }}>Back</Button></div>;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ padding: '20px', background: colors.bg, minHeight: '100vh' }}>
      <Button onClick={() => navigate('/users')} startIcon={<ArrowBack />} style={{ marginBottom: '20px', color: colors.accent }}>Back</Button>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}><Card style={{ background: colors.card, borderRadius: '20px', textAlign: 'center', padding: '20px', border: `1px solid ${colors.border}` }}><Avatar src={`https://randomuser.me/api/portraits/${user.id % 2 === 0 ? 'men' : 'women'}/${user.id}.jpg`} style={{ width: 150, height: 150, margin: '0 auto 20px' }} /><Typography variant="h5" style={{ color: colors.text }}>{user.name}</Typography><Typography variant="body1" style={{ color: colors.textMuted }}>@{user.username}</Typography><Chip label={`ID: ${user.id}`} style={{ marginTop: '10px', background: colors.accent, color: '#FFFFFF' }} /></Card></Grid>
        <Grid item xs={12} md={8}><Card style={{ background: colors.card, borderRadius: '20px', border: `1px solid ${colors.border}` }}><CardContent><Typography variant="h6" style={{ marginBottom: '20px', color: colors.text }}>Contact Information</Typography><div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}><div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><Email style={{ color: colors.accent }} /><div><Typography variant="caption" style={{ color: colors.textMuted }}>Email</Typography><Typography style={{ color: colors.text }}>{user.email}</Typography></div></div><div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><Phone style={{ color: colors.accent }} /><div><Typography variant="caption" style={{ color: colors.textMuted }}>Phone</Typography><Typography style={{ color: colors.text }}>{user.phone}</Typography></div></div><div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><Business style={{ color: colors.accent }} /><div><Typography variant="caption" style={{ color: colors.textMuted }}>Company</Typography><Typography style={{ color: colors.text }}>{user.company.name}</Typography><Typography variant="body2" style={{ color: colors.textMuted }}>"{user.company.catchPhrase}"</Typography></div></div><div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><LocationOn style={{ color: colors.accent }} /><div><Typography variant="caption" style={{ color: colors.textMuted }}>Address</Typography><Typography style={{ color: colors.text }}>{user.address.street}, {user.address.suite}<br />{user.address.city}, {user.address.zipcode}</Typography></div></div><div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><Web style={{ color: colors.accent }} /><div><Typography variant="caption" style={{ color: colors.textMuted }}>Website</Typography><Typography style={{ color: colors.text }}>{user.website}</Typography></div></div></div></CardContent></Card></Grid>
      </Grid>
    </motion.div>
  );
};

export default UserDetails;