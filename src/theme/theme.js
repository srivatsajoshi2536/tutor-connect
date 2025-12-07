import { MD3LightTheme } from 'react-native-paper';

// Neobrutalism Theme: Neon Colors (Green, Pink, Cyan) & White
export const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#00FF41', // Neon Green
    secondary: '#FF10F0', // Neon Pink
    tertiary: '#00F5FF', // Neon Cyan
    background: '#FFFFFF', // Pure white
    surface: '#FFFFFF', // Pure white
    error: '#FF0000', // Bold red
    success: '#00FF41', // Neon green
    text: '#000000', // Pure black
    textSecondary: '#404040', // Dark grey
    border: '#000000', // Bold black borders
    accent: '#FFFFFF', // White accents
  },
};

export const colors = {
  primary: '#00FF41', // Neon Green - Main accent color
  secondary: '#FF10F0', // Neon Pink - Secondary accent
  tertiary: '#00F5FF', // Neon Cyan - Tertiary accent
  background: '#FFFFFF', // Pure white
  surface: '#FFFFFF', // Pure white
  error: '#FF0000', // Bold red
  success: '#00FF41', // Neon green
  text: '#000000', // Pure black
  textSecondary: '#404040', // Dark grey
  border: '#000000', // Bold black borders
  accent: '#FFFFFF', // White accents
  // Neobrutalism specific
  borderWidth: 4, // Bold borders
  shadowOffset: { width: 6, height: 6 }, // Offset shadows
};

