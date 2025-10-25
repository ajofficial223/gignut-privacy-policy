import React from 'react';
import ThirdPartyIcon from '../../assets/Third-Party.svg';
import './Section.css';

const ChildrensPrivacy = () => {
  return (
    <>
      <div id="10.-Children-s-Privacy" className="divider"></div>
      <div className="privacy-bloc third_parties">
        <div className="header_section_wrapper">
          <img src={ThirdPartyIcon} loading="lazy" alt="" className="privacy_icon top-margin big" />
          <h4>10. Children's Privacy</h4>
        </div>
        <div className="content_wrapper">
          <p>
            Gignut is intended for adults (18+). We do not knowingly collect personal data from minors. If you believe a child has provided information, please contact us for prompt deletion.<br />
          </p>
        </div>
      </div>
    </>
  );
};

export default ChildrensPrivacy;
