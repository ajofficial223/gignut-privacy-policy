import React from 'react';
import WorldIcon from '../../assets/World.svg';
import './Section.css';

const DataRetention = () => {
  return (
    <>
      <div id="7.-Data-Retention" className="divider"></div>
      <div className="privacy-bloc data_storage">
        <div className="header_section_wrapper">
          <img src={WorldIcon} loading="lazy" alt="" className="privacy_icon top-margin big" />
          <h4>7. Data Retention</h4>
        </div>
        <div className="content_wrapper">
          <p>
            We retain data only as long as necessary to provide services or comply with legal obligations. If you delete your account, your personal data will be purged within 30 days except where retention is required by law or audit purposes.<br />
          </p>
        </div>
      </div>
    </>
  );
};

export default DataRetention;
