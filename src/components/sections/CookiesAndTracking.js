import React from 'react';
import ChoicesRightsIcon from '../../assets/Choices_Rights.svg';
import StopIcon from '../../assets/Stop.svg';
import NoCookieIcon from '../../assets/No-Cookie.svg';
import './Section.css';

const CookiesAndTracking = () => {
  return (
    <>
      <div id="5.-Cookies-and-Tracking-Technologies" className="divider"></div>
      <div className="privacy-bloc privacy_choices_rights">
        <div className="header_section_wrapper">
          <img src={ChoicesRightsIcon} loading="lazy" alt="" className="privacy_icon top-margin big" />
          <h4>5. Cookies and Tracking Technologies</h4>
        </div>
        <div className="content_wrapper">
          <div className="item_icon_wrapper">
            <div className="item_icon_text">
              <p>
                <strong>We use cookies for:</strong><br /><br />
                • User session management<br />
                • SEO & Analytics optimization<br />
                • Platform performance improvement<br /><br />
                Users may disable cookies through browser settings; however, doing so may affect site functionality.
              </p>
            </div>
            <div className="item_icon_header">
              <img src={StopIcon} loading="lazy" alt="" className="privacy_icon top-margin" />
            </div>
          </div>
          <div className="item_icon_wrapper">
            <div className="item_icon_header">
              <img src={NoCookieIcon} loading="lazy" alt="" className="privacy_icon top-margin" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CookiesAndTracking;
