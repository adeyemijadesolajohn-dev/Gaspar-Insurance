import React from "react";
import "../styles/Footer.scss";
import { FaSquareFacebook, FaInstagram, FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className="footer-container">
      <div className="footer-content">
        <p className="footer-title">General Inquiries</p>
        <p className="footer-description">
          Reach us at{" "}
          <a
            href="mailto:info@gasparinsurance.com?subject=General%20Inquiry%20from%20Website&body=Hello,%0A%0AI%20have%20a%20general%20question%20about%20Gaspar%20Insurance.%0A%0AThank%20you."
            className="footer-email"
          >
            info@gasparinsurance.com
          </a>{" "}
          and we will get back to you asap
        </p>
      </div>

      <div className="footer-content">
        <p className="footer-title">Working at Gaspar?</p>
        <p className="footer-description">
          visit our careers page or send us an email at{" "}
          <a
            href="mailto:careers@gasparinsurance.com?subject=Career%20Inquiry%20from%20Website&body=Hello,%0A%0AI%20am%20interested%20in%20working%20at%20Gaspar%20Insurance.%0A%0AThank%20you."
            className="footer-email"
          >
            careers@gasparinsurance.com
          </a>
        </p>
      </div>

      <div className="footer-content">
        <p className="footer-title">Insurance Agent?</p>
        <p className="footer-description">
          Become an insurance agent by contacting us at{" "}
          <a
            href="mailto:agents@gaspar.com?subject=Agent%20Inquiry%20from%20Website&body=Hello,%0A%0AI%20am%20interested%20in%20becoming%20an%20insurance%20agent%20with%20Gaspar%20Insurance.%0A%0AThank%20you."
            className="footer-email"
          >
            agents@gaspar.com
          </a>
        </p>
      </div>

      <div className="footer-follow">
        <p className="footer-text">Follow Us</p>

        <div className="footer-socials">
          <a
            href="https://www.facebook.com/ajohnnie"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
          >
            <FaSquareFacebook className="footer-icon" />
          </a>

          <a
            href="https://www.instagram.com/john.doe47500"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
          >
            <FaInstagram className="footer-icon" />
          </a>

          <a
            href="https://x.com/CrownJohnn29487"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
          >
            <FaXTwitter className="footer-icon" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Footer;
