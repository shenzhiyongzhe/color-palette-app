import { RefreshCw, Moon, Sun } from 'lucide-react';

const Toolbar = ({ onGenerate, theme, toggleTheme }) => {
  return (
    <div className="toolbar-container">
      <button className="toolbar-btn" onClick={onGenerate}>
        <RefreshCw size={18} />
        <span className="hidden-mobile">Generate (Space)</span>
      </button>
      
      <div className="toolbar-divider"></div>
      
      <button className="toolbar-btn" onClick={toggleTheme} title="Toggle Light/Dark Theme">
        {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
      </button>
    </div>
  );
};

export default Toolbar;
