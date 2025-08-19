import React, { useState } from "react";
import "../styles/Header.scss";
import { FiPhoneCall, FiPhone } from "react-icons/fi";
import { FaCommentSms, FaWhatsapp } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";

const Header = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const phoneNumber = "2348117208282";
  const displayPhoneNumber = "+234 811 720 8282";

  const handleLinkClick = (e) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="header-container">
      <div className="header-content">
        <p className="contact-us">CONTACT US</p>

        <h1 className="header-title">
          <span className="header-title-span">Work for yourself,</span> not by
          yourself, with Gaspar Insurance
        </h1>

        <p className="header-description">
          Send us a message and we'll get your questions answered as soon as
          possible.
        </p>

        <div className="header-actions">
          <button type="button" className="header-button">
            Find an agent
          </button>

          <a href="#" className="header-link" onClick={handleLinkClick}>
            <p className="phone-number">{displayPhoneNumber}</p>

            <FiPhone className="phone-icon" />
          </a>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="contact-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={handleCloseModal}>
              <IoClose className="close-icon" />
            </button>

            <h3 className="modal-title">Contact Us</h3>

            <div className="contact-options">
              <a href={`tel:${phoneNumber}`} className="contact-option">
                <FiPhoneCall className="icon" />

                <span className="contact-span">Call {displayPhoneNumber}</span>
              </a>

              <a href={`sms:${phoneNumber}`} className="contact-option">
                <FaCommentSms className="icon" />

                <span className="contact-span">Send SMS</span>
              </a>

              <a
                href={`https://wa.me/${phoneNumber}`}
                className="contact-option"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp className="icon" />

                <span className="contact-span">WhatsApp Chat</span>
              </a>

              <a
                href={`https://wa.me/${phoneNumber}?text=Hey, I'd like to schedule a call`}
                className="contact-option"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp className="icon" />

                <span className="contact-span">WhatsApp Call</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
