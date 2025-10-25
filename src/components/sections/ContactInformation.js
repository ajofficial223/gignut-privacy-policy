import React from 'react';
import ThirdPartyIcon from '../../assets/Third-Party.svg';
import './Section.css';

const ContactInformation = () => {
  return (
    <>
      <div id="15.-Contact-Information" className="divider"></div>
      <div className="privacy-bloc third_parties">
        <div className="header_section_wrapper">
          <img src={ThirdPartyIcon} loading="lazy" alt="" className="privacy_icon top-margin big" />
          <h4>15. Contact Information</h4>
        </div>
        <div className="content_wrapper">
          <p>
            For any questions, concerns, or requests related to this Privacy Policy, please reach out to:<br /><br />
            Data Protection Officer (DPO)<br />
            Unified Transformation Consultants (UTCONS)<br />
            Pune, Maharashtra, India<br />
            <strong>Email:</strong> privacy@gignut.com<br />
            <strong>Phone:</strong> [Insert Contact Number]<br />
            <strong>Website:</strong> www.gignut.com<br />
          </p>
        </div>
      </div>
    </>
  );
};

export default ContactInformation;
