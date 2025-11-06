import { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import { Calendar as CalendarIcon, Plus } from 'lucide-react';
import { Button } from '../components/ui/button';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ContentCalendar = () => {
  const [scheduledContent, setScheduledContent] = useState([]);
  const [bestTimes, setBestTimes] = useState([]);
  const userId = localStorage.getItem('user_id');

  useEffect(() => {
    fetchScheduledContent();
    fetchBestTimes();
  }, []);

  const fetchScheduledContent = async () => {
    try {
      const response = await axios.get(`${API}/schedule/${userId}`);
      setScheduledContent(response.data.scheduled_content);
    } catch (error) {
      console.error('Error fetching scheduled content:', error);
    }
  };

  const fetchBestTimes = async () => {
    try {
      const response = await axios.get(`${API}/insights/best-time-to-post/${userId}`);
      setBestTimes(response.data.best_posting_times);
    } catch (error) {
      console.error('Error fetching best times:', error);
    }
  };

  return (
    <div style={styles.container} data-testid="calendar-container">
      <Sidebar />
      <main style={styles.content} data-testid="calendar-content">
        <div style={styles.header}>
          <div>
            <h1 style={styles.title} data-testid="page-title">
              <CalendarIcon className="inline w-8 h-8 mr-3" style={{color: '#4F9CF9'}} />
              Content Calendar
            </h1>
            <p style={styles.subtitle} data-testid="page-subtitle">Schedule and manage your content strategy</p>
          </div>
          <Button className="btn-primary" style={styles.addButton} data-testid="add-content-btn">
            <Plus className="w-5 h-5 mr-2" /> Schedule Content
          </Button>
        </div>

        <div style={styles.grid}>
          {/* Best Times Section */}
          <div style={styles.card} className="glass-light" data-testid="best-times-section">
            <h2 style={styles.cardTitle}>Best Times to Post</h2>
            <div style={styles.timesGrid}>
              {bestTimes.map((time, index) => (
                <div key={index} style={styles.timeCard} data-testid={`time-slot-${index}`}>
                  <div style={styles.day}>{time.day}</div>
                  <div style={styles.time}>{time.time}</div>
                  <div style={styles.score}>Score: {time.engagement_score}/10</div>
                </div>
              ))}
            </div>
          </div>

          {/* Scheduled Content */}
          <div style={styles.card} className="glass-light" data-testid="scheduled-content">
            <h2 style={styles.cardTitle}>Scheduled Posts</h2>
            {scheduledContent.length > 0 ? (
              <div style={styles.contentList}>
                {scheduledContent.map((content) => (
                  <div key={content.id} style={styles.contentItem} data-testid="scheduled-item">
                    <div style={styles.contentType}>{content.content_type}</div>
                    <div style={styles.contentCaption}>{content.caption}</div>
                    <div style={styles.contentTime}>{new Date(content.scheduled_time).toLocaleString()}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={styles.emptyState} data-testid="empty-state">
                <CalendarIcon className="w-12 h-12" style={{color: '#4F9CF9', opacity: 0.3}} />
                <p style={styles.emptyText}>No scheduled content yet</p>
              </div>
            )}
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
    background: '#F9FAFB'
  },
  content: {
    flex: 1,
    padding: '40px',
    marginLeft: '280px',
    overflowY: 'auto'
  },
  header: {
    marginBottom: '40px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start'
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
  addButton: {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 24px',
    borderRadius: '12px',
    background: '#4F9CF9',
    color: '#FFFFFF',
    border: 'none',
    cursor: 'pointer'
  },
  grid: {
    display: 'grid',
    gap: '32px'
  },
  card: {
    padding: '32px',
    borderRadius: '16px',
    background: 'rgba(255,255,255,0.9)',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
    backdropFilter: 'blur(12px)'
  },
  cardTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#111827',
    marginBottom: '24px'
  },
  timesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px'
  },
  timeCard: {
    padding: '20px',
    background: '#F3F4F6',
    borderRadius: '12px',
    textAlign: 'center'
  },
  day: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#111827',
    marginBottom: '8px'
  },
  time: {
    fontSize: '14px',
    color: '#6B7280',
    marginBottom: '8px'
  },
  score: {
    fontSize: '13px',
    color: '#4F9CF9',
    fontWeight: '500'
  },
  contentList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  contentItem: {
    padding: '16px',
    background: '#F3F4F6',
    borderRadius: '12px'
  },
  contentType: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#4F9CF9',
    textTransform: 'uppercase',
    marginBottom: '8px'
  },
  contentCaption: {
    fontSize: '14px',
    color: '#111827',
    marginBottom: '8px',
    lineHeight: '1.5'
  },
  contentTime: {
    fontSize: '12px',
    color: '#6B7280'
  },
  emptyState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '60px',
    gap: '16px'
  },
  emptyText: {
    color: '#6B7280',
    fontSize: '14px'
  }
};

export default ContentCalendar;
