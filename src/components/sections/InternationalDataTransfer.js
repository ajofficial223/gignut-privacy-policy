import React from 'react';
import ThirdPartyIcon from '../../assets/Third-Party.svg';
import './Section.css';

const InternationalDataTransfer = () => {
  return (
    <>
      <div id="13.-International-Data-Transfer" className="divider"></div>
      <div className="privacy-bloc third_parties">
        <div className="header_section_wrapper">
          <img src={ThirdPartyIcon} loading="lazy" alt="" className="privacy_icon top-margin big" />
          <h4>13. International Data Transfer</h4>
        </div>
        <div className="content_wrapper">
          <p>
            Currently, Gignut's data is hosted in India. If future operations involve cross-border transfers, such transfers will comply with the DPDP Act, 2023 and associated rules.<br />
          </p>
        </div>
      </div>
    </>
  );
};

export default InternationalDataTransfer;
