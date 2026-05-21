import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TextField, Button, Paper, Snackbar, Alert, IconButton, InputAdornment, Checkbox, FormControlLabel, Switch } from '@mui/material';
import { Visibility, VisibilityOff, Email, Lock, Person, Phone, CalendarToday, LocationOn, DarkMode, LightMode } from '@mui/icons-material';

const Login = ({ setIsAuthenticated }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [signupData, setSignupData] = useState({
    fullName: '', email: '', password: '', confirmPassword: '',
    dob: '', gender: '', phone: '', address: '', agreeTerms: false
  });
  const [errors, setErrors] = useState({});
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: '' });

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (phone) => /^[0-9]{10,15}$/.test(phone);

  // Premium, Quiet Luxury color palette customized for a high-end furniture brand
  const colors = darkMode 
    ? { 
        bg: '#0D0D0D',          // Deep luxury rich dark canvas
        card: '#161616',        // Smooth charcoal cards for outstanding separation
        accent: '#D4AF37',      // Timeless Warm Champagne Gold
        text: '#FAFAFA',        // High-contrast clean white
        textMuted: '#A0A0A0',   // Balanced soft gray for readable layout hierarchy
        border: 'rgba(255, 255, 255, 0.06)', 
        inputBg: '#121212',
        btnText: '#121212'      // Contrast dark text on gold button
      }
    : { 
        bg: '#F9F8F6',          // Soft alabaster / off-white minimalist backdrop
        card: '#FFFFFF',        // Pure white floating cards
        accent: '#8C764D',      // Muted bronze-gold for warm daylight elegant contrast
        text: '#1C1C1C',        // Sharp slate dark text
        textMuted: '#7A7A7A',   // Secondary soft tone
        border: 'rgba(0, 0, 0, 0.08)', 
        inputBg: '#FFFFFF',
        btnText: '#FFFFFF'      // Light text on dark bronze button
      };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!loginData.email || !loginData.password) {
      setErrors({ login: 'Email and password required' });
      return;
    }
    if (!validateEmail(loginData.email)) {
      setErrors({ login: 'Invalid email format' });
      return;
    }
    localStorage.setItem('token', 'dummy-token');
    setIsAuthenticated(true);
    setSnackbar({ open: true, message: 'Login successful!', severity: 'success' });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!signupData.fullName.trim()) newErrors.fullName = 'Full name required';
    if (!validateEmail(signupData.email)) newErrors.email = 'Valid email required';
    if (signupData.password.length < 6) newErrors.password = 'Password must be 6+ characters';
    if (signupData.password !== signupData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!signupData.dob) newErrors.dob = 'Date of birth required';
    if (!signupData.gender) newErrors.gender = 'Gender required';
    if (!validatePhone(signupData.phone)) newErrors.phone = 'Valid phone number required';
    if (!signupData.address.trim()) newErrors.address = 'Address required';
    if (!signupData.agreeTerms) newErrors.agreeTerms = 'You must agree to terms';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    localStorage.setItem('token', 'dummy-token');
    setIsAuthenticated(true);
    setSnackbar({ open: true, message: 'Account created successfully!', severity: 'success' });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ minHeight: '100vh', background: colors.bg, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px', position: 'relative', transition: 'background 0.3s ease' }}>
      
      {/* Light/Dark Toggle */}
      <div style={{ position: 'absolute', top: '20px', right: '20px' }}>
        <Paper elevation={0} style={{ background: colors.card, padding: '6px 14px', borderRadius: '40px', display: 'flex', alignItems: 'center', gap: '8px', border: `1px solid ${colors.border}`, transition: 'background 0.3s ease' }}>
          <LightMode style={{ color: darkMode ? colors.textMuted : colors.accent, fontSize: '18px' }} />
          <Switch checked={darkMode} onChange={() => setDarkMode(!darkMode)} color="default" sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: colors.accent }, '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: colors.accent } }} />
          <DarkMode style={{ color: darkMode ? colors.accent : colors.textMuted, fontSize: '18px' }} />
        </Paper>
      </div>

      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }}>
        <Paper elevation={0} style={{ padding: '40px', maxWidth: '480px', width: '100%', borderRadius: '16px', background: colors.card, boxShadow: darkMode ? '0 25px 50px -12px rgba(0,0,0,0.7)' : '0 25px 50px -12px rgba(0,0,0,0.08)', border: `1px solid ${colors.border}`, transition: 'all 0.3s ease' }}>
          
          {/* Header/Identity Section */}
          <div style={{ textAlign: 'center', marginBottom: '35px' }}>
            <div style={{ fontSize: '42px', marginBottom: '10px', filter: 'grayscale(20%)' }}>🪑</div>
            <h2 style={{ color: colors.text, fontSize: '24px', fontWeight: '300', letterSpacing: '4px', margin: '0 0 8px 0', fontFamily: '"Playfair Display", "Didot", "Georgia", serif' }}>{isLogin ? 'WELCOME BACK' : 'CREATE ACCOUNT'}</h2>
            <p style={{ color: colors.textMuted, fontSize: '12px', letterSpacing: '1px', textTransform: 'uppercase' }}>{isLogin ? 'Sign in to your account' : 'Join FURNITURA premium'}</p>
          </div>

          {isLogin ? (
            <form onSubmit={handleLogin}>
              <TextField fullWidth label="Email" type="email" margin="normal" value={loginData.email} onChange={(e) => setLoginData({ ...loginData, email: e.target.value })} error={!!errors.login} helperText={errors.login} InputProps={{ startAdornment: <InputAdornment position="start"><Email style={{ color: colors.accent }} /></InputAdornment> }} sx={{ input: { color: colors.text }, label: { color: colors.textMuted }, '& .MuiInputLabel-root.Mui-focused': { color: colors.accent }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: colors.border }, '&:hover fieldset': { borderColor: colors.accent }, '&.Mui-focused fieldset': { borderColor: colors.accent } } }} />
              <TextField fullWidth label="Password" type={showPassword ? 'text' : 'password'} margin="normal" value={loginData.password} onChange={(e) => setLoginData({ ...loginData, password: e.target.value })} InputProps={{ startAdornment: <InputAdornment position="start"><Lock style={{ color: colors.accent }} /></InputAdornment>, endAdornment: <InputAdornment position="end"><IconButton onClick={() => setShowPassword(!showPassword)}><Visibility style={{ color: colors.textMuted }} /></IconButton></InputAdornment> }} sx={{ input: { color: colors.text }, label: { color: colors.textMuted }, '& .MuiInputLabel-root.Mui-focused': { color: colors.accent }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: colors.border }, '&:hover fieldset': { borderColor: colors.accent }, '&.Mui-focused fieldset': { borderColor: colors.accent } } }} />
              <Button type="submit" fullWidth variant="contained" disableElevation style={{ marginTop: '30px', height: '50px', background: colors.accent, color: colors.btnText, fontWeight: '600', letterSpacing: '2px', borderRadius: '8px', transition: 'filter 0.2s' }} sx={{ '&:hover': { filter: 'brightness(1.1)' } }}>LOGIN</Button>
            </form>
          ) : (
            <form onSubmit={handleSignup}>
              <TextField fullWidth label="Full Name" margin="normal" value={signupData.fullName} onChange={(e) => setSignupData({ ...signupData, fullName: e.target.value })} error={!!errors.fullName} helperText={errors.fullName} InputProps={{ startAdornment: <InputAdornment position="start"><Person style={{ color: colors.accent }} /></InputAdornment> }} sx={{ input: { color: colors.text }, label: { color: colors.textMuted }, '& .MuiInputLabel-root.Mui-focused': { color: colors.accent }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: colors.border }, '&:hover fieldset': { borderColor: colors.accent }, '&.Mui-focused fieldset': { borderColor: colors.accent } } }} />
              <TextField fullWidth label="Email" type="email" margin="normal" value={signupData.signupDataemail} onChange={(e) => setSignupData({ ...signupData, email: e.target.value })} error={!!errors.email} helperText={errors.email} InputProps={{ startAdornment: <InputAdornment position="start"><Email style={{ color: colors.accent }} /></InputAdornment> }} sx={{ input: { color: colors.text }, label: { color: colors.textMuted }, '& .MuiInputLabel-root.Mui-focused': { color: colors.accent }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: colors.border }, '&:hover fieldset': { borderColor: colors.accent }, '&.Mui-focused fieldset': { borderColor: colors.accent } } }} />
              <TextField fullWidth label="Password (min 6 characters)" type="password" margin="normal" value={signupData.password} onChange={(e) => setSignupData({ ...signupData, password: e.target.value })} error={!!errors.password} helperText={errors.password} InputProps={{ startAdornment: <InputAdornment position="start"><Lock style={{ color: colors.accent }} /></InputAdornment> }} sx={{ input: { color: colors.text }, label: { color: colors.textMuted }, '& .MuiInputLabel-root.Mui-focused': { color: colors.accent }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: colors.border }, '&:hover fieldset': { borderColor: colors.accent }, '&.Mui-focused fieldset': { borderColor: colors.accent } } }} />
              <TextField fullWidth label="Confirm Password" type="password" margin="normal" value={signupData.confirmPassword} onChange={(e) => setSignupData({ ...signupData, confirmPassword: e.target.value })} error={!!errors.confirmPassword} helperText={errors.confirmPassword} sx={{ input: { color: colors.text }, label: { color: colors.textMuted }, '& .MuiInputLabel-root.Mui-focused': { color: colors.accent }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: colors.border }, '&:hover fieldset': { borderColor: colors.accent }, '&.Mui-focused fieldset': { borderColor: colors.accent } } }} />
              <TextField fullWidth type="date" margin="normal" value={signupData.dob} onChange={(e) => setSignupData({ ...signupData, dob: e.target.value })} error={!!errors.dob} helperText={errors.dob || 'Date of Birth'} InputProps={{ startAdornment: <InputAdornment position="start"><CalendarToday style={{ color: colors.accent }} /></InputAdornment> }} sx={{ input: { color: colors.text }, label: { color: colors.textMuted }, '& .MuiInputLabel-root.Mui-focused': { color: colors.accent }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: colors.border }, '&:hover fieldset': { borderColor: colors.accent }, '&.Mui-focused fieldset': { borderColor: colors.accent } } }} />
              
              <select value={signupData.gender} onChange={(e) => setSignupData({ ...signupData, gender: e.target.value })} style={{ width: '100%', padding: '16px', margin: '12px 0 8px 0', background: colors.inputBg, border: `1px solid ${colors.border}`, borderRadius: '4px', color: colors.text, outline: 'none', fontSize: '15px' }}><option value="" style={{background: colors.card}}>Select Gender</option><option style={{background: colors.card}}>Male</option><option style={{background: colors.card}}>Female</option><option style={{background: colors.card}}>Other</option></select>
              {errors.gender && <p style={{ color: '#EF4444', fontSize: '12px', margin: '0 0 8px 0' }}>{errors.gender}</p>}
              
              <TextField fullWidth label="Phone Number" margin="normal" value={signupData.phone} onChange={(e) => setSignupData({ ...signupData, phone: e.target.value })} error={!!errors.phone} helperText={errors.phone} InputProps={{ startAdornment: <InputAdornment position="start"><Phone style={{ color: colors.accent }} /></InputAdornment> }} sx={{ input: { color: colors.text }, label: { color: colors.textMuted }, '& .MuiInputLabel-root.Mui-focused': { color: colors.accent }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: colors.border }, '&:hover fieldset': { borderColor: colors.accent }, '&.Mui-focused fieldset': { borderColor: colors.accent } } }} />
              <TextField fullWidth label="Address" margin="normal" multiline rows={2} value={signupData.address} onChange={(e) => setSignupData({ ...signupData, address: e.target.value })} error={!!errors.address} helperText={errors.address} InputProps={{ startAdornment: <InputAdornment position="start"><LocationOn style={{ color: colors.accent }} /></InputAdornment> }} sx={{ input: { color: colors.text }, label: { color: colors.textMuted }, '& .MuiInputLabel-root.Mui-focused': { color: colors.accent }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: colors.border }, '&:hover fieldset': { borderColor: colors.accent }, '&.Mui-focused fieldset': { borderColor: colors.accent } } }} />
              <FormControlLabel control={<Checkbox checked={signupData.agreeTerms} onChange={(e) => setSignupData({ ...signupData, agreeTerms: e.target.checked })} sx={{ color: colors.textMuted, '&.Mui-checked': { color: colors.accent } }} />} label="I agree to the Terms & Conditions" sx={{ color: colors.textMuted, marginTop: '12px' }} />
              {errors.agreeTerms && <p style={{ color: '#EF4444', fontSize: '12px', margin: '4px 0 0 0' }}>{errors.agreeTerms}</p>}
              <Button type="submit" fullWidth variant="contained" disableElevation style={{ marginTop: '25px', height: '50px', background: colors.accent, color: colors.btnText, fontWeight: '600', letterSpacing: '2px', borderRadius: '8px' }} sx={{ '&:hover': { filter: 'brightness(1.1)' } }}>SIGN UP</Button>
            </form>
          )}

          {/* Bottom Navigation Toggle */}
          <p style={{ marginTop: '30px', textAlign: 'center', color: colors.textMuted, fontSize: '14px', letterSpacing: '0.5px' }}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <span onClick={() => { setIsLogin(!isLogin); setErrors({}); }} style={{ color: colors.accent, cursor: 'pointer', fontWeight: '600', textDecoration: 'underline', marginLeft: '4px' }}>{isLogin ? 'SIGN UP' : 'LOGIN'}</span>
          </p>
        </Paper>
      </motion.div>
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })}><Alert severity={snackbar.severity} sx={{ background: colors.card, color: colors.text, border: `1px solid ${colors.border}` }}>{snackbar.message}</Alert></Snackbar>
    </motion.div>
  );
};

export default Login;