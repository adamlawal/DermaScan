import React, { useState } from 'react';
import './AboutPage.css';
import originalContent from '../../content/about.json';
import { translateAbout } from '../../services/translateService';

const AboutPage = () => {
  const [language, setLanguage] = useState('en');
  const [translatedText, setTranslatedText] = useState({});
  const [isTranslating, setIsTranslating] = useState(false);

  const [failed, setFailed] = useState(false);

  const handleLanguageChange = async (e) => {
    const selectedLang = e.target.value;
    setFailed(false);
    if (selectedLang === 'en') {
      setLanguage('en');
      return;
    }
    setIsTranslating(true);
    try {
      setTranslatedText(await translateAbout(selectedLang));
      setLanguage(selectedLang);
    } catch (error) {
      console.error('Translation error:', error);
      setFailed(true);
    } finally {
      setIsTranslating(false);
    }
  };

  const t = (key) => (language === 'en' ? originalContent[key] : translatedText[key] || originalContent[key]);

  return (
    <div className="about-page-container">
      <div className="about-hero">
        <h1 className="about-title stunning-title">About DermaScan <span className="highlight">AI</span></h1>
        <p className="about-subtitle">Pioneering the future of dermatological insights through intelligent technology.</p>
        <select aria-label="Language" onChange={handleLanguageChange} value={language} className="about-cta" disabled={isTranslating}>
          <option value="en">English</option>
          <option value="yo">Yoruba</option>
          <option value="ha">Hausa</option>
          <option value="ig">Igbo</option>
        </select>
        {failed && <p role="alert">Translation is not available right now. Please try again later.</p>}
      </div>

      <section className="about-content-section mission-vision">
        <div className="content-block">
          <h2 className="section-subheader">Our Mission</h2>
          <p>{t('mission')}</p>
        </div>
        <div className="content-block">
          <h2 className="section-subheader">Our Vision</h2>
          <p>{t('vision')}</p>
        </div>
      </section>

      <section className="about-content-section team-section">
        <h2 className="section-subheader">The Technology</h2>
        <p className="technology-intro">
          {t('technology')}<br /><br />
          <strong>{t('disclaimer')}</strong>
        </p>
        <div className="tech-highlights">
          <div className="tech-highlight-item"><span className="tech-icon">🧠</span> Deep Learning Models</div>
          <div className="tech-highlight-item"><span className="tech-icon">🖼️</span> Advanced Image Processing</div>
          <div className="tech-highlight-item"><span className="tech-icon">🔒</span> History Stays On Your Device</div>
          <div className="tech-highlight-item"><span className="tech-icon">📈</span> Continuous Improvement</div>
        </div>
      </section>

      <section className="about-content-section contact-cta">
        <h2 className="section-subheader">Get In Touch</h2>
        <p>{t('contact')}</p>
        <button className="cta-button about-cta">Contact Us</button>
      </section>
    </div>
  );
};

export default AboutPage;
