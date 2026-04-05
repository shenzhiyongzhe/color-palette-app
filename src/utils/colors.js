import chroma from 'chroma-js';

// Generates a random color object
export const generateRandomColor = () => {
  const hex = chroma.random().hex();
  return {
    id: 'color-' + Date.now().toString(36) + '-' + Math.random().toString(36).substring(2, 9),
    hex: hex,
    locked: false,
  };
};

// Generates a completely new palette (an array of 5 color objects)
export const generatePalette = (size = 5) => {
  return Array.from({ length: size }, () => generateRandomColor());
};

// Returns a text color (black or white) that contrasts well with the given background
export const getContrastTextColor = (hex) => {
  return chroma(hex).luminance() > 0.5 ? '#1a1a1a' : '#f8f8f8';
};
