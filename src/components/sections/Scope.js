import React from 'react';
import CollectIcon from '../../assets/Collect.svg';
import CheckIcon from '../../assets/Check.svg';
import CrossIcon from '../../assets/Cross.svg';
import './Section.css';

const Scope = () => {
  return (
    <>
      <div id="2.-Scope" className="divider"></div>
      <div className="privacy-bloc collect-data">
        <div className="header_section_wrapper">
          <img src={CollectIcon} loading="lazy" alt="" className="privacy_icon top-margin big" />
          <h4>2. Scope</h4>
        </div>
        <div className="content_wrapper">
          <p>
            <strong>This Policy applies to:</strong><br /><br />
            • Customers (Seekers) posting requirements or service requests<br />
            • Professionals (Providers) registering to access leads<br />
            • Visitors browsing Gignut.com without registration<br />
            • Any other individual interacting with our platform, directly or indirectly.<br />
          </p>
          <div className="datatable_mobile">
            <div className="small_data_table">
              <div className="small_dt_header">
                <div className="small_datatable_header_atom">
                  <div className="datatable_category_name center">DATA YOU GIVE</div>
                </div>
                <div className="small_datatable_header_atom">
                  <div className="datatable_category_name center">DATA <br />WE COLLECT</div>
                </div>
                <div className="small_datatable_header_atom action">
                  <div className="datatable_category_name">ACTION</div>
                </div>
              </div>
              <div className="small_datatable_line">
                <div className="small_datatable_line_atom">
                  <div className="check on"></div>
                </div>
                <div className="small_datatable_line_atom">
                  <div className="check off"></div>
                </div>
                <div className="small_datatable_line_atom action">
                  <p className="datatable_text">You request a demo of Bearer<br /></p>
                </div>
              </div>
              <div className="divider datatable"></div>
              <div className="small_datatable_line">
                <div className="small_datatable_line_atom">
                  <div className="check on"></div>
                </div>
                <div className="small_datatable_line_atom">
                  <div className="check off"></div>
                </div>
                <div className="small_datatable_line_atom action">
                  <p className="datatable_text">We call you<br /></p>
                </div>
              </div>
              <div className="divider datatable"></div>
              <div className="small_datatable_line">
                <div className="small_datatable_line_atom">
                  <div className="check on"></div>
                </div>
                <div className="small_datatable_line_atom">
                  <div className="check on"></div>
                </div>
                <div className="small_datatable_line_atom action">
                  <p className="datatable_text">You use Bearer<br /></p>
                </div>
              </div>
              <div className="divider datatable"></div>
              <div className="small_datatable_line">
                <div className="small_datatable_line_atom">
                  <div className="check off"></div>
                </div>
                <div className="small_datatable_line_atom">
                  <div className="check on"></div>
                </div>
                <div className="small_datatable_line_atom action">
                  <p className="datatable_text">You receive emails from us<br /></p>
                </div>
              </div>
              <div className="divider datatable"></div>
              <div className="small_datatable_line">
                <div className="small_datatable_line_atom">
                  <div className="check on"></div>
                </div>
                <div className="small_datatable_line_atom">
                  <div className="check on"></div>
                </div>
                <div className="small_datatable_line_atom action">
                  <p className="datatable_text">You chat with us for customer support<br /></p>
                </div>
              </div>
              <div className="divider datatable"></div>
              <div className="small_datatable_line">
                <div className="small_datatable_line_atom">
                  <div className="check on"></div>
                </div>
                <div className="small_datatable_line_atom">
                  <div className="check off"></div>
                </div>
                <div className="small_datatable_line_atom action">
                  <p className="datatable_text">You opt-in to marketing messages<br /></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Scope;
