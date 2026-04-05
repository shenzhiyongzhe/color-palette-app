import { useState, useEffect, useCallback } from 'react';
import ColorStrip from './components/ColorStrip';
import Toolbar from './components/Toolbar';
import { generatePalette, generateRandomColor } from './utils/colors';

function App() {
  const [colors, setColors] = useState(() => generatePalette(5));
  const [theme, setTheme] = useState('light');
  const [toastMessage, setToastMessage] = useState('');

  // Handle generating new colors for unlocked items
  const handleGenerate = useCallback(() => {
    setColors(prev => prev.map(color => 
      color.locked ? color : { ...color, hex: generateRandomColor().hex }
    ));
  }, []);

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Prevent generation if pressing space inside an input (if we add inputs later)
      if (e.code === 'Space' && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        handleGenerate();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleGenerate]);

  // Apply theme to document body
  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  // Actions
  const toggleLock = (id) => {
    setColors(prev => prev.map(color => 
      color.id === id ? { ...color, locked: !color.locked } : color
    ));
  };

  const handleCopy = (hex) => {
    navigator.clipboard.writeText(hex).then(() => {
      setToastMessage(`Copied ${hex} to clipboard!`);
      setTimeout(() => setToastMessage(''), 2500);
    }).catch(() => {
      setToastMessage('Failed to copy');
      setTimeout(() => setToastMessage(''), 2500);
    });
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="app-container">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="toast-container">
          {toastMessage}
        </div>
      )}

      {/* Palette Strips */}
      <div className="palette-container">
        {colors.map(color => (
          <ColorStrip 
            key={color.id} 
            color={color} 
            toggleLock={toggleLock} 
            onCopy={handleCopy} 
          />
        ))}
      </div>

      {/* Floating Toolbar */}
      <Toolbar 
        onGenerate={handleGenerate} 
        theme={theme} 
        toggleTheme={toggleTheme} 
      />
    </div>
  );
}

export default App;
