import React from 'react';
import Introduction from './sections/Introduction';
import Scope from './sections/Scope';
import InformationWeCollect from './sections/InformationWeCollect';
import HowWeUseYourInformation from './sections/HowWeUseYourInformation';
import CookiesAndTracking from './sections/CookiesAndTracking';
import DataStorageAndSecurity from './sections/DataStorageAndSecurity';
import DataRetention from './sections/DataRetention';
import SharingAndDisclosure from './sections/SharingAndDisclosure';
import YourRights from './sections/YourRights';
import ChildrensPrivacy from './sections/ChildrensPrivacy';
import ThirdPartyLinks from './sections/ThirdPartyLinks';
import DataBreachResponse from './sections/DataBreachResponse';
import InternationalDataTransfer from './sections/InternationalDataTransfer';
import PolicyUpdates from './sections/PolicyUpdates';
import ContactInformation from './sections/ContactInformation';
import ClosingNote from './sections/ClosingNote';
import './PrivacyContent.css';

const PrivacyContent = () => {
  return (
    <div className="privacy_content_wrapper">
      <div className="intro_wrapper">
        <h3>The Gignut Privacy Policy</h3>
      </div>
      
      <Introduction />
      <Scope />
      <InformationWeCollect />
      <HowWeUseYourInformation />
      <CookiesAndTracking />
      <DataStorageAndSecurity />
      <DataRetention />
      <SharingAndDisclosure />
      <YourRights />
      <ChildrensPrivacy />
      <ThirdPartyLinks />
      <DataBreachResponse />
      <InternationalDataTransfer />
      <PolicyUpdates />
      <ContactInformation />
      <ClosingNote />
    </div>
  );
};

export default PrivacyContent;
