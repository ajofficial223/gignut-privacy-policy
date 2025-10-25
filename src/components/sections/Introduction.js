import React from 'react';
import StopIcon from '../../assets/Stop.svg';
import './Section.css';

const Introduction = () => {
  return (
    <>
      <div id="1.-Introduction" className="divider"></div>
      <div className="privacy-bloc our-role">
        <div className="header_section_wrapper">
          <img src={StopIcon} loading="lazy" alt="" className="privacy_icon top-margin big" />
          <h4>1. Introduction</h4>
        </div>
        <div className="content_wrapper">
          <p>
            Gignut ("Platform," "we," "our," or "us") is a lead-generation marketplace operated by Unified Transformation Consultants, registered under the Shop & Establishment Act, Maharashtra, India.<br /><br />
            We value your privacy and are committed to protecting your personal information. This Privacy Policy describes how we collect, use, store, process and safeguard your information when you use our website, application and related services.<br /><br />
            By using Gignut.com, you consent to the terms of this Privacy Policy and our data handling practices in compliance with applicable Indian laws.
          </p>
        </div>
      </div>
    </>
  );
};

export default Introduction;
