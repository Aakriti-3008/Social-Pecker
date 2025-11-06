import { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Analytics = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem('user_id');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get(`${API}/analytics/posts/${userId}`);
      setPosts(response.data.posts);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const chartData = posts.map(post => ({
    name: `Post ${post.id.split('_')[1]}`,
    likes: post.likes,
    comments: post.comments,
    engagement: post.engagement_rate
  }));

  return (
    <div style={styles.container} data-testid="analytics-container">
      <Sidebar />
      <main style={styles.content} data-testid="analytics-content">
        <div style={styles.header}>
          <h1 style={styles.title} data-testid="page-title">Post Performance Analytics</h1>
          <p style={styles.subtitle} data-testid="page-subtitle">Track your content performance and engagement</p>
        </div>

        {!loading && (
          <>
            <div style={styles.chartSection} className="glass-light" data-testid="engagement-chart">
              <h2 style={styles.chartTitle}>Engagement Overview</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                  <XAxis dataKey="name" stroke="#374151" />
                  <YAxis stroke="#374151" />
                  <Tooltip contentStyle={{background: '#ffffff', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '8px', color: '#111827'}} />
                  <Line type="monotone" dataKey="engagement" stroke="#4F9CF9" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div style={styles.chartSection} className="glass-light" data-testid="likes-comments-chart">
              <h2 style={styles.chartTitle}>Likes & Comments</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                  <XAxis dataKey="name" stroke="#374151" />
                  <YAxis stroke="#374151" />
                  <Tooltip contentStyle={{background: '#ffffff', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '8px', color: '#111827'}} />
                  <Bar dataKey="likes" fill="#4F9CF9" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="comments" fill="#FF6B9D" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    minHeight: '100vh',
    background: '#F9FAFB' // light background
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
    marginBottom: '8px'
  },
  subtitle: {
    fontSize: '16px',
    color: '#6B7280'
  },
  chartSection: {
    padding: '32px',
    marginBottom: '32px',
    borderRadius: '16px',
    background: 'rgba(255,255,255,0.9)',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
    backdropFilter: 'blur(12px)',
    transition: 'all 0.3s'
  },
  chartTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#111827',
    marginBottom: '24px'
  }
};

export default Analytics;
