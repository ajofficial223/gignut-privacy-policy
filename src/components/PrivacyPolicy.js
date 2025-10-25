import React, { useState, useEffect } from 'react';
import Navigation from './Navigation';
import PrivacyContent from './PrivacyContent';
import './PrivacyPolicy.css';

const PrivacyPolicy = () => {
  const [activeSection, setActiveSection] = useState('1.-Introduction');

  const sections = [
    { id: '1.-Introduction', title: '1. Introduction' },
    { id: '2.-Scope', title: '2. Scope' },
    { id: '3.-Information-We-Collect', title: '3. Information We Collect' },
    { id: '4.-How-We-Use-Your-Information', title: '4. How We Use Your Information' },
    { id: '5.-Cookies-and-Tracking-Technologies', title: '5. Cookies and Tracking Technologies' },
    { id: '6.-Data-Storage-and-Security', title: '6. Data Storage and Security' },
    { id: '7.-Data-Retention', title: '7. Data Retention' },
    { id: '8.-Sharing-and-Disclosure', title: '8. Sharing and Disclosure' },
    { id: '9.-Your-Rights', title: '9. Your Rights' },
    { id: '10.-Children-s-Privacy', title: '10. Children\'s Privacy' },
    { id: '11.-Third-Party-Links', title: '11. Third-Party Links' },
    { id: '12.-Data-Breach-Response', title: '12. Data Breach Response' },
    { id: '13.-International-Data-Transfer', title: '13. International Data Transfer' },
    { id: '14.-Policy-Updates', title: '14. Policy Updates' },
    { id: '15.-Contact-Information', title: '15. Contact Information' },
    { id: 'Closing-Note', title: 'Closing Note' }
  ];

  const handleSectionClick = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('[id^="1.-"], [id^="2.-"], [id^="3.-"], [id^="4.-"], [id^="5.-"], [id^="6.-"], [id^="7.-"], [id^="8.-"], [id^="9.-"], [id^="10.-"], [id^="11.-"], [id^="12.-"], [id^="13.-"], [id^="14.-"], [id^="15.-"], [id="Closing-Note"]');
      
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
          current = section.getAttribute('id');
        }
      });
      
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="privacy_section">
      <div className="container">
        <div className="privacy_grid">
          <Navigation 
            sections={sections}
            activeSection={activeSection}
            onSectionClick={handleSectionClick}
          />
          <PrivacyContent />
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
