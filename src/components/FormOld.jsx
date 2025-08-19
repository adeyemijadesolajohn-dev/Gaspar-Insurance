import React, { useState, useEffect, useRef } from "react";
import "../styles/Form.scss";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import TimePicker from "react-time-picker";
import "react-time-picker/dist/TimePicker.css";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

import {
  FaWhatsapp,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaPhone,
  FaEnvelope,
  FaTelegramPlane,
  FaSkype,
  FaSnapchatGhost,
  FaRedditAlien,
  FaYoutube,
  FaViber,
  FaWeixin,
  FaDiscord,
  FaPinterest,
  FaTumblrSquare,
  FaFlickr,
  FaQuora,
  FaTiktok,
  FaGithub,
  FaStackOverflow,
  FaDev,
  FaDeviantart,
  FaBehance,
  FaDribbble,
  FaSlack,
  FaKeybase,
  FaMastodon,
  FaGoogle,
  FaYahoo,
  FaApple,
  FaMicrosoft,
  FaSignal,
  FaLine,
  FaTwitch,
  FaMedium,
} from "react-icons/fa";

import { FaXTwitter, FaSignalMessenger } from "react-icons/fa6";
import { BsMicrosoftTeams } from "react-icons/bs";
import { SiZoom, SiGmail, SiMedium, SiGooglemeet } from "react-icons/si";
import { ImHangouts } from "react-icons/im";

import { AiOutlineExport, AiOutlineMail } from "react-icons/ai";
import { IoClose } from "react-icons/io5";

const CheckCircleIcon = () => (
  <svg
    className="checkmark"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 52 52"
  >
    <circle className="checkmark__circle" cx="26" cy="26" r="25" fill="none" />
    <path
      className="checkmark__check"
      fill="none"
      d="M14.1 27.2l7.1 7.2 16.7-16.8"
    />
  </svg>
);

