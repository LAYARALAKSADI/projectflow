import { useState } from 'react';
import { Layout, Search, Bell, Plus, Star, BarChart3 } from 'lucide-react';

const Header = ({ onAddTask }) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [activeNav, setActiveNav] = useState('board');

  const navItems = [
    { id: 'board', label: 'Board', icon: Layout },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'starred', label: 'Starred', icon: Star },
  ];

  return (
    <header style={styles.header}>
      {/* Left - Logo & Navigation */}
      <div style={styles.leftSection}>
        <div style={styles.logoContainer}>
          <div style={styles.logoIcon}>
            <Layout size={22} color="#fff" />
          </div>
          <h1 style={styles.logoText}>ProjectFlow</h1>
        </div>

        <nav style={styles.nav}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                style={{
                  ...styles.navItem,
                  background: isActive ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                  color: isActive ? '#e5e7eb' : '#6b7280',
                  border: isActive ? '1px solid rgba(99, 102, 241, 0.3)' : '1px solid transparent',
                }}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Center - Search */}
      <div style={styles.centerSection}>
        <div style={{
          ...styles.searchContainer,
          borderColor: isSearchFocused ? 'rgba(99, 102, 241, 0.6)' : 'rgba(255,255,255,0.08)',
          boxShadow: isSearchFocused ? '0 0 0 3px rgba(99, 102, 241, 0.1)' : 'none',
        }}>
          <Search size={18} color="#6b7280" />
          <input
            type="text"
            placeholder="Search tasks..."
            style={styles.searchInput}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
          />
          <span style={styles.searchShortcut}>⌘K</span>
        </div>
      </div>

      {/* Right - Actions */}
      <div style={styles.rightSection}>
        <button style={styles.iconButton} title="Notifications">
          <Bell size={20} color="#9ca3af" />
          <span style={styles.notificationDot} />
        </button>

        <button 
          style={styles.createButton}
          onClick={onAddTask}
        >
          <Plus size={18} />
          <span>New Task</span>
        </button>
      </div>
    </header>
  );
};

const styles = {
  header: {
    background: 'rgba(10, 10, 15, 0.85)',
    backdropFilter: 'blur(30px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    padding: '0 2rem',
    height: '72px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    gap: '2rem',
  },
  leftSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '2rem',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  logoIcon: {
    width: '40px',
    height: '40px',
    borderRadius: '12px',
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 24px rgba(99, 102, 241, 0.3)',
  },
  logoText: {
    fontSize: '1.25rem',
    fontWeight: 700,
    color: '#ffffff',
    letterSpacing: '-0.5px',
  },
  nav: {
    display: 'flex',
    gap: '0.5rem',
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.5rem 0.9rem',
    borderRadius: '10px',
    fontSize: '0.85rem',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    fontFamily: 'Plus Jakarta Sans, sans-serif',
    letterSpacing: '-0.2px',
    border: '1px solid transparent',
    background: 'transparent',
  },
  centerSection: {
    flex: 1,
    maxWidth: '460px',
  },
  searchContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1.5px solid rgba(255,255,255,0.08)',
    borderRadius: '12px',
    padding: '0.55rem 1rem',
    transition: 'all 0.3s ease',
  },
  searchInput: {
    flex: 1,
    background: 'none',
    border: 'none',
    color: '#e5e7eb',
    fontSize: '0.9rem',
    outline: 'none',
    fontFamily: 'Plus Jakarta Sans, sans-serif',
  },
  searchShortcut: {
    padding: '0.2rem 0.5rem',
    background: 'rgba(255,255,255,0.06)',
    borderRadius: '6px',
    fontSize: '0.75rem',
    color: '#6b7280',
    fontWeight: 500,
  },
  rightSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  iconButton: {
    width: '40px',
    height: '40px',
    borderRadius: '12px',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    transition: 'all 0.2s ease',
  },
  notificationDot: {
    position: 'absolute',
    top: '8px',
    right: '8px',
    width: '7px',
    height: '7px',
    borderRadius: '50%',
    background: '#ef4444',
    border: '2px solid #0a0a0f',
  },
  createButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.55rem 1.2rem',
    borderRadius: '12px',
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    border: 'none',
    color: '#ffffff',
    fontSize: '0.85rem',
    fontWeight: 600,
    cursor: 'pointer',
    boxShadow: '0 4px 16px rgba(99, 102, 241, 0.3)',
    transition: 'all 0.3s ease',
    letterSpacing: '-0.2px',
  },
};

export default Header;