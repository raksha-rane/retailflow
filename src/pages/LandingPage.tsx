import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Package, 
  ShoppingCart, 
  BarChart3, 
  Users, 
  ArrowRight,
  CheckCircle,
  Star,
  Truck
} from 'lucide-react';
import './LandingPage.css';

const LandingPage: React.FC = () => {
  const features = [
    {
      icon: Package,
      title: 'Inventory Management',
      description: 'Track stock levels, manage products, and automate reorder points across multiple locations.',
    },
    {
      icon: ShoppingCart,
      title: 'Order Processing',
      description: 'Streamline order management from creation to delivery with real-time tracking.',
    },
    {
      icon: BarChart3,
      title: 'Analytics & Reports',
      description: 'Get comprehensive insights with interactive dashboards and demand forecasting.',
    },
    {
      icon: Truck,
      title: 'Supplier Management',
      description: 'Manage supplier relationships, track performance, and optimize procurement.',
    },
  ];

  const benefits = [
    'Reduce manual inventory checks by 70%',
    'Real-time stock alerts and notifications',
    'Multi-location inventory tracking',
    'Automated reorder point management',
    'Comprehensive reporting dashboard',
    'Supplier performance monitoring',
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      company: 'TechStore Inc.',
      rating: 5,
      text: 'RetailFlow transformed our inventory management. We reduced stockouts by 80% and improved efficiency dramatically.',
    },
    {
      name: 'Mike Chen',
      company: 'Fashion Hub',
      rating: 5,
      text: 'The real-time analytics helped us make better purchasing decisions and optimize our supply chain.',
    },
    {
      name: 'Emily Davis',
      company: 'Electronics Plus',
      rating: 5,
      text: 'Multi-location support and automated alerts saved us countless hours of manual work.',
    },
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        fill={i < rating ? '#f39c12' : 'none'}
        color="#f39c12"
      />
    ));
  };

  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className="landing-nav">
        <div className="nav-container">
          <div className="nav-brand">
            <Package size={28} color="#007bff" />
            <span>RetailFlow</span>
          </div>
          <div className="nav-actions">
            <Link to="/login" className="nav-link">
              Sign In
            </Link>
            <Link to="/signup" className="btn btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Transform Your Retail Operations with
              <span className="highlight"> Smart Inventory Management</span>
            </h1>
            <p className="hero-description">
              Streamline your inventory, automate reorder points, and gain real-time insights 
              across all your retail locations. Built for modern businesses that need efficiency.
            </p>
            <div className="hero-actions">
              <Link to="/signup" className="btn btn-primary btn-large">
                Start Free Trial
                <ArrowRight size={20} />
              </Link>
              <button className="btn btn-secondary btn-large">
                Watch Demo
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">70%</span>
                <span className="stat-label">Less Manual Work</span>
              </div>
              <div className="stat">
                <span className="stat-number">500+</span>
                <span className="stat-label">Happy Businesses</span>
              </div>
              <div className="stat">
                <span className="stat-number">99.9%</span>
                <span className="stat-label">Uptime</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="dashboard-preview">
              <div className="preview-header">
                <div className="preview-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span className="preview-title">RetailFlow Dashboard</span>
              </div>
              <div className="preview-content">
                <div className="preview-cards">
                  <div className="preview-card">
                    <Package size={24} color="#007bff" />
                    <div>
                      <div className="card-number">1,247</div>
                      <div className="card-label">Products</div>
                    </div>
                  </div>
                  <div className="preview-card">
                    <ShoppingCart size={24} color="#28a745" />
                    <div>
                      <div className="card-number">856</div>
                      <div className="card-label">Orders</div>
                    </div>
                  </div>
                </div>
                <div className="preview-chart">
                  <div className="chart-bars">
                    <div className="bar" style={{height: '60%'}}></div>
                    <div className="bar" style={{height: '80%'}}></div>
                    <div className="bar" style={{height: '45%'}}></div>
                    <div className="bar" style={{height: '90%'}}></div>
                    <div className="bar" style={{height: '70%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="section-container">
          <div className="section-header">
            <h2>Everything You Need to Manage Your Inventory</h2>
            <p>Powerful features designed to streamline your retail operations</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="feature-card">
                  <div className="feature-icon">
                    <IconComponent size={32} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits">
        <div className="section-container">
          <div className="benefits-content">
            <div className="benefits-text">
              <h2>Why Choose RetailFlow?</h2>
              <p>
                Join hundreds of businesses that have transformed their inventory 
                management with our comprehensive solution.
              </p>
              <ul className="benefits-list">
                {benefits.map((benefit, index) => (
                  <li key={index}>
                    <CheckCircle size={20} color="#2ecc71" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <Link to="/signup" className="btn btn-primary">
                Get Started Today
              </Link>
            </div>
            <div className="benefits-visual">
              <div className="floating-card card-1">
                <div className="card-header">
                  <div className="card-icon">📊</div>
                  <span>Real-time Analytics</span>
                </div>
                <div className="card-metric">+23% Growth</div>
              </div>
              <div className="floating-card card-2">
                <div className="card-header">
                  <div className="card-icon">⚡</div>
                  <span>Automated Alerts</span>
                </div>
                <div className="card-metric">Low Stock: 5 items</div>
              </div>
              <div className="floating-card card-3">
                <div className="card-header">
                  <div className="card-icon">🎯</div>
                  <span>Order Accuracy</span>
                </div>
                <div className="card-metric">99.7%</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="section-container">
          <div className="section-header">
            <h2>Trusted by Retail Leaders</h2>
            <p>See what our customers say about RetailFlow</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-rating">
                  {renderStars(testimonial.rating)}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <div className="author-info">
                    <div className="author-name">{testimonial.name}</div>
                    <div className="author-company">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="section-container">
          <div className="cta-content">
            <h2>Ready to Transform Your Inventory Management?</h2>
            <p>Start your free trial today and see the difference RetailFlow can make.</p>
            <div className="cta-actions">
              <Link to="/signup" className="btn btn-primary btn-large">
                Start Free Trial
              </Link>
              <Link to="/login" className="btn btn-outline btn-large">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <Package size={24} color="#3498db" />
            <span>RetailFlow</span>
          </div>
          <div className="footer-links">
            <div className="footer-section">
              <h4>Product</h4>
              <a href="#features">Features</a>
              <a href="#pricing">Pricing</a>
              <a href="#demo">Demo</a>
            </div>
            <div className="footer-section">
              <h4>Support</h4>
              <a href="#help">Help Center</a>
              <a href="#contact">Contact</a>
              <a href="#docs">Documentation</a>
            </div>
            <div className="footer-section">
              <h4>Company</h4>
              <a href="#about">About</a>
              <a href="#blog">Blog</a>
              <a href="#careers">Careers</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 RetailFlow. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
