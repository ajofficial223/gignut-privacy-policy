import React from 'react';
import './Navigation.css';

const Navigation = ({ sections, activeSection, onSectionClick }) => {
  return (
    <div className="sticky_menu_wrapper">
      {sections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          className={`sticky_menu_item ${activeSection === section.id ? 'w--current' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            onSectionClick(section.id);
          }}
        >
          {section.title}
        </a>
      ))}
    </div>
  );
};

export default Navigation;
