import React from 'react';
import MetadataIcon from '../../assets/Metadata.svg';
import FinancialIcon from '../../assets/Financial.svg';
import CodeIcon from '../../assets/Code.svg';
import './Section.css';

const InformationWeCollect = () => {
  return (
    <>
      <div id="3.-Information-We-Collect" className="divider"></div>
      <div className="privacy-bloc datatype">
        <div className="header_section_wrapper">
          <img src={MetadataIcon} loading="lazy" alt="" className="privacy_icon top-margin big" />
          <h4>3. Information We Collect</h4>
        </div>
        <div className="content_wrapper">
          <div className="item_icon_wrapper">
            <div className="item_icon_header">
              <h5>We collect only such information as necessary to authenticate users, deliver services, and ensure platform security.</h5>
            </div>
          </div>
          <div className="item_icon_wrapper">
            <div className="item_icon_text">
              <p>
                <strong>This may include:</strong><br />
                • Name<br />
                • Email address<br />
                • Mobile number<br />
                • City / Location<br />
                • Business name and registration details (for Professionals)<br />
                • IP address (for security purposes)<br /><br />
                <strong>Encryption Note:</strong> All personal information (email, phone, address) is securely encrypted and not visible even to Gignut administrators. Access is restricted to the individual user and intended recipients upon lead unlock.<br />
              </p>
            </div>
            <div className="item_icon_header">
              <h5>3.1 Personal Information</h5>
              <img src={FinancialIcon} loading="lazy" alt="" className="privacy_icon top-margin" />
            </div>
          </div>
          <div className="item_icon_wrapper">
            <div className="item_icon_text">
              <p>
                • Browser type, device type, and operating system<br />
                • Pages visited, time spent, and navigation patterns<br />
                • Referral URLs and cookies (for analytics & SEO/AEO optimization)<br />
              </p>
            </div>
            <div className="item_icon_header">
              <h5>3.2 Non-Personal Information</h5>
              <img src={CodeIcon} loading="lazy" alt="" className="privacy_icon top-margin" />
            </div>
          </div>
          <div className="item_icon_wrapper">
            <div className="item_icon_text">
              <p>
                • Uploaded profile photos or company logos<br />
                • Service portfolio or documents voluntarily shared<br />
                • Feedback, ratings, or testimonials<br />
              </p>
            </div>
            <div className="item_icon_header">
              <h5>3.3 Optional Data</h5>
              <img src={MetadataIcon} loading="lazy" alt="" className="privacy_icon top-margin" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default InformationWeCollect;
