import React from 'react';
import ThirdPartyIcon from '../../assets/Third-Party.svg';
import './Section.css';

const DataBreachResponse = () => {
  return (
    <>
      <div id="12.-Data-Breach-Response" className="divider"></div>
      <div className="privacy-bloc third_parties">
        <div className="header_section_wrapper">
          <img src={ThirdPartyIcon} loading="lazy" alt="" className="privacy_icon top-margin big" />
          <h4>12. Data Breach Response</h4>
        </div>
        <div className="content_wrapper">
          <p>
            In the event of a data breach:<br />
            • Affected users will be promptly notified.<br />
            • Authorities will be informed as per Section 43A of the IT Act, 2000.<br />
            • Corrective and preventive actions will be taken immediately.<br />
          </p>
        </div>
      </div>
    </>
  );
};

export default DataBreachResponse;
