import React from 'react';
import LockIcon from '../../assets/Lock.svg';
import './Section.css';

const DataStorageAndSecurity = () => {
  return (
    <>
      <div id="6.-Data-Storage-and-Security" className="divider"></div>
      <div className="privacy-bloc data_storage">
        <div className="header_section_wrapper">
          <img src={LockIcon} loading="lazy" alt="" className="privacy_icon top-margin big" />
          <h4>6. Data Storage and Security</h4>
        </div>
        <div className="content_wrapper">
          <p>
            <br />
            • Data is stored in secure, encrypted cloud servers with end-to-end protection.<br />
            • We follow ISO/IEC 27001-aligned and IT Rules 2011-compliant security practices.<br />
            • Access is role-based and protected through strict authentication layers.<br />
            • Regular audits and vulnerability assessments are conducted.<br /><br />
            We ensure that no admin can view or extract personal data directly — all support operations are ID-based.<br />
          </p>
        </div>
      </div>
    </>
  );
};

export default DataStorageAndSecurity;
