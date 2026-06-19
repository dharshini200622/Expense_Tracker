import React from 'react';
import { useLocation } from 'react-router-dom';
import { MdMenu, MdLightMode, MdDarkMode } from 'react-icons/md';
import { useTheme } from '../context/ThemeContext';

const Header = ({ toggleSidebar }) => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const getTitle = () => {
    switch (location.pathname) {
      case '/': return 'Dashboard';
      case '/transactions': return 'Transactions';
      case '/analytics': return 'Analytics';
      case '/settings': return 'Settings';
      default: return 'ExpenseFlow';
    }
  };

  return (
    <header style={{
      height: '70px',
      backgroundColor: 'var(--bg-secondary)',
      borderBottom: '1px solid var(--border-color)',
      padding: '0 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 90
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button className="menu-btn" onClick={toggleSidebar} style={{
          background: 'none',
          border: 'none',
          color: 'var(--text-primary)',
          cursor: 'pointer',
          display: 'none',
          alignItems: 'center'
        }}>
          <MdMenu size={24} />
        </button>
        <h1 style={{ fontSize: '20px', fontWeight: '600', color: 'var(--text-primary)' }}>{getTitle()}</h1>
      </div>

      <button onClick={toggleTheme} style={{
        background: 'none',
        border: '1px solid var(--border-color)',
        borderRadius: '8px',
        width: '38px',
        height: '38px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        color: 'var(--text-primary)'
      }}>
        {theme === 'light' ? <MdDarkMode size={20} /> : <MdLightMode size={20} />}
      </button>

      <style>{`
        @media (max-width: 768px) {
          .menu-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
};

export default Header;