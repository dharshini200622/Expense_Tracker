import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useExpenses } from '../context/ExpenseContext';
import { MdDarkMode, MdLightMode, MdDeleteForever } from 'react-icons/md';

const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const { clearAllData } = useExpenses();

  const handleClear = () => {
    if (window.confirm('Are you absolutely sure you want to clear your local cache configuration metrics? This operation cannot be reversed.')) {
      clearAllData();
      alert('Data successfully purged.');
    }
  };

  return (
    <div style={{ maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '24px', borderRadius: 'var(--radius)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow)' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>Visual Display System</h3>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px' }}>Manage the UI presentation interface context wrapper elements color scheme parameters.</p>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', border: '1px solid var(--border-color)', borderRadius: '8px', backgroundColor: 'var(--bg-primary)' }}>
          <div>
            <p style={{ fontSize: '14px', fontWeight: '500' }}>{theme === 'light' ? 'Light Mode Enabled' : 'Dark Mode Enabled'}</p>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Toggle dark or light mode view properties.</span>
          </div>
          <button onClick={toggleTheme} style={{
            display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '6px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', cursor: 'pointer', fontWeight: '500', fontSize: '13px'
          }}>
            {theme === 'light' ? <MdDarkMode /> : <MdLightMode />}
            Switch
          </button>
        </div>
      </div>

      <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '24px', borderRadius: 'var(--radius)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow)' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px', color: 'var(--danger)' }}>Critical Zone</h3>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px' }}>Purge state allocations from volatile memory stores permanently.</p>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', border: '1px dashed var(--danger)', borderRadius: '8px', backgroundColor: 'rgba(239, 68, 68, 0.05)' }}>
          <div>
            <p style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>Purge Ledger Matrix</p>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Deletes completely all application states.</span>
          </div>
          <button onClick={handleClear} style={{
            display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '6px', border: 'none', backgroundColor: 'var(--danger)', color: '#fff', cursor: 'pointer', fontWeight: '600', fontSize: '13px'
          }}>
            <MdDeleteForever size={16} />
            Wipe Storage
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;