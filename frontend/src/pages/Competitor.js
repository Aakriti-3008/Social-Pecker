import { useState } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Target, Search, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Competitor = () => {
  const [username, setUsername] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!username) {
      toast.error('Please enter a username');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.get(`${API}/analytics/competitor/${username}`);
      setAnalysis(response.data);
      toast.success('Analysis completed!');
    } catch (error) {
      console.error('Error analyzing competitor:', error);
      toast.error('Failed to analyze competitor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container} data-testid="competitor-container">
      <Sidebar />
      <main style={styles.content} data-testid="competitor-content">
        <div style={styles.header}>
          <h1 style={styles.title} data-testid="page-title">
            <Target className="inline w-8 h-8 mr-3" style={{color: '#FF6B9D'}} />
            Competitor Analysis
          </h1>
          <p style={styles.subtitle} data-testid="page-subtitle">
            Analyze competitors and learn from their strategies
          </p>
        </div>

        <div style={styles.searchSection} className="glass-light" data-testid="search-section">
          <div style={styles.searchForm}>
            <Label htmlFor="username" style={styles.label}>Instagram Username</Label>
            <div style={styles.searchRow}>
              <Input
                id="username"
                data-testid="username-input"
                placeholder="Enter @username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={styles.input}
              />
              <Button 
                onClick={handleAnalyze} 
                disabled={loading}
                className="btn-primary"
                style={styles.searchButton}
                data-testid="analyze-btn"
              >
                <Search className="w-5 h-5 mr-2" />
                {loading ? 'Analyzing...' : 'Analyze'}
              </Button>
            </div>
          </div>
        </div>

        {analysis && (
          <div style={styles.resultsSection} data-testid="results-section">
            <div style={styles.resultsGrid}>
              <div style={styles.statCard} className="glass-light" data-testid="followers-card">
                <div style={styles.statLabel}>Followers</div>
                <div style={styles.statValue}>{analysis.followers.toLocaleString()}</div>
              </div>

              <div style={styles.statCard} className="glass-light" data-testid="engagement-card">
                <div style={styles.statLabel}>Engagement Rate</div>
                <div style={styles.statValue}>{analysis.engagement_rate}%</div>
              </div>

              <div style={styles.statCard} className="glass-light" data-testid="likes-card">
                <div style={styles.statLabel}>Avg. Likes</div>
                <div style={styles.statValue}>{analysis.avg_likes.toLocaleString()}</div>
              </div>

              <div style={styles.statCard} className="glass-light" data-testid="posting-card">
                <div style={styles.statLabel}>Posting Frequency</div>
                <div style={styles.statValue}>{analysis.posting_frequency}</div>
              </div>
            </div>

            <div style={styles.detailsSection}>
              <div style={styles.detailCard} className="glass-light" data-testid="content-types">
                <h3 style={styles.detailTitle}>Top Content Types</h3>
                <div style={styles.detailList}>
                  {analysis.top_content_types.map((type, index) => (
                    <div key={index} style={styles.detailItem}>{type}</div>
                  ))}
                </div>
              </div>

              <div style={styles.detailCard} className="glass-light" data-testid="hashtags">
                <h3 style={styles.detailTitle}>Top Hashtags</h3>
                <div style={styles.hashtagList}>
                  {analysis.top_hashtags.map((tag, index) => (
                    <span key={index} style={styles.hashtag}>{tag}</span>
                  ))}
                </div>
              </div>

              <div style={styles.detailCard} className="glass-light" data-testid="post-times">
                <h3 style={styles.detailTitle}>Best Post Times</h3>
                <div style={styles.detailList}>
                  {analysis.best_post_times.map((time, index) => (
                    <div key={index} style={styles.detailItem}>{time}</div>
                  ))}
                </div>
              </div>
            </div>

            <div style={styles.trendCard} className="glass-light" data-testid="growth-trend">
              <TrendingUp className="w-6 h-6" style={{color: '#4F9CF9'}} />
              <div>
                <div style={styles.trendLabel}>Growth Trend</div>
                <div style={styles.trendValue}>{analysis.growth_trend}</div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    minHeight: '100vh',
    background: '#F9FAFB'
  },
  content: {
    flex: 1,
    padding: '40px',
    marginLeft: '280px',
    overflowY: 'auto'
  },
  header: {
    marginBottom: '40px'
  },
  title: {
    fontSize: '36px',
    fontWeight: '700',
    color: '#111827',
    marginBottom: '8px',
    display: 'flex',
    alignItems: 'center'
  },
  subtitle: {
    fontSize: '16px',
    color: '#6B7280'
  },
  searchSection: {
    padding: '32px',
    marginBottom: '32px',
    borderRadius: '16px',
    background: 'rgba(255,255,255,0.9)',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
    backdropFilter: 'blur(12px)'
  },
  searchForm: {
    maxWidth: '600px'
  },
  label: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#111827',
    marginBottom: '12px',
    display: 'block'
  },
  searchRow: {
    display: 'flex',
    gap: '16px'
  },
  input: {
    flex: 1,
    padding: '12px 16px',
    background: '#FFFFFF',
    border: '1px solid #D1D5DB',
    borderRadius: '12px',
    color: '#111827',
    fontSize: '14px'
  },
  searchButton: {
    padding: '12px 24px',
    display: 'flex',
    alignItems: 'center',
    borderRadius: '12px',
    background: '#FF6B9D',
    color: '#FFFFFF',
    border: 'none',
    cursor: 'pointer'
  },
  resultsSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  resultsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px'
  },
  statCard: {
    padding: '24px',
    textAlign: 'center',
    borderRadius: '16px',
    background: 'rgba(255,255,255,0.9)',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
    backdropFilter: 'blur(12px)'
  },
  statLabel: {
    fontSize: '14px',
    color: '#6B7280',
    marginBottom: '8px'
  },
  statValue: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#111827'
  },
  detailsSection: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '24px'
  },
  detailCard: {
    padding: '24px',
    borderRadius: '16px',
    background: 'rgba(255,255,255,0.9)',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
    backdropFilter: 'blur(12px)'
  },
  detailTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#111827',
    marginBottom: '16px'
  },
  detailList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  detailItem: {
    fontSize: '14px',
    color: '#4B5563',
    padding: '8px',
    borderRadius: '8px',
    background: '#F3F4F6'
  },
  hashtagList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px'
  },
  hashtag: {
    padding: '8px 16px',
    background: 'rgba(79, 156, 249, 0.1)',
    color: '#4F9CF9',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '500'
  },
  trendCard: {
    padding: '24px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    borderRadius: '16px',
    background: 'rgba(255,255,255,0.9)',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
    backdropFilter: 'blur(12px)'
  },
  trendLabel: {
    fontSize: '14px',
    color: '#6B7280',
    marginBottom: '4px'
  },
  trendValue: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#4F9CF9'
  }
};

export default Competitor;
