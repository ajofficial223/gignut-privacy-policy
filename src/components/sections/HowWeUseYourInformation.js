import React from 'react';
import DataUseIcon from '../../assets/Data-Use.svg';
import './Section.css';

const HowWeUseYourInformation = () => {
  return (
    <>
      <div id="4.-How-We-Use-Your-Information" className="divider"></div>
      <div className="privacy-bloc how_and_why">
        <div className="header_section_wrapper">
          <img src={DataUseIcon} loading="lazy" alt="" className="privacy_icon top-margin big" />
          <h4>4. How We Use Your Information</h4>
        </div>
        <div className="content_wrapper">
          <p>
            We use your data strictly for legitimate business purposes, including:<br /><br />
            • Authentication: Verifying user identity and account security<br />
            • Lead Matching: Matching Customers with relevant Professionals<br />
            • Communication: Sending alerts, notifications, or confirmation emails<br />
            • Platform Improvement: Enhancing algorithms, UX, and service discovery<br />
            • Compliance: Fulfilling obligations under Indian IT & data protection laws<br />
            • Support: Assisting in issue resolution using encrypted IDs (ServiceSeekerID, ServiceRequestID, ServiceProviderID)<br /><br />
            Gignut does not access or monitor private communications between Customers and Professionals once contact details are exchanged.
          </p>
        </div>
      </div>
    </>
  );
};

export default HowWeUseYourInformation;
