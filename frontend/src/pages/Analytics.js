import { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp } from 'lucide-react';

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
            <div style={styles.chartSection} className="glass" data-testid="engagement-chart">
              <h2 style={styles.chartTitle}>Engagement Overview</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                  <XAxis dataKey="name" stroke="#A8B3CF" />
                  <YAxis stroke="#A8B3CF" />
                  <Tooltip contentStyle={{background: '#1A1F2E', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '8px'}} />
                  <Line type="monotone" dataKey="engagement" stroke="#4F9CF9" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div style={styles.chartSection} className="glass" data-testid="likes-comments-chart">
              <h2 style={styles.chartTitle}>Likes & Comments</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                  <XAxis dataKey="name" stroke="#A8B3CF" />
                  <YAxis stroke="#A8B3CF" />
                  <Tooltip contentStyle={{background: '#1A1F2E', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '8px'}} />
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
    background: '#0A0F1C'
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
    color: '#E8EDF4',
    marginBottom: '8px'
  },
  subtitle: {
    fontSize: '16px',
    color: '#A8B3CF'
  },
  chartSection: {
    padding: '32px',
    marginBottom: '32px'
  },
  chartTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#E8EDF4',
    marginBottom: '24px'
  }
};

export default Analytics;
