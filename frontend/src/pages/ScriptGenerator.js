import { useState } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Sparkles, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
console.log("Calling API:", `${API}/generate/script`);

const ScriptGenerator = () => {
  const [formData, setFormData] = useState({
    creator_input: '',
    topic: '',
    duration: '30 seconds',
    ai_model: 'gpt-4o'
  });
  const [generatedScript, setGeneratedScript] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!formData.creator_input || !formData.topic) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API}/generate/script`, formData);
      setGeneratedScript(response.data.script);
      toast.success('Script generated successfully!');
    } catch (error) {
      console.error('Error generating script:', error);
      toast.error('Failed to generate script');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container} data-testid="script-generator-container">
      <Sidebar />
      <main style={styles.content} data-testid="script-generator-content">
        <div style={styles.header}>
          <h1 style={styles.title} data-testid="page-title">
            <Sparkles className="inline w-8 h-8 mr-3" style={{color: '#4F9CF9'}} />
            Reel Script Generator
          </h1>
          <p style={styles.subtitle} data-testid="page-subtitle">
            Generate viral reel scripts by analyzing top creators' styles
          </p>
        </div>

        <div style={styles.formGrid}>
          <div style={styles.formSection} className="glass-light" data-testid="input-form">
            <h2 style={styles.sectionTitle}>Script Details</h2>
            
            <div style={styles.formGroup}>
              <Label htmlFor="creator" style={styles.label}>Creator Name / Instagram ID / Reel URL</Label>
              <Input
                id="creator"
                data-testid="creator-input"
                placeholder="@creator_username or reel URL"
                value={formData.creator_input}
                onChange={(e) => setFormData({...formData, creator_input: e.target.value})}
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <Label htmlFor="topic" style={styles.label}>Content Topic</Label>
              <Input
                id="topic"
                data-testid="topic-input"
                placeholder="What's your reel about?"
                value={formData.topic}
                onChange={(e) => setFormData({...formData, topic: e.target.value})}
                style={styles.input}
              />
            </div>

            <div style={styles.formRow}>
              <div style={styles.formGroup}>
                <Label htmlFor="duration" style={styles.label}>Duration</Label>
                <Select 
                  value={formData.duration} 
                  onValueChange={(value) => setFormData({...formData, duration: value})}
                >
                  <SelectTrigger id="duration" data-testid="duration-select" style={styles.select}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15 seconds">15 seconds</SelectItem>
                    <SelectItem value="30 seconds">30 seconds</SelectItem>
                    <SelectItem value="60 seconds">60 seconds</SelectItem>
                    <SelectItem value="90 seconds">90 seconds</SelectItem>
                  </SelectContent>
                </Select>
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
              data-testid="generate-script-btn"
            >
              {loading ? (
                <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Generating...</>
              ) : (
                <><Sparkles className="w-5 h-5 mr-2" /> Generate Script</>
              )}
            </Button>
          </div>

          <div style={styles.outputSection} className="glass-light" data-testid="output-section">
            <h2 style={styles.sectionTitle}>Generated Script</h2>
            {generatedScript ? (
              <Textarea 
                value={generatedScript}
                readOnly
                style={styles.scriptOutput}
                data-testid="generated-script"
              />
            ) : (
              <div style={styles.emptyState} data-testid="empty-state">
                <Sparkles className="w-16 h-16" style={{color: '#4F9CF9', opacity: 0.3}} />
                <p style={styles.emptyText}>Your generated script will appear here</p>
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
    backdropFilter: 'blur(12px)',
    transition: 'all 0.3s'
  },
  outputSection: {
    padding: '32px',
    display: 'flex',
    flexDirection: 'column',
    borderRadius: '16px',
    background: 'rgba(255,255,255,0.9)',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
    backdropFilter: 'blur(12px)',
    transition: 'all 0.3s'
  },
  sectionTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#111827',
    marginBottom: '24px'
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
    background: '#4F9CF9',
    color: 'white',
    borderRadius: '12px',
    fontWeight: '600',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  scriptOutput: {
    flex: 1,
    minHeight: '400px',
    padding: '16px',
    background: '#F3F4F6',
    border: '1px solid #D1D5DB',
    borderRadius: '12px',
    color: '#111827',
    fontSize: '14px',
    lineHeight: '1.6',
    resize: 'none'
  },
  emptyState: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '16px',
    minHeight: '400px'
  },
  emptyText: {
    color: '#6B7280',
    fontSize: '14px'
  }
};

export default ScriptGenerator;
