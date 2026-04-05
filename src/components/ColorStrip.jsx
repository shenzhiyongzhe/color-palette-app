import { Lock, Unlock, Copy } from 'lucide-react';
import { getContrastTextColor } from '../utils/colors';

const ColorStrip = ({ color, toggleLock, onCopy }) => {
  const textColor = getContrastTextColor(color.hex);
  
  return (
    <div 
      className="color-strip" 
      style={{ backgroundColor: color.hex, color: textColor }}
      onClick={() => onCopy(color.hex)}
    >
      <div className="color-info">
        <span className="hex-value">{color.hex}</span>
        <span className="color-name">Click to copy</span>
      </div>
      
      <div className="color-actions" onClick={(e) => e.stopPropagation()}>
        <button 
          className="action-btn" 
          onClick={() => onCopy(color.hex)} 
          style={{ color: textColor }}
          title="Copy HEX"
        >
          <Copy size={24} />
        </button>
        <button 
          className="action-btn" 
          onClick={() => toggleLock(color.id)} 
          style={{ color: textColor }}
          title={color.locked ? "Unlock color" : "Lock color"}
        >
          {color.locked ? <Lock size={24} /> : <Unlock size={24} />}
        </button>
      </div>
    </div>
  );
};

export default ColorStrip;
