import React, { createContext, useState, useContext } from 'react';

const ThemeContext = createContext();

// Sophisticated, premium color palette for a luxury furniture brand (Dark Mode)
const premiumDarkColors = {
  // Rich, ultra-dark charcoal background instead of digital blue/purple
  bgGradient: 'linear-gradient(135deg, #0D0D0D 0%, #121212 50%, #161616 100%)',
  
  // Slightly lighter matte-black/dark-grey cards to create deep layer separation
  cardGradient: 'linear-gradient(145deg, #1A1A1A 0%, #222222 100%)',
  
  // Premium Warm Gold / Champagne accent color for icons and key metrics
  accent: '#D4AF37', 
  
  // High contrast crisp text
  text: '#FAFAFA',
  
  // Muted text for descriptions/subtitles (gives great hierarchy)
  textMuted: '#A0A0A0',
  
  // Subtle, soft border to make the cards crisp against the dark background
  border: 'rgba(255, 255, 255, 0.04)',
  
  // Refined, slightly muted status colors so they don't look overly bright/cheap
  success: '#2E7D32', // Emerald/Forest green for Revenue up
  warning: '#D97706', // Warm amber for Low Stock
  error: '#991B1B',   // Deep burgundy for Complaints/Pending
  info: '#A3E635'
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    // Graceful fallback matching the new aesthetic
    return { 
      darkMode: true, 
      setDarkMode: () => {}, 
      colors: premiumDarkColors
    };
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode, colors: premiumDarkColors }}>
      {children}
    </ThemeContext.Provider>
  );
};