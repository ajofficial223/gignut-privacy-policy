import React from 'react';
import HourglassIcon from '../../assets/Hourglass.svg';
import './Section.css';

const SharingAndDisclosure = () => {
  return (
    <>
      <div id="8.-Sharing-and-Disclosure" className="divider"></div>
      <div className="privacy-bloc third_parties">
        <div className="header_section_wrapper">
          <img src={HourglassIcon} loading="lazy" alt="" className="privacy_icon top-margin big" />
          <h4>8. Sharing and Disclosure</h4>
        </div>
        <div className="content_wrapper">
          <p>
            Gignut does not sell, rent, or trade user data. Information may be shared only under the following conditions:<br /><br />
            • With consent: When users intentionally exchange details via lead unlocking<br />
            • With legal authorities: When required under applicable laws<br />
            • With technical partners: Limited to infrastructure and support providers under strict confidentiality agreements<br />
          </p>
        </div>
      </div>
    </>
  );
};

export default SharingAndDisclosure;
