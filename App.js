import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Orders from './components/Orders';
import Employees from './components/Employees';
import Inventory from './components/Inventory';
import CustomerComplaints from './components/CustomerComplaints';
import CustomerReviews from './components/CustomerReviews';
import LivePortal from './components/LivePortal';
import MeetingSchedule from './components/MeetingSchedule';
import UserList from './components/UserList';
import UserDetails from './components/UserDetails';
import Navbar from './components/Navbar';

// BLACK/DARK THEME ANIMATION - GOLD ONLY (NO PURPLE)
const SplashAnimation = ({ onComplete }) => {
  const [rotation, setRotation] = useState(0);
  const [progress, setProgress] = useState(0);
  const [textVisible, setTextVisible] = useState(false);
  const [subtitleVisible, setSubtitleVisible] = useState(false);
  const [barVisible, setBarVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setTextVisible(true), 400);
    setTimeout(() => setSubtitleVisible(true), 800);
    setTimeout(() => setBarVisible(true), 1000);

    const startTime = Date.now();
    const interval = setInterval(() => {
      setRotation(prev => prev + 1.5);
      setProgress(Math.min(100, ((Date.now() - startTime) / 4200) * 100));
      
      if (Date.now() - startTime >= 4200) {
        clearInterval(interval);
        setTimeout(onComplete, 300);
      }
    }, 30);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div style={{ 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      width: '100%', 
      height: '100%', 
      background: '#000000', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center', 
      alignItems: 'center', 
      zIndex: 9999,
      overflow: 'hidden'
    }}>
      
      {/* Stars Background */}
      {[...Array(200)].map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${Math.random() * 2 + 1}px`,
            height: `${Math.random() * 2 + 1}px`,
            background: `rgba(255,255,255,${Math.random() * 0.8 + 0.2})`,
            borderRadius: '50%',
            animation: `starTwinkle ${Math.random() * 4 + 2}s infinite ease-in-out`,
          }}
        />
      ))}

      {/* Gold Nebula Glow */}
      <div style={{
        position: 'absolute',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(212,175,55,0.08) 0%, rgba(0,0,0,0) 70%)',
        filter: 'blur(60px)',
        animation: 'nebulaPulse 4s ease-in-out infinite'
      }} />

      {/* 3D Earth - Professional */}
      <div style={{ 
        perspective: '1200px',
        animation: 'floatEarth 5s ease-in-out infinite'
      }}>
        <div
          style={{
            width: '240px',
            height: '240px',
            borderRadius: '50%',
            background: 'radial-gradient(circle at 35% 35%, #1e90ff, #0a3366, #001133)',
            boxShadow: `0 0 60px rgba(212,175,55,0.4), inset -30px -30px 50px rgba(0,0,0,0.5)`,
            position: 'relative',
            animation: 'spinEarth 15s linear infinite',
          }}
        >
          {/* Continents */}
          <div style={{ position: 'absolute', top: '18%', left: '12%', width: '32%', height: '24%', background: '#2ecc71', borderRadius: '45% 55% 60% 40%', opacity: 0.85 }} />
          <div style={{ position: 'absolute', bottom: '20%', right: '8%', width: '28%', height: '20%', background: '#27ae60', borderRadius: '50% 40% 65% 45%', opacity: 0.85 }} />
          <div style={{ position: 'absolute', top: '48%', left: '42%', width: '20%', height: '16%', background: '#2ecc71', borderRadius: '40% 60% 35% 65%', opacity: 0.8 }} />
          <div style={{ position: 'absolute', top: '8%', right: '22%', width: '16%', height: '13%', background: '#3e8e41', borderRadius: '55% 45% 50% 50%', opacity: 0.75 }} />
          
          {/* Gold Atmosphere Glow */}
          <div style={{
            position: 'absolute',
            top: -20,
            left: -20,
            width: '280px',
            height: '280px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(212,175,55,0.12) 0%, rgba(212,175,55,0) 70%)',
          }} />
          
          {/* Specular Highlight with Gold tint */}
          <div style={{
            position: 'absolute',
            top: '15%',
            left: '20%',
            width: '30%',
            height: '25%',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(212,175,55,0.2) 0%, rgba(255,255,255,0.05) 40%, rgba(255,255,255,0) 70%)',
          }} />
        </div>
      </div>

      {/* Logo Animation - Gold Accent */}
      <div style={{
        marginTop: '55px',
        textAlign: 'center',
        opacity: textVisible ? 1 : 0,
        transform: textVisible ? 'translateY(0)' : 'translateY(30px)',
        transition: 'opacity 0.8s cubic-bezier(0.2, 0.9, 0.4, 1.1), transform 0.8s cubic-bezier(0.2, 0.9, 0.4, 1.1)'
      }}>
        <h1 style={{ 
          color: '#FFFFFF', 
          fontSize: '2.8rem', 
          letterSpacing: '14px', 
          fontWeight: '300',
          margin: 0,
          fontFamily: "'Playfair Display', 'Georgia', serif",
          textShadow: '0 0 20px rgba(212,175,55,0.5)'
        }}>
          FURNITURA
        </h1>
      </div>

      {/* Subtitle - Gold */}
      <div style={{
        marginTop: '12px',
        textAlign: 'center',
        opacity: subtitleVisible ? 1 : 0,
        transform: subtitleVisible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1) 0.2s, transform 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1) 0.2s'
      }}>
        <p style={{ 
          color: '#D4AF37', 
          letterSpacing: '8px', 
          fontSize: '10px',
          fontWeight: '300'
        }}>
          PREMIUM FURNITURE
        </p>
      </div>

      {/* Divider Line - Gold */}
      <div style={{
        width: '0px',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)',
        marginTop: '25px',
        opacity: barVisible ? 1 : 0,
        animation: barVisible ? 'expandLine 0.8s ease-out forwards' : 'none'
      }} />

      {/* Loading Bar - Gold Gradient */}
      <div style={{ 
        width: '300px', 
        height: '2px', 
        background: 'rgba(255,255,255,0.08)', 
        marginTop: '40px', 
        borderRadius: '2px',
        overflow: 'hidden'
      }}>
        <div style={{ 
          width: `${progress}%`, 
          height: '100%', 
          background: 'linear-gradient(90deg, #D4AF37, #F5D76E, #D4AF37)',
          transition: 'width 0.05s linear'
        }} />
      </div>

      {/* Percentage - Gold */}
      <div style={{
        marginTop: '12px',
        opacity: barVisible ? 1 : 0,
        transition: 'opacity 0.4s ease'
      }}>
        <p style={{ 
          color: '#D4AF37', 
          fontSize: '11px', 
          letterSpacing: '2px',
          fontFamily: 'monospace'
        }}>
          {Math.floor(progress)}%
        </p>
      </div>

      <style>{`
        @keyframes spinEarth {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes starTwinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes nebulaPulse {
          0%, 100% { opacity: 0.15; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.05); }
        }
        @keyframes floatEarth {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes expandLine {
          0% { width: 0px; opacity: 0; }
          100% { width: 60px; opacity: 1; }
        }
      `}</style>
    </div>
  );
};

const AppContent = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAnimation, setShowAnimation] = useState(true);
  
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) setIsAuthenticated(true);
  }, []);
  
  if (showAnimation) {
    return <SplashAnimation onComplete={() => setShowAnimation(false)} />;
  }
  
  return (
    <Router>
      {isAuthenticated ? (
        <>
          <Navbar setIsAuthenticated={setIsAuthenticated} />
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/complaints" element={<CustomerComplaints />} />
            <Route path="/reviews" element={<CustomerReviews />} />
            <Route path="/live-portal" element={<LivePortal />} />
            <Route path="/meetings" element={<MeetingSchedule />} />
            <Route path="/users" element={<UserList />} />
            <Route path="/users/:id" element={<UserDetails />} />
            <Route path="/" element={<Navigate to="/dashboard" />} />
          </Routes>
        </>
      ) : (
        <Routes>
          <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      )}
    </Router>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;