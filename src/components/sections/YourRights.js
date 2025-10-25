import React from 'react';
import ThirdPartyIcon from '../../assets/Third-Party.svg';
import './Section.css';

const YourRights = () => {
  return (
    <>
      <div id="9.-Your-Rights" className="divider"></div>
      <div className="privacy-bloc third_parties">
        <div className="header_section_wrapper">
          <img src={ThirdPartyIcon} loading="lazy" alt="" className="privacy_icon top-margin big" />
          <h4>9. Your Rights</h4>
        </div>
        <div className="content_wrapper">
          <p>
            Under the Digital Personal Data Protection Act, 2023, you are entitled to:<br /><br />
            • Access your personal information<br />
            • Request correction of inaccurate data<br />
            • Request deletion ("Right to Erasure")<br />
            • Withdraw consent at any time<br />
            • Lodge complaints with the Data Protection Board of India if unsatisfied<br /><br />
            To exercise these rights, email us at <strong>privacy@gignut.com.</strong><br />
          </p>
        </div>
      </div>
    </>
  );
};

export default YourRights;
