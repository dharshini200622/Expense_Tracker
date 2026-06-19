import React from 'react';

const StatCard = ({ title, value, type, icon }) => {
  const valueColor = () => {
    if (type === 'income') return 'var(--success)';
    if (type === 'expense') return 'var(--danger)';
    return 'var(--text-primary)';
  };

  return (
    <div style={{
      backgroundColor: 'var(--bg-secondary)',
      borderRadius: 'var(--radius)',
      border: '1px solid var(--border-color)',
      padding: '24px',
      boxShadow: 'var(--shadow)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flex: 1,
      minWidth: '240px'
    }}>
      <div>
        <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.5px' }}>
          {title}
        </p>
        <h3 style={{ fontSize: '28px', fontWeight: '700', color: valueColor(), letterSpacing: '-0.5px' }}>
          ${Number(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </h3>
      </div>
      <div style={{
        backgroundColor: 'var(--bg-primary)',
        color: valueColor(),
        padding: '12px',
        borderRadius: '10px',
        display: 'flex',
        border: '1px solid var(--border-color)'
      }}>
        {icon}
      </div>
    </div>
  );
};

export default StatCard;