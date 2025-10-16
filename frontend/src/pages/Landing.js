import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { ArrowRight, TrendingUp, Zap, Calendar, Target, BarChart3, Sparkles, Users, Heart, Eye, Play, Check, Star } from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  const handleGetStarted = () => {
    // Simulate Instagram OAuth
    localStorage.setItem('user_id', 'demo_user_123');
    localStorage.setItem('instagram_username', 'demo_user');
    navigate('/dashboard');
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { icon: <Users className="w-6 h-6" />, value: "50K+", label: "Active Users" },
    { icon: <TrendingUp className="w-6 h-6" />, value: "2M+", label: "Content Created" },
    { icon: <Heart className="w-6 h-6" />, value: "95%", label: "Satisfaction Rate" },
    { icon: <Star className="w-6 h-6" />, value: "4.9/5", label: "User Rating" }
  ];

  const features = [
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Real-Time Analytics",
      description: "Track followers, engagement, and growth with live Instagram data",
      color: "#4F9CF9"
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "AI Script Generator",
      description: "Generate viral reel scripts by analyzing top creators' styles",
      color: "#9D50FF"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Trending Discovery",
      description: "Stay ahead with trending reels, audios, and hashtags",
      color: "#FF6B9D"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Caption Generator",
      description: "Create 5 unique captions with strategic hashtags instantly",
      color: "#FFC107"
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Smart Scheduler",
      description: "Post at optimal times for maximum engagement",
      color: "#4CAF50"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Competitor Insights",
      description: "Analyze competitors and learn winning strategies",
      color: "#FF5722"
    }
  ];

  const showcaseFeatures = [
    {
      title: "AI-Powered Script Generation",
      description: "Analyze any creator's style and generate scripts that match their tone",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=400&fit=crop"
    },
    {
      title: "Real-Time Trending Content",
      description: "Discover what's going viral right now and jump on trends early",
      image: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?w=600&h=400&fit=crop"
    },
    {
      title: "Smart Analytics Dashboard",
      description: "Beautiful charts and insights to track your Instagram growth",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop"
    }
  ];

  const steps = [
    {
      number: "1",
      title: "Connect your Instagram account",
      description: "Securely link your Instagram profile in seconds"
    },
    {
      number: "2",
      title: "Set your niche and content goals",
      description: "Define your target audience and content strategy"
    },
    {
      number: "3",
      title: "Get personalized Reel and Post ideas",
      description: "AI-powered suggestions tailored to your style"
    },
    {
      number: "4",
      title: "Create and schedule your content",
      description: "Generate captions, scripts, and plan your posts"
    },
    {
      number: "5",
      title: "Track growth and optimize strategy",
      description: "Monitor analytics and refine your approach"
    }
  ];

  const benefits = [
    "Save 10+ hours per week on content creation",
    "Increase engagement by up to 245%",
    "Never run out of content ideas",
    "Post at the perfect time every time",
    "Outperform 85% of Instagram creators",
    "Get insights from top creators"
  ];

  return (
    <div className="landing-page" style={styles.container}>
      {/* Animated Background */}
      <div style={styles.bgAnimation}>
        <div style={styles.blob1}></div>
        <div style={styles.blob2}></div>
        <div style={styles.blob3}></div>
      </div>

      {/* Navigation */}
      <nav style={styles.nav} data-testid="landing-nav">
        <div style={styles.navContent}>
          <div style={styles.logoContainer}>
            <img src="/logo.png" alt="SocialPecker" style={styles.logo} data-testid="brand-logo" />
            <span style={styles.brandName} data-testid="brand-name">SocialPecker</span>
          </div>
          <Button 
            onClick={handleGetStarted} 
            style={styles.navButton}
            data-testid="nav-get-started-btn"
          >
            Get Started <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={styles.hero} data-testid="hero-section">
        <div style={styles.heroContent}>
          <div style={styles.badge}>
            <Sparkles className="w-4 h-4" style={{color: '#4F9CF9'}} />
            <span>Trusted by 50K+ Instagram Creators</span>
          </div>
          <h1 style={styles.heroTitle} data-testid="hero-title">
            Grow Your Instagram
            <br />
            <span className="gradient-text">10x Faster with AI</span>
          </h1>
          <p style={styles.heroSubtitle} data-testid="hero-subtitle">
            The all-in-one platform that combines real-time analytics, AI-powered content generation,
            and trending insights to skyrocket your Instagram growth.
          </p>
          <div style={styles.heroButtons}>
            <Button 
              onClick={handleGetStarted} 
              className="btn-primary"
              style={styles.primaryButton}
              data-testid="hero-get-started-btn"
            >
              Start Free Trial <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
              className="btn-secondary"
              style={styles.secondaryButton}
              data-testid="learn-more-btn"
            >
              Watch Demo <Play className="ml-2 w-5 h-5" />
            </Button>
          </div>
          
          {/* Stats Bar */}
          <div style={styles.statsBar}>
            {stats.map((stat, index) => (
              <div key={index} style={styles.statItem}>
                <div style={styles.statIcon}>{stat.icon}</div>
                <div>
                  <div style={styles.statValue}>{stat.value}</div>
                  <div style={styles.statLabel}>{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div style={styles.heroVisual} data-testid="hero-visual">
          {/* Animated Feature Cards */}
          <div style={styles.featureShowcase}>
            {showcaseFeatures.map((feature, index) => (
              <div 
                key={index}
                style={{
                  ...styles.showcaseCard,
                  opacity: activeFeature === index ? 1 : 0,
                  transform: activeFeature === index ? 'translateY(0)' : 'translateY(20px)'
                }}
                className="glass"
              >
                <img src={feature.image} alt={feature.title} style={styles.showcaseImage} />
                <div style={styles.showcaseContent}>
                  <h3 style={styles.showcaseTitle}>{feature.title}</h3>
                  <p style={styles.showcaseDesc}>{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Floating Stats */}
          <div style={styles.floatingStats}>
            <div style={styles.floatingCard1} className="glass">
              <TrendingUp className="w-8 h-8" style={{color: '#4F9CF9'}} />
              <div>
                <div style={styles.floatValue}>+245%</div>
                <div style={styles.floatLabel}>Engagement</div>
              </div>
            </div>
            <div style={styles.floatingCard2} className="glass">
              <Heart className="w-8 h-8" style={{color: '#FF6B9D'}} />
              <div>
                <div style={styles.floatValue}>8.5%</div>
                <div style={styles.floatLabel}>Avg. Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section style={styles.benefitsSection} data-testid="benefits-section">
        <div style={styles.benefitsContent}>
          <h2 style={styles.sectionTitle}>Why Creators Choose SocialPecker</h2>
          <div style={styles.benefitsGrid}>
            {benefits.map((benefit, index) => (
              <div key={index} style={styles.benefitItem} data-testid={`benefit-${index}`}>
                <Check className="w-5 h-5" style={{color: '#4F9CF9', flexShrink: 0}} />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={styles.features} data-testid="features-section">
        <h2 style={styles.sectionTitle} data-testid="features-title">Powerful Features for Instagram Growth</h2>
        <p style={styles.sectionSubtitle}>Everything you need to dominate Instagram in one platform</p>
        <div style={styles.featuresGrid}>
          {features.map((feature, index) => (
            <div 
              key={index} 
              style={styles.featureCard} 
              className="glass card-hover"
              data-testid={`feature-card-${index}`}
            >
              <div style={{...styles.featureIcon, color: feature.color}}>{feature.icon}</div>
              <h3 style={styles.featureTitle}>{feature.title}</h3>
              <p style={styles.featureDesc}>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Getting Started Section */}
      <section style={styles.stepsSection} data-testid="getting-started-section">
        <h2 style={styles.sectionTitle} data-testid="getting-started-title">
          Get Started in Minutes
        </h2>
        <p style={styles.stepsSubtitle} data-testid="getting-started-subtitle">
          In just 5 minutes, you'll be on your way to outperforming 85% of Instagram creators. 
          Here's your roadmap to Instagram success:
        </p>
        <div style={styles.stepsContainer}>
          {steps.map((step, index) => (
            <div key={index} style={styles.stepCard} className="glass" data-testid={`step-${index}`}>
              <div style={styles.stepNumber}>{step.number}</div>
              <div style={styles.stepContent}>
                <h3 style={styles.stepTitle}>{step.title}</h3>
                <p style={styles.stepDesc}>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={styles.ctaContainer}>
          <Button 
            onClick={handleGetStarted} 
            className="btn-primary"
            style={{...styles.primaryButton, fontSize: '18px', padding: '16px 48px'}}
            data-testid="start-growth-btn"
          >
            START YOUR INSTAGRAM GROWTH
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer} data-testid="footer">
        <div style={styles.footerContent}>
          <div style={styles.footerBrand}>
            <img src="/logo.png" alt="SocialPecker" style={styles.footerLogo} />
            <span style={styles.footerBrandName}>SocialPecker</span>
          </div>
          <p style={styles.footerText}>© 2025 SocialPecker. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: '#0A0F1C',
    position: 'relative',
    overflow: 'hidden'
  },
  bgAnimation: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
    zIndex: 0,
    opacity: 0.4
  },
  blob1: {
    position: 'absolute',
    top: '-20%',
    left: '-10%',
    width: '600px',
    height: '600px',
    background: 'radial-gradient(circle, rgba(79, 156, 249, 0.3) 0%, transparent 70%)',
    borderRadius: '50%',
    filter: 'blur(60px)',
    animation: 'float 20s ease-in-out infinite'
  },
  blob2: {
    position: 'absolute',
    top: '40%',
    right: '-10%',
    width: '700px',
    height: '700px',
    background: 'radial-gradient(circle, rgba(157, 80, 255, 0.3) 0%, transparent 70%)',
    borderRadius: '50%',
    filter: 'blur(60px)',
    animation: 'float 25s ease-in-out infinite reverse'
  },
  blob3: {
    position: 'absolute',
    bottom: '-20%',
    left: '30%',
    width: '500px',
    height: '500px',
    background: 'radial-gradient(circle, rgba(255, 107, 157, 0.25) 0%, transparent 70%)',
    borderRadius: '50%',
    filter: 'blur(60px)',
    animation: 'float 30s ease-in-out infinite'
  },
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    background: 'rgba(10, 15, 28, 0.95)',
    backdropFilter: 'blur(20px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    padding: '20px 0'
  },
  navContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  logo: {
    height: '40px',
    width: '40px',
    objectFit: 'contain'
  },
  brandName: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#E8EDF4',
    fontFamily: 'Space Grotesk, sans-serif'
  },
  navButton: {
    background: 'linear-gradient(135deg, #4F9CF9 0%, #3B82F6 100%)',
    color: 'white',
    borderRadius: '50px',
    padding: '10px 24px',
    fontWeight: '600',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  hero: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '140px 24px 100px',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '80px',
    alignItems: 'center',
    position: 'relative',
    zIndex: 1
  },
  heroContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '32px'
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 20px',
    background: 'rgba(79, 156, 249, 0.1)',
    border: '1px solid rgba(79, 156, 249, 0.3)',
    borderRadius: '50px',
    color: '#4F9CF9',
    fontSize: '14px',
    fontWeight: '500',
    width: 'fit-content',
    animation: 'pulse 2s ease-in-out infinite'
  },
  heroTitle: {
    fontSize: '64px',
    lineHeight: '1.1',
    fontWeight: '700',
    color: '#E8EDF4',
    letterSpacing: '-0.02em'
  },
  heroSubtitle: {
    fontSize: '20px',
    lineHeight: '1.7',
    color: '#A8B3CF',
    maxWidth: '540px'
  },
  statsBar: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '24px',
    marginTop: '24px'
  },
  statItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  statIcon: {
    width: '40px',
    height: '40px',
    borderRadius: '12px',
    background: 'rgba(79, 156, 249, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#4F9CF9',
    flexShrink: 0
  },
  statValue: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#E8EDF4',
    lineHeight: '1'
  },
  statLabel: {
    fontSize: '12px',
    color: '#A8B3CF',
    marginTop: '4px'
  },
  heroButtons: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap'
  },
  primaryButton: {
    background: 'linear-gradient(135deg, #4F9CF9 0%, #3B82F6 100%)',
    color: 'white',
    borderRadius: '50px',
    padding: '14px 32px',
    fontWeight: '600',
    fontSize: '16px',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    boxShadow: '0 4px 20px rgba(79, 156, 249, 0.3)'
  },
  secondaryButton: {
    background: 'rgba(255, 255, 255, 0.1)',
    color: 'white',
    borderRadius: '50px',
    padding: '14px 32px',
    fontWeight: '600',
    fontSize: '16px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    cursor: 'pointer'
  },
  heroVisual: {
    position: 'relative',
    height: '600px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  featureShowcase: {
    position: 'relative',
    width: '100%',
    height: '100%'
  },
  showcaseCard: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '100%',
    maxWidth: '500px',
    transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
    overflow: 'hidden',
    borderRadius: '24px'
  },
  showcaseImage: {
    width: '100%',
    height: '280px',
    objectFit: 'cover',
    borderRadius: '24px 24px 0 0'
  },
  showcaseContent: {
    padding: '24px',
    background: 'rgba(10, 15, 28, 0.6)',
    backdropFilter: 'blur(20px)'
  },
  showcaseTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#E8EDF4',
    marginBottom: '8px'
  },
  showcaseDesc: {
    fontSize: '14px',
    color: '#A8B3CF',
    lineHeight: '1.5'
  },
  floatingStats: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    pointerEvents: 'none'
  },
  floatingCard1: {
    position: 'absolute',
    top: '10%',
    left: '-5%',
    padding: '20px 24px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    animation: 'float 4s ease-in-out infinite'
  },
  floatingCard2: {
    position: 'absolute',
    bottom: '15%',
    right: '-5%',
    padding: '20px 24px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    animation: 'float 5s ease-in-out infinite reverse'
  },
  floatValue: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#E8EDF4',
    lineHeight: '1'
  },
  floatLabel: {
    fontSize: '12px',
    color: '#A8B3CF',
    marginTop: '4px'
  },
  benefitsSection: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '80px 24px',
    position: 'relative',
    zIndex: 1
  },
  benefitsContent: {
    textAlign: 'center'
  },
  benefitsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '20px',
    maxWidth: '800px',
    margin: '0 auto'
  },
  benefitItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '16px 20px',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '12px',
    fontSize: '15px',
    color: '#E8EDF4',
    textAlign: 'left',
    transition: 'all 0.3s',
    cursor: 'default'
  },
  features: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '100px 24px',
    position: 'relative',
    zIndex: 1
  },
  sectionTitle: {
    fontSize: '48px',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: '16px',
    color: '#E8EDF4',
    letterSpacing: '-0.02em'
  },
  sectionSubtitle: {
    fontSize: '18px',
    textAlign: 'center',
    color: '#A8B3CF',
    marginBottom: '60px',
    maxWidth: '600px',
    margin: '0 auto 60px'
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '32px'
  },
  featureCard: {
    padding: '40px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    position: 'relative',
    overflow: 'hidden',
    transition: 'all 0.3s'
  },
  featureIcon: {
    marginBottom: '8px',
    transition: 'transform 0.3s'
  },
  featureTitle: {
    fontSize: '22px',
    fontWeight: '600',
    color: '#E8EDF4',
    marginBottom: '8px'
  },
  featureDesc: {
    fontSize: '15px',
    color: '#A8B3CF',
    lineHeight: '1.7'
  },
  stepsSection: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '80px 24px'
  },
  stepsSubtitle: {
    fontSize: '18px',
    textAlign: 'center',
    color: '#A8B3CF',
    marginBottom: '60px',
    lineHeight: '1.6',
    maxWidth: '800px',
    margin: '0 auto 60px'
  },
  stepsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  stepCard: {
    padding: '32px',
    display: 'flex',
    gap: '24px',
    alignItems: 'center'
  },
  stepNumber: {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #4F9CF9 0%, #3B82F6 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '28px',
    fontWeight: '700',
    color: 'white',
    flexShrink: 0
  },
  stepContent: {
    flex: 1
  },
  stepTitle: {
    fontSize: '22px',
    fontWeight: '600',
    color: '#E8EDF4',
    marginBottom: '8px'
  },
  stepDesc: {
    fontSize: '16px',
    color: '#A8B3CF',
    lineHeight: '1.5'
  },
  ctaContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '60px'
  },
  footer: {
    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
    padding: '40px 24px',
    marginTop: '80px'
  },
  footerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  footerBrand: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  footerLogo: {
    height: '32px',
    width: '32px',
    objectFit: 'contain'
  },
  footerBrandName: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#E8EDF4'
  },
  footerText: {
    color: '#A8B3CF',
    fontSize: '14px'
  }
};

export default Landing;
