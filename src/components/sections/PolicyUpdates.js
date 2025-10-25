import React from 'react';
import ThirdPartyIcon from '../../assets/Third-Party.svg';
import './Section.css';

const PolicyUpdates = () => {
  return (
    <>
      <div id="14.-Policy-Updates" className="divider"></div>
      <div className="privacy-bloc third_parties">
        <div className="header_section_wrapper">
          <img src={ThirdPartyIcon} loading="lazy" alt="" className="privacy_icon top-margin big" />
          <h4>14. Policy Updates</h4>
        </div>
        <div className="content_wrapper">
          <p>
            We may update this policy from time to time to reflect legal or technical changes. Updated versions will be published on this page with revision dates.<br />
          </p>
        </div>
      </div>
    </>
  );
};

export default PolicyUpdates;