const Form = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    preferredContactMethod: "",
    additionalInfo: "",
  });

  const [dateRange, setDateRange] = useState([null, null]);
  const [timeRange, setTimeRange] = useState([null, null]);
  const [startDate, endDate] = dateRange;
  const [startTime, endTime] = timeRange;

  const [errors, setErrors] = useState({});
  const [asteriskColor, setAsteriskColor] = useState({});
  const [showCharCount, setShowCharCount] = useState({});
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showContactDropdown, setShowContactDropdown] = useState(false);
  const [contactSearchTerm, setContactSearchTerm] = useState("");
  const [showContactModal, setShowContactModal] = useState(false);
  const [selectedContactMethod, setSelectedContactMethod] = useState(null);
  const [contactDetail, setContactDetail] = useState("");
  const [isAdditionalInfoFocused, setIsAdditionalInfoFocused] = useState(false);

  const formRef = useRef(null);
  const contactInputRef = useRef(null);

  const maxChars = {
    firstName: 20,
    lastName: 20,
    additionalInfo: 200,
  };

  const contactMethods = [
    {
      name: "WhatsApp",
      icon: FaWhatsapp,
      format: (detail) => `WhatsApp: ${detail}`,
    },
    {
      name: "Twitter",
      icon: FaXTwitter,
      format: (detail) => `Twitter: @${detail}`,
    },
    {
      name: "LinkedIn",
      icon: FaLinkedin,
      format: (detail) => `LinkedIn: www.linkedin.com/in/${detail}`,
    },
    {
      name: "Facebook",
      icon: FaFacebook,
      format: (detail) => `Facebook: ${detail}`,
    },
    {
      name: "Instagram",
      icon: FaInstagram,
      format: (detail) => `Instagram: @${detail}`,
    },
    {
      name: "Phone Call",
      icon: FaPhone,
      format: (detail) => `Phone: ${detail}`,
    },
    { name: "Email", icon: FaEnvelope, format: (detail) => `Email: ${detail}` },
    {
      name: "Telegram",
      icon: FaTelegramPlane,
      format: (detail) => `Telegram: @${detail}`,
    },
    { name: "Skype", icon: FaSkype, format: (detail) => `Skype: ${detail}` },
    {
      name: "Snapchat",
      icon: FaSnapchatGhost,
      format: (detail) => `Snapchat: ${detail}`,
    },
    {
      name: "Reddit",
      icon: FaRedditAlien,
      format: (detail) => `Reddit: u/${detail}`,
    },
    {
      name: "YouTube",
      icon: FaYoutube,
      format: (detail) => `YouTube: ${detail}`,
    },
    { name: "Viber", icon: FaViber, format: (detail) => `Viber: ${detail}` },
    { name: "WeChat", icon: FaWeixin, format: (detail) => `WeChat: ${detail}` },
    {
      name: "Discord",
      icon: FaDiscord,
      format: (detail) => `Discord: ${detail}`,
    },
    {
      name: "Pinterest",
      icon: FaPinterest,
      format: (detail) => `Pinterest: ${detail}`,
    },
    {
      name: "Tumblr",
      icon: FaTumblrSquare,
      format: (detail) => `Tumblr: ${detail}`,
    },
    { name: "Flickr", icon: FaFlickr, format: (detail) => `Flickr: ${detail}` },
    { name: "Quora", icon: FaQuora, format: (detail) => `Quora: ${detail}` },
    { name: "TikTok", icon: FaTiktok, format: (detail) => `TikTok: ${detail}` },
    { name: "Github", icon: FaGithub, format: (detail) => `Github: ${detail}` },
    {
      name: "Stack Overflow",
      icon: FaStackOverflow,
      format: (detail) => `Stack Overflow: ${detail}`,
    },
    { name: "Dev.to", icon: FaDev, format: (detail) => `Dev.to: ${detail}` },
    { name: "Medium", icon: FaMedium, format: (detail) => `Medium: ${detail}` },
    {
      name: "Behance",
      icon: FaBehance,
      format: (detail) => `Behance: ${detail}`,
    },
    {
      name: "Dribbble",
      icon: FaDribbble,
      format: (detail) => `Dribbble: ${detail}`,
    },
    { name: "Slack", icon: FaSlack, format: (detail) => `Slack: ${detail}` },
    {
      name: "Keybase",
      icon: FaKeybase,
      format: (detail) => `Keybase: ${detail}`,
    },
    {
      name: "Mastodon",
      icon: FaMastodon,
      format: (detail) => `Mastodon: ${detail}`,
    },
    {
      name: "Twitch",
      icon: FaTwitch,
      format: (detail) => `Twitch: ${detail}`,
    },
    {
      name: "Google",
      icon: FaGoogle,
      format: (detail) => `Google Meet: ${detail}`,
    },
    {
      name: "Gmail",
      icon: SiGmail,
      format: (detail) => `Gmail: ${detail}`,
    },
    {
      name: "Google Meet",
      icon: SiGooglemeet,
      format: (detail) => `Google Meet: ${detail}`,
    },
    {
      name: "Google Hangouts",
      icon: ImHangouts,
      format: (detail) => `Google Hangouts: ${detail}`,
    },
    {
      name: "DevianArt",
      icon: FaDeviantart,
      format: (detail) => `DevianArt: ${detail}`,
    },
    {
      name: "Yahoo Messenger",
      icon: FaYahoo,
      format: (detail) => `Yahoo Messenger: ${detail}`,
    },
    {
      name: "Outlook",
      icon: AiOutlineMail,
      format: (detail) => `Outlook: ${detail}`,
    },
    {
      name: "iMessage",
      icon: FaApple,
      format: (detail) => `iMessage: ${detail}`,
    },
    {
      name: "Microsoft",
      icon: FaMicrosoft,
      format: (detail) => `Microsoft: ${detail}`,
    },
    {
      name: "Microsoft Teams",
      icon: BsMicrosoftTeams,
      format: (detail) => `Microsoft Teams: ${detail}`,
    },
    { name: "Signal", icon: FaSignal, format: (detail) => `Signal: ${detail}` },
    {
      name: "Signal Messenger",
      icon: FaSignalMessenger,
      format: (detail) => `Signal Messenger: ${detail}`,
    },
    { name: "Line", icon: FaLine, format: (detail) => `Line: ${detail}` },
    { name: "Zoom", icon: SiZoom, format: (detail) => `Zoom: ${detail}` },
    { name: "Medium", icon: SiMedium, format: (detail) => `Medium: ${detail}` },
  ];

  const validateField = (name, value) => {
    let error = "";
    let isValid = true;

    if (
      ["firstName", "lastName", "email", "phoneNumber"].includes(name) &&
      value.trim() === ""
    ) {
      error = "This field is required.";
      isValid = false;
    }

    if ((name === "firstName" || name === "lastName") && value.length > 20) {
      error = `Maximum ${maxChars[name]} characters allowed.`;
      isValid = false;
    }

    if (name === "phoneNumber") {
      const sanitizedValue = value.replace(/\D/g, "");
      if (
        sanitizedValue.length > 0 &&
        sanitizedValue.length !== 9 &&
        sanitizedValue.length !== 11
      ) {
        error = "Phone number must be 9 or 11 digits.";
        isValid = false;
      }
    }

    if (name === "email" && value.trim() !== "") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        error = "Please enter a valid email address.";
        isValid = false;
      }
    }

    setErrors((prev) => ({ ...prev, [name]: error }));
    setAsteriskColor((prev) => ({
      ...prev,
      [name]: isValid ? "green" : "red",
    }));
    return isValid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === "phoneNumber") {
      const sanitizedValue = value.replace(/\D/g, "");
      if (sanitizedValue.length === 9) {
        newValue = sanitizedValue.replace(/^(\d{2})(\d{7})$/, "$1 $2");
      } else if (sanitizedValue.length === 11) {
        newValue = sanitizedValue.replace(
          /^(\d{4})(\d{3})(\d{4})$/,
          "$1 $2 $3"
        );
      } else if (sanitizedValue.length > 11) {
        newValue = sanitizedValue.substring(0, 11);
      }
    }

    if (maxChars[name] && newValue.length > maxChars[name]) {
      alert(
        `You've reached the maximum limit of ${maxChars[name]} characters.`
      );
      newValue = newValue.substring(0, maxChars[name]);
    }

    setFormData((prev) => ({ ...prev, [name]: newValue }));
    validateField(name, newValue);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let formIsValid = true;
    for (const name of ["firstName", "lastName", "email", "phoneNumber"]) {
      if (!validateField(name, formData[name])) {
        formIsValid = false;
      }
    }

    if (formIsValid) {
      setShowSuccessModal(true);
    }
  };

  const formatDateTimeForExport = () => {
    const formatFullDate = (date) => {
      const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      };
      const formatted = new Date(date).toLocaleDateString("en-US", options);
      const day = formatted.match(/\d+/)[0];
      const suffix =
        ["st", "nd", "rd"][((day / 10) % 10 !== 1) * ((day % 10) - 1)] || "th";
      return formatted.replace(/\d+/, `${day}${suffix}`);
    };

    const formatTime = (date) =>
      new Date(date).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      });

    let datePart = "";
    if (startDate && endDate) {
      if (startDate.toDateString() === endDate.toDateString()) {
        datePart = formatFullDate(startDate);
      } else {
        datePart = `${formatFullDate(startDate)} to ${formatFullDate(endDate)}`;
      }
    } else if (startDate) {
      datePart = formatFullDate(startDate);
    }

    let timePart = "";
    if (startTime && endTime) {
      if (startTime.getTime() === endTime.getTime()) {
        timePart = formatTime(startTime);
      } else {
        timePart = `${formatTime(startTime)} - ${formatTime(endTime)}`;
      }
    } else if (startTime) {
      timePart = formatTime(startTime);
    }

    const separator = datePart && timePart ? " | time: " : "";
    return `${datePart}${separator}${timePart}`;
  };

  const exportAsImage = () => {
    html2canvas(formRef.current).then((canvas) => {
      const link = document.createElement("a");
      link.download = "form_submission.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    });
  };

  const exportAsPDF = () => {
    html2canvas(formRef.current).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      pdf.save("form_submission.pdf");
    });
  };

  const exportAsEmail = () => {
    const formattedDateTime = formatDateTimeForExport();
    const emailBody = `
      Form Submission Details:

      Full Name: ${formData.firstName} ${formData.lastName}
      Email Address: ${formData.email}
      Phone Number: ${formData.phoneNumber}

      Best Time to Contact: ${formattedDateTime || "Not specified"}

      Preferred Method of Contact: ${
        formData.preferredContactMethod || "Not specified"
      }

      Additional Information: ${formData.additionalInfo || "None"}
    `;

    const mailtoLink = `mailto:${
      formData.email
    }?subject=Your Submitted Form Details&body=${encodeURIComponent(
      emailBody
    )}`;
    window.location.href = mailtoLink;
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        contactInputRef.current &&
        !contactInputRef.current.contains(event.target)
      ) {
        setShowContactDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [contactInputRef]);

  const displayedContactTime = () => {
    const formatDate = (date) => date.toLocaleDateString("en-GB");
    const formatTime = (time) =>
      time.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });

    let dateStr = "";
    if (startDate && endDate) {
      if (startDate.toDateString() === endDate.toDateString()) {
        dateStr = formatDate(startDate);
      } else {
        dateStr = `${formatDate(startDate)} - ${formatDate(endDate)}`;
      }
    } else if (startDate) {
      dateStr = formatDate(startDate);
    }

    let timeStr = "";
    if (startTime && endTime) {
      if (startTime.getTime() === endTime.getTime()) {
        timeStr = formatTime(startTime);
      } else {
        timeStr = `${formatTime(startTime)} - ${formatTime(endTime)}`;
      }
    } else if (startTime) {
      timeStr = formatTime(startTime);
    }

    const separator = dateStr && timeStr ? " | " : "";
    return `${dateStr}${separator}${timeStr}`;
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} ref={formRef} className="form">
        <div className="form-content">
          <div className="form-input-field">
            <input
              className="form-input"
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              onFocus={() =>
                setShowCharCount((prev) => ({ ...prev, firstName: true }))
              }
              onBlur={() =>
                setShowCharCount((prev) => ({ ...prev, firstName: false }))
              }
              maxLength={maxChars.firstName}
              required
            />
            <label htmlFor="firstName" className="form-label">
              First Name{" "}
              <span
                className="asterisk"
                style={{ color: asteriskColor.firstName }}
              >
                *
              </span>
            </label>
            {showCharCount.firstName && (
              <span
                className="char-count"
                style={{
                  color: `hsl(${
                    200 - (formData.firstName.length / maxChars.firstName) * 200
                  }, 100%, 50%)`,
                }}
              >
                {formData.firstName.length}/{maxChars.firstName}
              </span>
            )}
            {errors.firstName && (
              <div className="error-message">{errors.firstName}</div>
            )}
          </div>
        </div>

        <div className="form-content">
          <div className="form-input-field">
            <input
              className="form-input"
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              onFocus={() =>
                setShowCharCount((prev) => ({ ...prev, lastName: true }))
              }
              onBlur={() =>
                setShowCharCount((prev) => ({ ...prev, lastName: false }))
              }
              maxLength={maxChars.lastName}
              required
            />
            <label htmlFor="lastName" className="form-label">
              Last Name{" "}
              <span
                className="asterisk"
                style={{ color: asteriskColor.lastName }}
              >
                *
              </span>
            </label>
            {showCharCount.lastName && (
              <span
                className="char-count"
                style={{
                  color: `hsl(${
                    200 - (formData.lastName.length / maxChars.lastName) * 200
                  }, 100%, 50%)`,
                }}
              >
                {formData.lastName.length}/{maxChars.lastName}
              </span>
            )}
            {errors.lastName && (
              <div className="error-message">{errors.lastName}</div>
            )}
          </div>
        </div>

        <div className="form-content">
          <div className="form-input-field">
            <input
              className="form-input"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <label htmlFor="email" className="form-label">
              Email Address{" "}
              <span className="asterisk" style={{ color: asteriskColor.email }}>
                *
              </span>
            </label>
            {errors.email && (
              <div className="error-message">{errors.email}</div>
            )}
          </div>
        </div>

        <div className="form-content">
          <div className="form-input-field">
            <input
              className="form-input"
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              required
            />
            <label htmlFor="phoneNumber" className="form-label">
              Phone Number{" "}
              <span
                className="asterisk"
                style={{ color: asteriskColor.phoneNumber }}
              >
                *
              </span>
            </label>
            {errors.phoneNumber && (
              <div className="error-message">{errors.phoneNumber}</div>
            )}
          </div>
        </div>

        <div className="form-content">
          <div className="form-input-field date-time-picker">
            <div className="date-picker-wrapper">
              <DatePicker
                selectsRange
                startDate={startDate}
                endDate={endDate}
                onChange={(update) => setDateRange(update)}
                dateFormat="dd/MM/yyyy"
                isClearable
                placeholderText="Select a date range"
                className="date-picker form-input"
              />
            </div>
            <div className="time-picker-wrapper">
              <DatePicker
                selected={startTime}
                onChange={(date) => setTimeRange([date, endTime])}
                showTimeSelect
                showTimeSelectOnly
                timeIntervals={15}
                dateFormat="h:mm aa"
                placeholderText="Start time"
                className="time-picker form-input"
              />
              <DatePicker
                selected={endTime}
                onChange={(date) => setTimeRange([startTime, date])}
                showTimeSelect
                showTimeSelectOnly
                timeIntervals={15}
                dateFormat="h:mm aa"
                placeholderText="End time"
                className="time-picker form-input"
              />
            </div>

            <label htmlFor="bestTimeToContact" className="form-label">
              Best time to contact you?
            </label>
          </div>
        </div>

        <div className="form-content">
          <div className="form-input-field" ref={contactInputRef}>
            <input
              className="form-input"
              type="text"
              name="preferredContactMethod"
              onFocus={() => setShowContactDropdown(true)}
              onChange={(e) => setContactSearchTerm(e.target.value)}
              placeholder="Select or type to filter"
            />
            <label htmlFor="preferredContactMethod" className="form-label">
              What's your preferred method of contact?
            </label>
            {formData.preferredContactMethod && (
              <h4 className="preferred-contact-display">
                <span className="icon">
                  {contactMethods.find((m) =>
                    formData.preferredContactMethod.startsWith(m.name + ":")
                  )?.icon &&
                    React.createElement(
                      contactMethods.find((m) =>
                        formData.preferredContactMethod.startsWith(m.name + ":")
                      ).icon,
                      {
                        className: "display-icon",
                      }
                    )}
                </span>
                <span className="text">{formData.preferredContactMethod}</span>
              </h4>
            )}
            {showContactDropdown && (
              <div className="dropdown">
                {contactMethods
                  .filter((method) =>
                    method.name
                      .toLowerCase()
                      .includes(contactSearchTerm.toLowerCase())
                  )
                  .map((method, index) => (
                    <div
                      key={index}
                      className="dropdown-item"
                      onClick={() => {
                        setSelectedContactMethod(method);
                        setShowContactModal(true);
                        setShowContactDropdown(false);
                      }}
                    >
                      <method.icon className="contact-icon" /> {method.name}
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>

        <div
          className={`form-content ${
            formData.additionalInfo || isAdditionalInfoFocused ? "focused" : ""
          }`}
        >
          <div className="form-input-field">
            <textarea
              className="form-textarea"
              name="additionalInfo"
              value={formData.additionalInfo}
              onChange={handleChange}
              onFocus={() => {
                setShowCharCount((prev) => ({
                  ...prev,
                  additionalInfo: true,
                }));
                setIsAdditionalInfoFocused(true);
              }}
              onBlur={() => {
                setShowCharCount((prev) => ({
                  ...prev,
                  additionalInfo: false,
                }));
                setIsAdditionalInfoFocused(false);
              }}
              maxLength={maxChars.additionalInfo}
            />
            <label htmlFor="additionalInfo" className="form-label">
              Do you have any additional information?
            </label>
            {showCharCount.additionalInfo && (
              <span
                className="text-char-count"
                style={{
                  color: `hsl(${
                    200 -
                    (formData.additionalInfo.length / maxChars.additionalInfo) *
                      200
                  }, 100%, 50%)`,
                }}
              >
                {formData.additionalInfo.length}/{maxChars.additionalInfo}
              </span>
            )}
          </div>
        </div>

        <button type="submit" className="form-button">
          Submit your Message
        </button>

        <p className="disclaimer">
          Gaspar uses the contact information you provide to us to contact you
          about our relevant content, products and services. You may unsubscribe
          from these communications at any time. For information, check out our{" "}
          <a
            className="privacy-link"
            rel="noopener noreferrer"
            href="#"
            onClick={() => setShowPrivacyModal(true)}
          >
            Privacy Policy
          </a>
          .
        </p>
      </form>

      {showPrivacyModal && (
        <div className="modal-overlay">
          <div className="modal-content privacy-modal">
            <button
              className="close-button"
              onClick={() => setShowPrivacyModal(false)}
            >
              <IoClose className="close-icon" />
            </button>
            <h2 className="modal-title">Privacy Policy</h2>
            <p className="privacy-text">
              This Privacy Policy describes how we collect, use, and disclose
              your personal information when you use our insurance services. We
              are committed to protecting your privacy and handling your data
              transparently...
            </p>
          </div>
        </div>
      )}

      {showSuccessModal && (
        <div className="modal-overlay">
          <div className="modal-content success-modal">
            <div className="animated-circle-check">
              <CheckCircleIcon />
            </div>
            <p className="success-message">
              Thank you, {formData.firstName} {formData.lastName}! Your form has
              been successfully sent.
            </p>
            <div className="export-buttons">
              <button className="export-button" onClick={exportAsImage}>
                Export as Image
              </button>
              <button className="export-button" onClick={exportAsPDF}>
                Export as PDF
              </button>
              <button className="export-button" onClick={exportAsEmail}>
                Email to me
              </button>
            </div>
            <button
              onClick={() => setShowSuccessModal(false)}
              className="finish-button"
            >
              Finish
            </button>
          </div>
        </div>
      )}

      {showContactModal && selectedContactMethod && (
        <div className="modal-overlay">
          <div className="modal-content contact-modal">
            <button
              className="close-button"
              onClick={() => {
                setShowContactModal(false);
                setContactDetail("");
              }}
            >
              <IoClose className="close-icon" />
            </button>
            <h3 className="modal-title">
              Enter your {selectedContactMethod.name} details
            </h3>
            <div className="input-with-icon">
              <selectedContactMethod.icon className="contact-icon" />
              <input
                className="contact-input"
                type="text"
                value={contactDetail}
                onChange={(e) => setContactDetail(e.target.value)}
                placeholder="e.g., your_username or phone number"
              />
              <label className="contact-label" htmlFor="contactDetail">
                Details
              </label>
            </div>
            <div className="modal-buttons">
              <button
                className="cancel-button"
                onClick={() => {
                  setShowContactModal(false);
                  setContactDetail("");
                }}
              >
                Cancel
              </button>
              <button
                className="ok-button"
                onClick={() => {
                  const formattedDetail =
                    selectedContactMethod.format(contactDetail);
                  setFormData((prev) => ({
                    ...prev,
                    preferredContactMethod: formattedDetail,
                  }));
                  setShowContactModal(false);
                }}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Form;
