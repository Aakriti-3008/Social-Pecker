import { useState } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { MessageCircle, Loader2, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const CaptionGenerator = () => {
  const [formData, setFormData] = useState({
    topic: '',
    tone: 'engaging',
    hashtag_count: 10,
    ai_model: 'gpt-4o'
  });
  const [captions, setCaptions] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!formData.topic) {
      toast.error('Please enter a topic');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API}/generate/captions`, formData);
      setCaptions(response.data.captions);
      toast.success('Captions generated successfully!');
    } catch (error) {
      console.error('Error generating captions:', error);
      toast.error('Failed to generate captions');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateMore = () => {
    handleGenerate();
  };

  return (
    <div style={styles.container} data-testid="caption-generator-container">
      <Sidebar />
      <main style={styles.content} data-testid="caption-generator-content">
        <div style={styles.header}>
          <h1 style={styles.title} data-testid="page-title">
            <MessageCircle className="inline w-8 h-8 mr-3" style={{color: '#FF6B9D'}} />
            Caption Generator
          </h1>
          <p style={styles.subtitle} data-testid="page-subtitle">
            Create engaging captions with strategic hashtags for maximum reach
          </p>
        </div>

        <div style={styles.formGrid}>
          <div style={styles.formSection} className="glass-light" data-testid="input-form">
            <h2 style={styles.sectionTitle}>Caption Details</h2>
            
            <div style={styles.formGroup}>
              <Label htmlFor="topic" style={styles.label}>Topic</Label>
              <Input
                id="topic"
                data-testid="topic-input"
                placeholder="What's your post about?"
                value={formData.topic}
                onChange={(e) => setFormData({...formData, topic: e.target.value})}
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <Label htmlFor="tone" style={styles.label}>Tone</Label>
              <Select 
                value={formData.tone} 
                onValueChange={(value) => setFormData({...formData, tone: value})}
              >
                <SelectTrigger id="tone" data-testid="tone-select" style={styles.select}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="casual">Casual</SelectItem>
                  <SelectItem value="professional">Professional</SelectItem>
                  <SelectItem value="engaging">Engaging</SelectItem>
                  <SelectItem value="funny">Funny</SelectItem>
                  <SelectItem value="inspirational">Inspirational</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div style={styles.formRow}>
              <div style={styles.formGroup}>
                <Label htmlFor="hashtags" style={styles.label}>Hashtag Count</Label>
                <Input
                  id="hashtags"
                  type="number"
                  data-testid="hashtag-count-input"
                  value={formData.hashtag_count}
                  onChange={(e) => setFormData({...formData, hashtag_count: parseInt(e.target.value)})}
                  style={styles.input}
                  min="5"
                  max="30"
                />
              </div>

              <div style={styles.formGroup}>
                <Label htmlFor="ai-model" style={styles.label}>AI Model</Label>
                <Select 
                  value={formData.ai_model} 
                  onValueChange={(value) => setFormData({...formData, ai_model: value})}
                >
                  <SelectTrigger id="ai-model" data-testid="ai-model-select" style={styles.select}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gpt-4o">GPT-4o</SelectItem>
                    <SelectItem value="claude-3-7-sonnet-20250219">Claude Sonnet 3.5</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button 
              onClick={handleGenerate} 
              disabled={loading}
              className="btn-primary"
              style={{...styles.generateButton, marginTop: '24px'}}
              data-testid="generate-captions-btn"
            >
              {loading ? (
                <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Generating...</>
              ) : (
                <><MessageCircle className="w-5 h-5 mr-2" /> Generate 5 Captions</>
              )}
            </Button>
          </div>

          <div style={styles.outputSection} className="glass-light" data-testid="output-section">
            <div style={styles.outputHeader}>
              <h2 style={styles.sectionTitle}>Generated Captions</h2>
              {captions && (
                <Button 
                  onClick={handleGenerateMore}
                  disabled={loading}
                  className="btn-secondary"
                  style={styles.moreButton}
                  data-testid="generate-more-btn"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Generate More
                </Button>
              )}
            </div>
            {captions ? (
              <Textarea 
                value={captions}
                readOnly
                style={styles.captionOutput}
                data-testid="generated-captions"
              />
            ) : (
              <div style={styles.emptyState} data-testid="empty-state">
                <MessageCircle className="w-16 h-16" style={{color: '#FF6B9D', opacity: 0.3}} />
                <p style={styles.emptyText}>Your captions will appear here</p>
                <p style={styles.emptySubtext}>5 unique captions with hashtags will be generated</p>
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
  formGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '32px'
  },
  formSection: {
    padding: '32px',
    borderRadius: '16px',
    background: 'rgba(255,255,255,0.9)',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
    backdropFilter: 'blur(12px)'
  },
  outputSection: {
    padding: '32px',
    display: 'flex',
    flexDirection: 'column',
    borderRadius: '16px',
    background: 'rgba(255,255,255,0.9)',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
    backdropFilter: 'blur(12px)'
  },
  outputHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px'
  },
  sectionTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#111827',
    margin: 0
  },
  moreButton: {
    padding: '8px 16px',
    fontSize: '14px',
    display: 'flex',
    alignItems: 'center'
  },
  formGroup: {
    marginBottom: '24px',
    flex: 1
  },
  formRow: {
    display: 'flex',
    gap: '16px'
  },
  label: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#111827',
    marginBottom: '8px',
    display: 'block'
  },
  input: {
    width: '100%',
    padding: '12px 16px',
    background: '#FFFFFF',
    border: '1px solid #D1D5DB',
    borderRadius: '12px',
    color: '#111827',
    fontSize: '14px'
  },
  select: {
    width: '100%',
    background: '#FFFFFF',
    border: '1px solid #D1D5DB',
    borderRadius: '12px',
    color: '#111827'
  },
  generateButton: {
    width: '100%',
    padding: '14px',
    background: '#FF6B9D',
    color: 'white',
    borderRadius: '12px',
    fontWeight: '600',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  captionOutput: {
    flex: 1,
    minHeight: '500px',
    padding: '16px',
    background: '#F3F4F6',
    border: '1px solid #D1D5DB',
    borderRadius: '12px',
    color: '#111827',
    fontSize: '14px',
    lineHeight: '1.8',
    resize: 'none',
    whiteSpace: 'pre-wrap'
  },
  emptyState: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    minHeight: '500px'
  },
  emptyText: {
    color: '#6B7280',
    fontSize: '14px',
    marginBottom: 0
  },
  emptySubtext: {
    color: '#9CA3AF',
    fontSize: '12px'
  }
};

export default CaptionGenerator;
