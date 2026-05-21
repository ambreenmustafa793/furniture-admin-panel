import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, Typography, Grid, CircularProgress, Alert, Avatar, Button, Snackbar } from '@mui/material';
import { Person, Visibility } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const UserList = () => {
  const { colors } = useTheme();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => { 
        if (!response.ok) throw new Error('Failed to fetch users'); 
        return response.json(); 
      })
      .then(data => { 
        setUsers(data); 
        setLoading(false); 
      })
      .catch(err => { 
        setError(err.message); 
        setLoading(false); 
      });
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: colors.bgGradient }}>
        <CircularProgress sx={{ color: colors.accent }} />
        <Typography style={{ color: colors.text, marginLeft: '20px' }}>Loading users...</Typography>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '20px', background: colors.bgGradient, minHeight: '100vh' }}>
        <Alert severity="error" sx={{ background: colors.cardGradient, color: colors.text, border: `1px solid ${colors.border}` }}>
          Error: {error}
        </Alert>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: '20px', background: colors.bgGradient, minHeight: '100vh' }}>
      <Typography variant="h4" style={{ color: colors.text, marginBottom: '30px', fontWeight: '400' }}>
        User Directory ({users.length})
      </Typography>
      
      <Grid container spacing={3}>
        {users.map((user, index) => (
          <Grid item xs={12} sm={6} md={4} key={user.id}>
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: index * 0.05 }} 
              whileHover={{ scale: 1.02 }}
            >
              <Card 
                style={{ 
                  background: colors.cardGradient, 
                  borderRadius: '15px', 
                  border: `1px solid ${colors.border}`,
                  cursor: 'pointer' 
                }} 
                onClick={() => navigate(`/users/${user.id}`)}
              >
                <CardContent>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <Avatar 
                      src={`https://randomuser.me/api/portraits/${index % 2 === 0 ? 'men' : 'women'}/${index + 1}.jpg`} 
                      style={{ width: 60, height: 60 }} 
                    />
                    <div>
                      <Typography variant="h6" style={{ color: colors.text }}>{user.name}</Typography>
                      <Typography variant="body2" style={{ color: colors.textMuted }}>@{user.username}</Typography>
                    </div>
                  </div>
                  
                  <Typography variant="body2" style={{ marginTop: '15px', color: colors.textMuted }}>
                    <strong>Email:</strong> {user.email}
                  </Typography>
                  <Typography variant="body2" style={{ color: colors.textMuted }}>
                    <strong>Phone:</strong> {user.phone}
                  </Typography>
                  <Typography variant="body2" style={{ color: colors.textMuted }}>
                    <strong>Company:</strong> {user.company.name}
                  </Typography>
                  
                  <Button 
                    variant="outlined" 
                    size="small" 
                    style={{ 
                      marginTop: '15px', 
                      width: '100%', 
                      borderColor: colors.accent, 
                      color: colors.accent 
                    }} 
                    onClick={(e) => { 
                      e.stopPropagation(); 
                      navigate(`/users/${user.id}`); 
                    }}
                  >
                    <Visibility style={{ marginRight: '5px' }} /> View Details
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </motion.div>
  );
};

export default UserList;