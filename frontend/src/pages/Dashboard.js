import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import { TrendingUp, Users, Heart, MessageCircle, Eye, Target } from 'lucide-react';
import { Button } from '../components/ui/button';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Dashboard = () => {
  const navigate = useNavigate();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem('user_id');

  useEffect(() => {
    if (!userId) {
      navigate('/');
      return;
    }
    fetchAnalytics();
  }, [userId, navigate]);

  const fetchAnalytics = async () => {
    try {
      const response = await axios.get(`${API}/analytics/profile/${userId}`);
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <Sidebar />
        <div style={styles.content}>
          <div className="loading" style={styles.loading}>Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container} data-testid="dashboard-container">
      <Sidebar />
      <main style={styles.content} data-testid="dashboard-content">
        <div style={styles.header}>
          <div>
            <h1 style={styles.title} data-testid="dashboard-title">Dashboard</h1>
            <p style={styles.subtitle} data-testid="dashboard-subtitle">
              Welcome back! Here's your Instagram performance
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={styles.statsGrid} data-testid="stats-grid">
          <div style={styles.statCard} className="glass card-hover" data-testid="followers-stat">
            <div style={{ ...styles.statIcon, background: 'linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)' }}>
              <Users className="w-6 h-6" />
            </div>
            <div style={styles.statContent}>
              <div style={styles.statLabel}>Followers</div>
              <div style={styles.statValue}>{analytics?.followers_count?.toLocaleString()}</div>
              <div style={styles.statGrowth}>+{analytics?.growth_rate}% this week</div>
            </div>
          </div>

          <div style={styles.statCard} className="glass card-hover" data-testid="engagement-stat">
            <div style={{ ...styles.statIcon, background: 'linear-gradient(135deg, #E91E63 0%, #FF6B9D 100%)' }}>
              <Heart className="w-6 h-6" />
            </div>
            <div style={styles.statContent}>
              <div style={styles.statLabel}>Engagement Rate</div>
              <div style={styles.statValue}>{analytics?.engagement_rate}%</div>
              <div style={styles.statGrowth}>Above average</div>
            </div>
          </div>

          <div style={styles.statCard} className="glass card-hover" data-testid="posts-stat">
            <div style={{ ...styles.statIcon, background: 'linear-gradient(135deg, #9D50FF 0%, #7B68EE 100%)' }}>
              <TrendingUp className="w-6 h-6" />
            </div>
            <div style={styles.statContent}>
              <div style={styles.statLabel}>Total Posts</div>
              <div style={styles.statValue}>{analytics?.media_count}</div>
              <div style={styles.statGrowth}>Last 30 days</div>
            </div>
          </div>

          <div style={styles.statCard} className="glass card-hover" data-testid="likes-stat">
            <div style={{ ...styles.statIcon, background: 'linear-gradient(135deg, #FF9800 0%, #FFC107 100%)' }}>
              <Eye className="w-6 h-6" />
            </div>
            <div style={styles.statContent}>
              <div style={styles.statLabel}>Avg. Likes</div>
              <div style={styles.statValue}>{analytics?.avg_likes?.toLocaleString()}</div>
              <div style={styles.statGrowth}>Per post</div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={styles.quickActions} data-testid="quick-actions">
          <h2 style={styles.sectionTitle}>Quick Actions</h2>
          <div style={styles.actionsGrid}>
            <div
              style={styles.actionCard}
              className="glass card-hover"
              onClick={() => navigate('/script-generator')}
              data-testid="action-script-generator"
            >
              <Target className="w-8 h-8" style={{ color: '#3B82F6' }} />
              <h3 style={styles.actionTitle}>Generate Reel Script</h3>
              <p style={styles.actionDesc}>AI-powered scripts based on top creators</p>
            </div>

            <div
              style={styles.actionCard}
              className="glass card-hover"
              onClick={() => navigate('/caption-generator')}
              data-testid="action-caption-generator"
            >
              <MessageCircle className="w-8 h-8" style={{ color: '#E91E63' }} />
              <h3 style={styles.actionTitle}>Create Captions</h3>
              <p style={styles.actionDesc}>Engaging captions with hashtags</p>
            </div>

            <div
              style={styles.actionCard}
              className="glass card-hover"
              onClick={() => navigate('/trending')}
              data-testid="action-trending"
            >
              <TrendingUp className="w-8 h-8" style={{ color: '#9D50FF' }} />
              <h3 style={styles.actionTitle}>Trending Content</h3>
              <p style={styles.actionDesc}>Discover what's viral right now</p>
            </div>
          </div>
        </div>

        {/* Best Posting Times */}
        <div style={styles.insights} data-testid="insights-section">
          <h2 style={styles.sectionTitle}>Best Times to Post</h2>
          <div style={styles.insightsCard} className="glass">
            <div style={styles.timeSlot}>
              <span style={styles.timeLabel}>Highest Engagement</span>
              <span style={styles.timeValue}>{analytics?.best_post_time}</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    minHeight: '100vh',
    background: '#F5F7FA', // light neutral background
  },
  content: {
    flex: 1,
    padding: '40px',
    marginLeft: '280px',
    overflowY: 'auto',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: '24px',
    boxShadow: '0 0 20px rgba(0,0,0,0.05)',
  },
  header: {
    marginBottom: '40px',
  },
  title: {
    fontSize: '36px',
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: '8px',
  },
  subtitle: {
    fontSize: '16px',
    color: '#64748B',
  },
  loading: {
    textAlign: 'center',
    fontSize: '18px',
    color: '#64748B',
    padding: '60px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '24px',
    marginBottom: '48px',
  },
  statCard: {
    padding: '24px',
    display: 'flex',
    gap: '16px',
    alignItems: 'flex-start',
    background: '#FFFFFF',
    borderRadius: '16px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
  },
  statIcon: {
    width: '56px',
    height: '56px',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    flexShrink: 0,
  },
  statContent: {
    flex: 1,
  },
  statLabel: {
    fontSize: '14px',
    color: '#64748B',
    marginBottom: '8px',
  },
  statValue: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: '4px',
  },
  statGrowth: {
    fontSize: '13px',
    color: '#3B82F6',
  },
  quickActions: {
    marginBottom: '48px',
  },
  sectionTitle: {
    fontSize: '24px',
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: '24px',
  },
  actionsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '24px',
  },
  actionCard: {
    padding: '32px',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    background: '#FFFFFF',
    borderRadius: '16px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  },
  actionTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#1E293B',
  },
  actionDesc: {
    fontSize: '14px',
    color: '#64748B',
    lineHeight: '1.5',
  },
  insights: {
    marginBottom: '48px',
  },
  insightsCard: {
    padding: '24px',
    background: '#FFFFFF',
    borderRadius: '16px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
  },
  timeSlot: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeLabel: {
    fontSize: '16px',
    color: '#64748B',
  },
  timeValue: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#3B82F6',
  },
};

export default Dashboard;
