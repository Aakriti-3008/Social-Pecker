import { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { TrendingUp, Music, Hash, Play } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Trending = () => {
  const [trendingReels, setTrendingReels] = useState([]);
  const [trendingAudios, setTrendingAudios] = useState([]);
  const [trendingHashtags, setTrendingHashtags] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedTab, setSelectedTab] = useState('reels');
  const [selectedCard, setSelectedCard] = useState(null);

  useEffect(() => {
    fetchTrendingData();
  }, []);

  const fetchTrendingData = async () => {
    try {
      const [reels, audios, hashtags] = await Promise.all([
        axios.get(`${API}/trending/reels`),
        axios.get(`${API}/trending/audios`),
        axios.get(`${API}/trending/hashtags`)
      ]);

      setTrendingReels(reels.data.trending_reels);
      setTrendingAudios(audios.data.trending_audios);
      setTrendingHashtags(hashtags.data.trending_hashtags);
    } catch (error) {
      console.error('Error fetching trending data:', error);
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
    <div style={styles.container} data-testid="trending-container">
      <Sidebar />
      <main style={styles.content} data-testid="trending-content">
        <div style={styles.header}>
          <h1 style={styles.title} data-testid="page-title">
            <TrendingUp className="inline w-8 h-8 mr-3" style={{color: '#9D50FF'}} />
            Trending Content
          </h1>
          <p style={styles.subtitle} data-testid="page-subtitle">
            Discover what's viral right now and stay ahead of trends
          </p>
        </div>

        <Tabs 
          value={selectedTab} 
          onValueChange={(value) => { setSelectedTab(value); setSelectedCard(null); }} 
          style={styles.tabs} 
          data-testid="trending-tabs"
        >
          <TabsList style={styles.tabsList}>
            <TabsTrigger value="reels" style={styles.tabTrigger} data-testid="tab-reels">
              <Play className="w-4 h-4 mr-2" /> Reels
            </TabsTrigger>
            <TabsTrigger value="audios" style={styles.tabTrigger} data-testid="tab-audios">
              <Music className="w-4 h-4 mr-2" /> Audios
            </TabsTrigger>
            <TabsTrigger value="hashtags" style={styles.tabTrigger} data-testid="tab-hashtags">
              <Hash className="w-4 h-4 mr-2" /> Hashtags
            </TabsTrigger>
          </TabsList>

          {/* Reels */}
          <TabsContent value="reels" data-testid="reels-content">
            <div style={styles.grid}>
              {trendingReels.map((reel) => (
                <div
                  key={reel.id}
                  style={{
                    ...styles.reelCard,
                    border: selectedCard === reel.id ? '2px solid #9D50FF' : '2px solid transparent',
                    background: selectedCard === reel.id ? 'rgba(157, 80, 255, 0.1)' : 'rgba(255, 255, 255, 0.03)'
                  }}
                  className="glass card-hover"
                  data-testid="reel-card"
                  onClick={() => setSelectedCard(reel.id)}
                >
                  <div style={styles.reelImage}>
                    <img src={reel.thumbnail} alt={reel.username} style={styles.thumbnail} />
                    <div style={styles.overlay}>
                      <Play className="w-12 h-12" style={{color: 'white'}} />
                    </div>
                  </div>
                  <div style={styles.reelInfo}>
                    <div style={styles.username}>@{reel.username}</div>
                    <div style={styles.stats}>
                      <span>{(reel.views / 1000000).toFixed(1)}M views</span>
                      <span>{(reel.likes / 1000).toFixed(0)}K likes</span>
                    </div>
                    <div style={styles.trendScore}>
                      Trend Score: {reel.trend_score}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Audios */}
          <TabsContent value="audios" data-testid="audios-content">
            <div style={styles.listContainer}>
              {trendingAudios.map((audio) => (
                <div
                  key={audio.id}
                  style={{
                    ...styles.audioCard,
                    border: selectedCard === audio.id ? '2px solid #FF6B9D' : '2px solid transparent',
                    background: selectedCard === audio.id ? 'rgba(255, 107, 157, 0.1)' : 'rgba(255, 255, 255, 0.03)'
                  }}
                  className="glass card-hover"
                  data-testid="audio-card"
                  onClick={() => setSelectedCard(audio.id)}
                >
                  <div style={styles.audioIcon}>
                    <Music className="w-6 h-6" style={{color: '#FF6B9D'}} />
                  </div>
                  <div style={styles.audioInfo}>
                    <div style={styles.audioTitle}>{audio.title}</div>
                    <div style={styles.audioArtist}>{audio.artist}</div>
                  </div>
                  <div style={styles.audioStats}>
                    <div style={styles.usageCount}>{(audio.usage_count / 1000).toFixed(0)}K uses</div>
                    <div style={styles.trendScore}>Score: {audio.trend_score}</div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Hashtags */}
          <TabsContent value="hashtags" data-testid="hashtags-content">
            <div style={styles.hashtagGrid}>
              {trendingHashtags.map((tag, index) => (
                <div
                  key={index}
                  style={{
                    ...styles.hashtagCard,
                    border: selectedCard === index ? '2px solid #4F9CF9' : '2px solid transparent',
                    background: selectedCard === index ? 'rgba(79, 156, 249, 0.1)' : 'rgba(255, 255, 255, 0.03)'
                  }}
                  className="glass card-hover"
                  data-testid="hashtag-card"
                  onClick={() => setSelectedCard(index)}
                >
                  <Hash className="w-8 h-8" style={{color: '#4F9CF9', marginBottom: '12px'}} />
                  <div style={styles.hashtagText}>{tag.tag}</div>
                  <div style={styles.hashtagStats}>
                    <div>{(tag.posts_count / 1000000).toFixed(1)}M posts</div>
                    <div>{tag.engagement}% engagement</div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

const styles = {
  container: { display: 'flex', minHeight: '100vh', background: '#FFFFFF' },
  content: { flex: 1, padding: '40px', marginLeft: '280px', overflowY: 'auto' },
  header: { marginBottom: '40px' },
  title: { fontSize: '36px', fontWeight: '700', color: '#111827', marginBottom: '8px', display: 'flex', alignItems: 'center' },
  subtitle: { fontSize: '16px', color: '#6B7280' },
  loading: { textAlign: 'center', fontSize: '18px', color: '#6B7280', padding: '60px' },
  tabs: { width: '100%' },
  tabsList: { marginBottom: '32px', display: 'flex', gap: '8px' },
  tabTrigger: { padding: '12px 24px', borderRadius: '12px', display: 'flex', alignItems: 'center' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' },
  reelCard: { overflow: 'hidden', cursor: 'pointer', borderRadius: '16px', transition: 'all 0.3s' },
  reelImage: { position: 'relative', width: '100%', height: '360px', overflow: 'hidden', borderRadius: '16px 16px 0 0' },
  thumbnail: { width: '100%', height: '100%', objectFit: 'cover' },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'opacity 0.2s' },
  reelInfo: { padding: '16px' },
  username: { fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '8px' },
  stats: { display: 'flex', gap: '16px', fontSize: '13px', color: '#6B7280', marginBottom: '8px' },
  trendScore: { fontSize: '13px', color: '#9D50FF', fontWeight: '500' },
  listContainer: { display: 'flex', flexDirection: 'column', gap: '16px' },
  audioCard: { padding: '20px', display: 'flex', alignItems: 'center', gap: '16px', borderRadius: '12px', transition: 'all 0.3s', cursor: 'pointer' },
  audioIcon: { width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255, 107, 157, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  audioInfo: { flex: 1 },
  audioTitle: { fontSize: '16px', fontWeight: '600', color: '#111827', marginBottom: '4px' },
  audioArtist: { fontSize: '14px', color: '#6B7280' },
  audioStats: { textAlign: 'right' },
  usageCount: { fontSize: '14px', color: '#111827', fontWeight: '500', marginBottom: '4px' },
  hashtagGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' },
  hashtagCard: { padding: '24px', textAlign: 'center', borderRadius: '12px', transition: 'all 0.3s', cursor: 'pointer' },
  hashtagText: { fontSize: '20px', fontWeight: '600', color: '#111827', marginBottom: '12px' },
  hashtagStats: { fontSize: '13px', color: '#6B7280', display: 'flex', flexDirection: 'column', gap: '4px' }
};

export default Trending;
