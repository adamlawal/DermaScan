import React from 'react';
import './MainPage.css';

const MainPage = ({ navigateTo }) => {
  return (
    <div className="main-page-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="main-title stunning-title">A first look at your <span className="highlight">skin</span></h1>
          <p className="subtitle">Photograph a spot, get a preliminary AI reading, and know what to ask a doctor.</p>
          <button className="cta-button hero-cta" onClick={() => navigateTo('scanner')}>Start a scan</button>
        </div>
        <div className="hero-image-container">
          <svg className="hero-visual" viewBox="0 0 300 300" role="img" aria-label="A skin lesion inside a scan frame">
            <circle cx="150" cy="150" r="118" fill="#f1c9a8" />
            <path d="M120 118c22-18 58-12 70 12s4 62-24 70-58-6-62-32 0-38 16-50z" fill="#8a5a44" />
            <path d="M136 136c12-9 32-6 38 7s1 33-13 37-32-4-34-17 1-20 9-27z" fill="#5f3a2c" />
            <g fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round">
              <path d="M70 100V78a8 8 0 0 1 8-8h22M200 70h22a8 8 0 0 1 8 8v22M230 200v22a8 8 0 0 1-8 8h-22M100 230H78a8 8 0 0 1-8-8v-22" />
            </g>
            <path className="hero-scanline" d="M76 150h148" stroke="#7cc4f5" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </div>
      </section>

      <section className="features-section">
        <h2 className="section-title stunning-title">What you get</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">💡</div>
            <h3>Seven lesion types</h3>
            <p>Trained on HAM10000, a public dataset of dermatoscope images.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💨</div>
            <h3>Clear next steps</h3>
            <p>Results that could be serious always point you to a doctor.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>History stays with you</h3>
            <p>Past scans and chats are saved in your browser, not on our server.</p>
          </div>
        </div>
      </section>

      <section className="how-it-works-section">
        <h2 className="section-title stunning-title">How it works</h2>
        <div className="steps-container">
          <div className="step-card">
            <h4>1. Upload Image</h4>
            <p>Add up to four clear, well-lit photos of the spot.</p>
          </div>
          <div className="step-card">
            <h4>2. AI Processing</h4>
            <p>The model compares the image with what it learned in training.</p>
          </div>
          <div className="step-card">
            <h4>3. Get Insights</h4>
            <p>See the likely type, the confidence, and what to do next.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MainPage;
