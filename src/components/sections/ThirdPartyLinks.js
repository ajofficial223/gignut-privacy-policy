import React from 'react';
import ThirdPartyIcon from '../../assets/Third-Party.svg';
import './Section.css';

const ThirdPartyLinks = () => {
  return (
    <>
      <div id="11.-Third-Party-Links" className="divider"></div>
      <div className="privacy-bloc third_parties">
        <div className="header_section_wrapper">
          <img src={ThirdPartyIcon} loading="lazy" alt="" className="privacy_icon top-margin big" />
          <h4>11. Third-Party Links</h4>
        </div>
        <div className="content_wrapper">
          <p>
            Our platform may contain links to third-party websites or tools. We are not responsible for their privacy practices or content. Please review their policies before engaging.<br />
          </p>
        </div>
      </div>
    </>
  );
};

export default ThirdPartyLinks;
