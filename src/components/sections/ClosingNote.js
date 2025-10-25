import React from 'react';
import CookieIcon from '../../assets/Cookie.svg';
import './Section.css';

const ClosingNote = () => {
  return (
    <>
      <div id="Closing-Note" className="divider"></div>
      <div className="privacy-bloc cookies">
        <div className="header_section_wrapper">
          <img src={CookieIcon} loading="lazy" alt="" className="privacy_icon top-margin big" />
          <h4>Closing Note</h4>
        </div>
        <div className="content_wrapper">
          <p>
            At Gignut, your trust is our foundation. We operate with transparency, accountability, and strict privacy discipline — ensuring every connection remains secure, compliant, and meaningful.<br />
          </p>
        </div>
      </div>
    </>
  );
};

export default ClosingNote;
