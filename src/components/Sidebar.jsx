import React from 'react';
import { NavLink } from 'react-router-dom';
import { MdDashboard, MdListAlt, MdInsertChartOutlined, MdSettings } from 'react-icons/md';
import { RiWaterFlashLine } from 'react-icons/ri';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const links = [
    { name: 'Dashboard', path: '/', icon: <MdDashboard size={20} /> },
    { name: 'Transactions', path: '/transactions', icon: <MdListAlt size={20} /> },
    { name: 'Analytics', path: '/analytics', icon: <MdInsertChartOutlined size={20} /> },
    { name: 'Settings', path: '/settings', icon: <MdSettings size={20} /> }
  ];

  const sidebarStyle = {
    width: '260px',
    backgroundColor: 'var(--bg-secondary)',
    borderRight: '1px solid var(--border-color)',
    height: '100vh',
    position: 'fixed',
    top: 0,
    left: 0,
    display: 'flex',
    flexDirection: 'column',
    zIndex: 100,
    transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
    transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
  };

  return (
    <>
      <div style={sidebarStyle} className="sidebar-responsive">
        <div style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ backgroundColor: 'var(--accent-color)', color: '#fff', padding: '8px', borderRadius: '8px', display: 'flex' }}>
            <RiWaterFlashLine size={22} />
          </div>
          <span style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-primary)', letterSpacing: '-0.5px' }}>ExpenseFlow</span>
        </div>

        <nav style={{ padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => { if (window.innerWidth <= 768) toggleSidebar(); }}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontSize: '14px',
                fontWeight: '500',
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                backgroundColor: isActive ? 'var(--bg-primary)' : 'transparent',
                border: isActive ? '1px solid var(--border-color)' : '1px solid transparent'
              })}
            >
              {link.icon}
              {link.name}
            </NavLink>
          ))}
        </nav>
      </div>
      {isOpen && (
        <div 
          onClick={toggleSidebar} 
          style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(0,0,0,0.3)', zIndex: 99 }}
          className="sidebar-overlay"
        />
      )}
      <style>{`
        @media (min-width: 769px) {
          .sidebar-responsive { transform: translateX(0) !important; }
          .sidebar-overlay { display: none !important; }
        }
      `}</style>
    </>
  );
};

export default Sidebar;