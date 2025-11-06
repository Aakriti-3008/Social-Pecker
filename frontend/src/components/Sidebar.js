import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, BarChart3, Sparkles, MessageCircle, TrendingUp, Calendar, Target, LogOut } from 'lucide-react';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { icon: <LayoutDashboard className="w-5 h-5" />, label: 'Dashboard', path: '/dashboard', testId: 'nav-dashboard' },
    { icon: <BarChart3 className="w-5 h-5" />, label: 'Analytics', path: '/analytics', testId: 'nav-analytics' },
    { icon: <Sparkles className="w-5 h-5" />, label: 'Script Generator', path: '/script-generator', testId: 'nav-script' },
    { icon: <MessageCircle className="w-5 h-5" />, label: 'Caption Generator', path: '/caption-generator', testId: 'nav-caption' },
    { icon: <TrendingUp className="w-5 h-5" />, label: 'Trending', path: '/trending', testId: 'nav-trending' },
    { icon: <Calendar className="w-5 h-5" />, label: 'Content Calendar', path: '/calendar', testId: 'nav-calendar' },
    { icon: <Target className="w-5 h-5" />, label: 'Competitor', path: '/competitor', testId: 'nav-competitor' }
  ];

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <aside style={styles.sidebar} data-testid="sidebar">
      <div style={styles.logo} data-testid="sidebar-logo">
        <img src="/logoimg.png" alt="SocialPecker" style={styles.logoImage} />
        <span style={styles.logoText}>SocialPecker</span>
      </div>

      <nav style={styles.nav} data-testid="sidebar-nav">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <div
              key={item.path}
              onClick={() => navigate(item.path)}
              style={{
                ...styles.navItem,
                ...(isActive ? styles.navItemActive : {}),
              }}
              data-testid={item.testId}
            >
              <span style={isActive ? { color: '#4F9CF9' } : { color: '#374151' }}>{item.icon}</span>
              <span style={styles.navLabel}>{item.label}</span>
            </div>
          );
        })}
      </nav>

      <div style={styles.bottom}>
        <div
          onClick={handleLogout}
          style={styles.logoutButton}
          data-testid="logout-btn"
        >
          <LogOut className="w-5 h-5" style={{ color: '#EF4444' }} />
          <span>Logout</span>
        </div>
      </div>
    </aside>
  );
};

const styles = {
  sidebar: {
    position: 'fixed',
    left: 0,
    top: 0,
    bottom: 0,
    width: '280px',
    background: 'rgba(255, 255, 255, 0.85)',
    backdropFilter: 'blur(12px)',
    borderRight: '1px solid rgba(0, 0, 0, 0.05)',
    display: 'flex',
    flexDirection: 'column',
    padding: '24px 0',
    zIndex: 100,
    boxShadow: '2px 0 12px rgba(0,0,0,0.04)',
    transition: 'all 0.3s ease-in-out'
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px', 
    padding: '0 24px',
    marginBottom: '20px'
  },
  logoImage: {
    height: '80px', 
    width: '80px',  
    objectFit: 'contain'
  },
  logoText: {
    fontSize: '22px',
    marginLeft: '-27px',
    fontWeight: '700',
    color: '#111827',
    fontFamily: 'Space Grotesk, sans-serif'
  },
  nav: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    padding: '0 16px',
    overflowY: 'auto'
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '14px 16px',
    borderRadius: '12px',
    color: '#6B7280',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    fontSize: '15px',
    fontWeight: '500',
    background: 'rgba(255, 255, 255, 0.2)',
  },
  navItemActive: {
    background: 'rgba(79, 156, 249, 0.15)',
    color: '#4F9CF9',
    boxShadow: '0 2px 10px rgba(79, 156, 249, 0.2)'
  },
  navLabel: {
    flex: 1,
    color: 'inherit'
  },
  bottom: {
    padding: '0 24px',
    marginTop: '16px'
  },
  logoutButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '14px 16px',
    borderRadius: '12px',
    color: '#EF4444',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    fontSize: '15px',
    fontWeight: '500',
    background: 'rgba(254, 202, 202, 0.15)',
    backdropFilter: 'blur(8px)'
  }
};


export default Sidebar;
