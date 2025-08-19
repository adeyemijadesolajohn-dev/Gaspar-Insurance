import React, { useEffect, useMemo, useRef, useState } from "react";
import "../styles/Form.scss";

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
import { AiOutlineMail } from "react-icons/ai";
import { IoClose } from "react-icons/io5";

const USE_CUSTOM_DATE_TIME = true;
const USE_CUSTOM_CONTACT = true;

const useFloating = (value, focused) => {
  const hasValue = value != null && String(value).trim() !== "";
  return {
    wrapperClass: `form-group ${focused || hasValue ? "has-value" : ""}`,
    labelClass: `form-label ${focused || hasValue ? "floated" : ""}`,
  };
};

const pad2 = (n) => String(n).padStart(2, "0");
const fmtDate = (d) =>
  `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}/${String(
    d.getFullYear()
  ).slice(-2)}`;
const fmtTime = (hhmm) => {
  if (!hhmm) return "";
  const [h, m] = hhmm.split(":").map(Number);
  const isPM = h >= 12;
  return `${pad2(h)}:${pad2(m)}${isPM ? "pm" : "am"}`;
};
const validTime = (s) => /^([01]\d|2[0-3]):([0-5]\d)$/.test(s);
const genTimes = (interval = 15) => {
  const list = [];
  for (let h = 0; h < 24; h++)
    for (let m = 0; m < 60; m += interval) list.push(`${pad2(h)}:${pad2(m)}`);
  return list;
};

const useMonth = (base = new Date()) => {
  const [y, setY] = useState(base.getFullYear());
  const [m, setM] = useState(base.getMonth());
  const firstDay = new Date(y, m, 1).getDay();
  const days = new Date(y, m + 1, 0).getDate();
  const next = () =>
    setM((prev) => (prev === 11 ? (setY((yy) => yy + 1), 0) : prev + 1));
  const prev = () =>
    setM((prev) => (prev === 0 ? (setY((yy) => yy - 1), 11) : prev - 1));
  const nextYear = () => setY((yy) => yy + 1);
  const prevYear = () => setY((yy) => yy - 1);
  return { y, m, firstDay, days, next, prev, nextYear, prevYear };
};

const DateTimeField = ({
  value,
  onChange,
  placeholder = "Best time to contact you?",
}) => {
  const anchorRef = useRef(null);
  const popRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [focusInput, setFocusInput] = useState(false);

  const [step, setStep] = useState(1);
  const [datesMode, setDatesMode] = useState("range");
  const [timesMode, setTimesMode] = useState("range");

  const [startDate, setStartDate] = useState(null);
  const [endDateOrAlt, setEndDateOrAlt] = useState(null);

  const [startTime, setStartTime] = useState("");
  const [endTimeOrAlt, setEndTimeOrAlt] = useState("");
  const [manualStart, setManualStart] = useState("");
  const [manualEnd, setManualEnd] = useState("");

  const { wrapperClass, labelClass } = useFloating(
    value?.display || "",
    focusInput
  );
  const { y, m, firstDay, days, next, prev, nextYear, prevYear } = useMonth();
  const monthLabel = useMemo(
    () =>
      new Date(y, m, 1).toLocaleString("default", {
        month: "long",
        year: "numeric",
      }),
    [y, m]
  );
  const times = useMemo(() => genTimes(15), []);

  useEffect(() => {
    const h = (e) => {
      if (!open) return;
      if (
        anchorRef.current &&
        !anchorRef.current.contains(e.target) &&
        popRef.current &&
        !popRef.current.contains(e.target)
      )
        setOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, next, prev]);

  const selectDay = (day) => {
    const d = new Date(y, m, day);
    if (!startDate || (startDate && endDateOrAlt)) {
      setStartDate(d);
      setEndDateOrAlt(null);
      return;
    }
    if (datesMode === "range") {
      if (d < startDate) {
        setEndDateOrAlt(startDate);
        setStartDate(d);
      } else setEndDateOrAlt(d);
    } else {
      if (d.getTime() === startDate.getTime()) return;
      setEndDateOrAlt(d);
    }
  };

  const isSelected = (day) => {
    const d = new Date(y, m, day);
    if (!startDate) return false;
    if (datesMode === "range") {
      if (!endDateOrAlt) return d.getTime() === startDate.getTime();
      return d >= startDate && d <= endDateOrAlt;
    }
    return (
      d.getTime() === startDate.getTime() ||
      (!!endDateOrAlt && d.getTime() === endDateOrAlt.getTime())
    );
  };

  const isToday = (day) => {
    const t = new Date();
    return (
      t.getFullYear() === y && t.getMonth() === m && t.getDate() === Number(day)
    );
  };

  const canProceedDates = () =>
    !!startDate &&
    (datesMode === "alt"
      ? !!endDateOrAlt
      : !!endDateOrAlt && endDateOrAlt >= startDate);

  const syncStartManual = (val) => {
    setManualStart(val);
    if (validTime(val)) setStartTime(val);
  };
  const syncEndManual = (val) => {
    setManualEnd(val);
    if (validTime(val)) setEndTimeOrAlt(val);
  };

  const canSaveTimes = () => {
    if (!validTime(startTime) || !validTime(endTimeOrAlt)) return false;
    return timesMode === "range" ? endTimeOrAlt >= startTime : true;
  };

  const clearAll = () => {
    setDatesMode("range");
    setTimesMode("range");
    setStartDate(null);
    setEndDateOrAlt(null);
    setStartTime("");
    setEndTimeOrAlt("");
    setManualStart("");
    setManualEnd("");
    setStep(1);
  };

  const commit = () => {
    const datePart =
      datesMode === "range"
        ? `${fmtDate(startDate)} - ${fmtDate(endDateOrAlt)}`
        : `${fmtDate(startDate)} & ${fmtDate(endDateOrAlt)}`;

    const timePart =
      timesMode === "range"
        ? `${fmtTime(startTime)} - ${fmtTime(endTimeOrAlt)}`
        : `${fmtTime(startTime)} & ${fmtTime(endTimeOrAlt)}`;

    const display = `${datePart} | ${timePart}`;
    onChange?.({
      datesMode,
      startDate,
      endDateOrAlt,
      timesMode,
      startTime,
      endTimeOrAlt,
      display,
    });
    setOpen(false);
  };

  if (!USE_CUSTOM_DATE_TIME) {
    return (
      <div className={wrapperClass}>
        <div className="form-field">
          <input
            className="form-input"
            type="text"
            readOnly
            onFocus={() => setFocusInput(true)}
            onBlur={() => setFocusInput(false)}
            onClick={() => setOpen(true)}
            value={value?.display || ""}
            placeholder=" "
            ref={anchorRef}
            required
          />

          <label className={labelClass}>{placeholder}</label>
        </div>

        {open && (
          <div className="dt-popover" ref={popRef}>
            <div className="dt-native-info">
              <p>Custom picker is disabled. Enter your preferred slot:</p>

              <div className="dt-native-row">
                <input
                  type="text"
                  placeholder="dd/mm/yy - dd/mm/yy | 00:00am - 00:00pm"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      onChange?.({ display: e.currentTarget.value });
                      setOpen(false);
                    }
                  }}
                />

                <button className="btn" onClick={() => setOpen(false)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={wrapperClass}>
      <div className="form-field dt-field">
        <input
          className="form-input"
          type="text"
          readOnly
          onFocus={() => setFocusInput(true)}
          onBlur={() => setFocusInput(false)}
          onClick={() => setOpen(true)}
          value={value?.display || ""}
          placeholder=" "
          ref={anchorRef}
          required
        />

        <label className={labelClass}>{placeholder}</label>

        {open && (
          <div
            className="dt-popover"
            ref={popRef}
            role="dialog"
            aria-modal="true"
          >
            {step === 1 && (
              <>
                <div className="dt-header">
                  <div className="seg">
                    <button
                      className={`seg-btn ${
                        datesMode === "range" ? "active" : ""
                      }`}
                      onClick={() => {
                        setDatesMode("range");
                        setStartDate(null);
                        setEndDateOrAlt(null);
                      }}
                      type="button"
                    >
                      Date: Range
                    </button>

                    <button
                      className={`seg-btn ${
                        datesMode === "alt" ? "active" : ""
                      }`}
                      onClick={() => {
                        setDatesMode("alt");
                        setStartDate(null);
                        setEndDateOrAlt(null);
                      }}
                      type="button"
                    >
                      Date: Alt
                    </button>
                  </div>
                </div>

                <div className="cal-header">
                  <div className="seg nav">
                    <button
                      type="button"
                      onClick={prevYear}
                      aria-label="Prev year"
                    >
                      «
                    </button>

                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Previous month"
                    >
                      ‹
                    </button>
                  </div>

                  <div className="seg title">{monthLabel}</div>

                  <div className="seg nav">
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Next month"
                    >
                      ›
                    </button>

                    <button
                      type="button"
                      onClick={nextYear}
                      aria-label="Next year"
                    >
                      »
                    </button>
                  </div>
                </div>

                <div className="dt-calendar">
                  {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                    <div className="dow" key={d}>
                      {d}
                    </div>
                  ))}

                  {Array.from({ length: firstDay }).map((_, i) => (
                    <div className="empty" key={`e${i}`} />
                  ))}

                  {Array.from({ length: days }).map((_, i) => {
                    const day = i + 1;
                    const classes = [
                      "cell",
                      isToday(day) ? "today" : "",
                      isSelected(day) ? "selected" : "",
                    ]
                      .filter(Boolean)
                      .join(" ");
                    return (
                      <button
                        key={day}
                        type="button"
                        className={classes}
                        onClick={() => selectDay(day)}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>

                <div className="dt-footer">
                  <button type="button" className="link" onClick={clearAll}>
                    Clear
                  </button>

                  <button
                    type="button"
                    className="btn"
                    disabled={!canProceedDates()}
                    onClick={() => setStep(2)}
                  >
                    OK
                  </button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="time-mode">
                  <button
                    type="button"
                    className={`seg-btn ${timesMode === "alt" ? "active" : ""}`}
                    onClick={() => {
                      setTimesMode("alt");
                      setEndTimeOrAlt("");
                      setManualEnd("");
                    }}
                  >
                    Time: Alt
                  </button>

                  <button
                    type="button"
                    className={`seg-btn ${
                      timesMode === "range" ? "active" : ""
                    }`}
                    onClick={() => {
                      setTimesMode("range");
                      setEndTimeOrAlt("");
                      setManualEnd("");
                    }}
                  >
                    Time: Range
                  </button>
                </div>

                <div className="dt-time">
                  <div className="time-col">
                    <div className="floating-label">
                      <span>Start time</span>

                      <select
                        value={startTime}
                        onChange={(e) => {
                          setStartTime(e.target.value);
                          setManualStart(e.target.value);
                        }}
                      >
                        <option value="">Select time</option>
                        {times.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="floating-label">
                      <span>Or enter</span>

                      <input
                        type="text"
                        placeholder="HH:MM"
                        value={manualStart}
                        onChange={(e) => syncStartManual(e.target.value)}
                        onBlur={() => {
                          if (validTime(manualStart)) setStartTime(manualStart);
                        }}
                      />
                    </div>
                  </div>

                  <div className="time-col">
                    <div className="floating-label">
                      <span>
                        {timesMode === "range" ? "End time" : "Second time"}
                      </span>

                      <select
                        value={endTimeOrAlt}
                        onChange={(e) => {
                          setEndTimeOrAlt(e.target.value);
                          setManualEnd(e.target.value);
                        }}
                      >
                        <option value="">
                          {timesMode === "range" ? "Select end" : "Select time"}
                        </option>

                        {times.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="floating-label">
                      <span>Or enter</span>

                      <input
                        type="text"
                        placeholder="HH:MM"
                        value={manualEnd}
                        onChange={(e) => syncEndManual(e.target.value)}
                        onBlur={() => {
                          if (validTime(manualEnd)) setEndTimeOrAlt(manualEnd);
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="dt-footer">
                  <button
                    type="button"
                    className="link"
                    onClick={() => setStep(1)}
                  >
                    Back
                  </button>

                  <div className="seg" />

                  <button
                    type="button"
                    className="btn"
                    disabled={!canSaveTimes()}
                    onClick={commit}
                  >
                    OK
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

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

  const [comboValue, setComboValue] = useState(null);

  const formRef = useRef(null);
  const contactInputRef = useRef(null);

  const maxChars = { firstName: 20, lastName: 20, additionalInfo: 200 };

  const contactMethods = [
    { name: "WhatsApp", icon: FaWhatsapp, format: (d) => `WhatsApp: ${d}` },
    { name: "Twitter", icon: FaXTwitter, format: (d) => `Twitter: @${d}` },
    {
      name: "LinkedIn",
      icon: FaLinkedin,
      format: (d) => `LinkedIn: www.linkedin.com/in/${d}`,
    },
    { name: "Facebook", icon: FaFacebook, format: (d) => `Facebook: ${d}` },
    { name: "Instagram", icon: FaInstagram, format: (d) => `Instagram: @${d}` },
    { name: "Phone Call", icon: FaPhone, format: (d) => `Phone: ${d}` },
    { name: "Email", icon: FaEnvelope, format: (d) => `Email: ${d}` },
    {
      name: "Telegram",
      icon: FaTelegramPlane,
      format: (d) => `Telegram: @${d}`,
    },
    { name: "Skype", icon: FaSkype, format: (d) => `Skype: ${d}` },
    {
      name: "Snapchat",
      icon: FaSnapchatGhost,
      format: (d) => `Snapchat: ${d}`,
    },
    { name: "Reddit", icon: FaRedditAlien, format: (d) => `Reddit: u/${d}` },
    { name: "YouTube", icon: FaYoutube, format: (d) => `YouTube: ${d}` },
    { name: "Viber", icon: FaViber, format: (d) => `Viber: ${d}` },
    { name: "WeChat", icon: FaWeixin, format: (d) => `WeChat: ${d}` },
    { name: "Discord", icon: FaDiscord, format: (d) => `Discord: ${d}` },
    { name: "Pinterest", icon: FaPinterest, format: (d) => `Pinterest: ${d}` },
    { name: "Tumblr", icon: FaTumblrSquare, format: (d) => `Tumblr: ${d}` },
    { name: "Flickr", icon: FaFlickr, format: (d) => `Flickr: ${d}` },
    { name: "Quora", icon: FaQuora, format: (d) => `Quora: ${d}` },
    { name: "TikTok", icon: FaTiktok, format: (d) => `TikTok: ${d}` },
    { name: "Github", icon: FaGithub, format: (d) => `Github: ${d}` },
    {
      name: "Stack Overflow",
      icon: FaStackOverflow,
      format: (d) => `Stack Overflow: ${d}`,
    },
    { name: "Dev.to", icon: FaDev, format: (d) => `Dev.to: ${d}` },
    { name: "Medium", icon: FaMedium, format: (d) => `Medium: ${d}` },
    { name: "Behance", icon: FaBehance, format: (d) => `Behance: ${d}` },
    { name: "Dribbble", icon: FaDribbble, format: (d) => `Dribbble: ${d}` },
    { name: "Slack", icon: FaSlack, format: (d) => `Slack: ${d}` },
    { name: "Keybase", icon: FaKeybase, format: (d) => `Keybase: ${d}` },
    { name: "Mastodon", icon: FaMastodon, format: (d) => `Mastodon: ${d}` },
    { name: "Twitch", icon: FaTwitch, format: (d) => `Twitch: ${d}` },
    { name: "Google", icon: FaGoogle, format: (d) => `Google: ${d}` },
    { name: "Gmail", icon: SiGmail, format: (d) => `Gmail: ${d}` },
    {
      name: "Google Meet",
      icon: SiGooglemeet,
      format: (d) => `Google Meet: ${d}`,
    },
    {
      name: "Google Hangouts",
      icon: ImHangouts,
      format: (d) => `Google Hangouts: ${d}`,
    },
    { name: "DevianArt", icon: FaDeviantart, format: (d) => `DevianArt: ${d}` },
    {
      name: "Yahoo Messenger",
      icon: FaYahoo,
      format: (d) => `Yahoo Messenger: ${d}`,
    },
    { name: "Outlook", icon: AiOutlineMail, format: (d) => `Outlook: ${d}` },
    { name: "iMessage", icon: FaApple, format: (d) => `iMessage: ${d}` },
    { name: "Microsoft", icon: FaMicrosoft, format: (d) => `Microsoft: ${d}` },
    {
      name: "Microsoft Teams",
      icon: BsMicrosoftTeams,
      format: (d) => `Microsoft Teams: ${d}`,
    },
    { name: "Signal", icon: FaSignal, format: (d) => `Signal: ${d}` },
    {
      name: "Signal Messenger",
      icon: FaSignalMessenger,
      format: (d) => `Signal Messenger: ${d}`,
    },
    { name: "Line", icon: FaLine, format: (d) => `Line: ${d}` },
    { name: "Zoom", icon: SiZoom, format: (d) => `Zoom: ${d}` },
    { name: "Medium (icon 2)", icon: SiMedium, format: (d) => `Medium: ${d}` },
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

    if (
      (name === "firstName" || name === "lastName") &&
      value.length > maxChars[name]
    ) {
      error = `Maximum ${maxChars[name]} characters allowed.`;
      isValid = false;
    }

    if (name === "phoneNumber") {
      const digits = value.replace(/\D/g, "");
      if (digits.length > 0 && !(digits.length === 9 || digits.length === 11)) {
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

    setErrors((p) => ({ ...p, [name]: error }));
    setAsteriskColor((p) => ({ ...p, [name]: isValid ? "green" : "red" }));
    return isValid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === "phoneNumber") {
      const digits = value.replace(/\D/g, "");
      if (digits.length === 9)
        newValue = digits.replace(/^(\d{2})(\d{7})$/, "$1 $2");
      else if (digits.length === 11)
        newValue = digits.replace(/^(\d{4})(\d{3})(\d{4})$/, "$1 $2 $3");
      else if (digits.length > 11) newValue = digits.substring(0, 11);
      else newValue = digits;
    }

    if (maxChars[name] && newValue.length > maxChars[name]) {
      alert(
        `You've reached the maximum limit of ${maxChars[name]} characters.`
      );
      newValue = newValue.substring(0, maxChars[name]);
    }

    setFormData((p) => ({ ...p, [name]: newValue }));
    validateField(name, newValue);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let ok = true;
    ["firstName", "lastName", "email", "phoneNumber"].forEach((n) => {
      if (!validateField(n, formData[n])) ok = false;
    });
    if (ok) setShowSuccessModal(true);
  };

  const exportAsImage = () => {
    const PADDING = 35;
    html2canvas(formRef.current).then((canvas) => {
      const padded = document.createElement("canvas");
      padded.width = canvas.width + PADDING * 2;
      padded.height = canvas.height + PADDING * 2;
      const ctx = padded.getContext("2d");
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, padded.width, padded.height);
      ctx.drawImage(canvas, PADDING, PADDING);
      const link = document.createElement("a");
      link.download = "form_submission.png";
      link.href = padded.toDataURL("image/png");
      link.click();
    });
  };

  const exportAsPDFIMG = () => {
    html2canvas(formRef.current).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let position = 0;
      let heightLeft = imgHeight;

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

  const exportAsPDF = () => {
    const doc = new jsPDF("p", "mm", "a4");
    const left = 20;
    let y = 20;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("Form Submission Details", left, y);
    y += 10;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    const lines = [
      `Full Name: ${formData.firstName} ${formData.lastName}`,
      `Email Address: ${formData.email}`,
      `Phone Number: ${formData.phoneNumber}`,
      `Best Time to Contact: ${comboValue?.display || "Not specified"}`,
      `Preferred Method of Contact: ${
        formData.preferredContactMethod || "Not specified"
      }`,
      "",
      "Additional Information:",
    ];

    lines.forEach((l) => {
      doc.text(l, left, y);
      y += 7;
    });

    const wrapped = doc.splitTextToSize(formData.additionalInfo || "None", 170);
    wrapped.forEach((l) => {
      doc.text(l, left, y);
      y += 7;
      if (y > 280) {
        doc.addPage();
        y = 20;
      }
    });

    doc.save("form_submission.pdf");
  };

  const exportAsEmail = () => {
    const emailBody = `
Form Submission Details:

Full Name: ${formData.firstName} ${formData.lastName}
Email Address: ${formData.email}
Phone Number: ${formData.phoneNumber}

Best Time to Contact: ${comboValue?.display || "Not specified"}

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
    const onDoc = (e) => {
      if (
        contactInputRef.current &&
        !contactInputRef.current.contains(e.target)
      )
        setShowContactDropdown(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const { wrapperClass: contactWrap, labelClass: contactLabel } = useFloating(
    formData.preferredContactMethod,
    false
  );
  const { wrapperClass: addWrap, labelClass: addLabel } = useFloating(
    formData.additionalInfo,
    isAdditionalInfoFocused
  );

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} ref={formRef} className="form">
        <div className="form-group">
          <div className="form-field">
            <input
              className={`form-input ${errors.firstName ? "error" : ""}`}
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              onFocus={() =>
                setShowCharCount((p) => ({ ...p, firstName: true }))
              }
              onBlur={() =>
                setShowCharCount((p) => ({ ...p, firstName: false }))
              }
              maxLength={maxChars.firstName}
              placeholder=" "
              required
            />

            <label className="form-label">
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
              <div className="error-text">{errors.firstName}</div>
            )}
          </div>
        </div>

        <div className="form-group">
          <div className="form-field">
            <input
              className={`form-input ${errors.lastName ? "error" : ""}`}
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              onFocus={() =>
                setShowCharCount((p) => ({ ...p, lastName: true }))
              }
              onBlur={() =>
                setShowCharCount((p) => ({ ...p, lastName: false }))
              }
              maxLength={maxChars.lastName}
              placeholder=" "
              required
            />

            <label className="form-label">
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
              <div className="error-text">{errors.lastName}</div>
            )}
          </div>
        </div>

        <div className="form-group">
          <div className="form-field">
            <input
              className={`form-input ${errors.email ? "error" : ""}`}
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder=" "
              required
            />

            <label className="form-label">
              Email Address{" "}
              <span className="asterisk" style={{ color: asteriskColor.email }}>
                *
              </span>
            </label>

            {errors.email && <div className="error-text">{errors.email}</div>}
          </div>
        </div>

        <div className="form-group">
          <div className="form-field">
            <input
              className={`form-input ${errors.phoneNumber ? "error" : ""}`}
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder=" "
              required
            />

            <label className="form-label">
              Phone Number{" "}
              <span
                className="asterisk"
                style={{ color: asteriskColor.phoneNumber }}
              >
                *
              </span>
            </label>

            {errors.phoneNumber && (
              <div className="error-text">{errors.phoneNumber}</div>
            )}
          </div>
        </div>

        <div className="form-group">
          <DateTimeField value={comboValue} onChange={setComboValue} />
        </div>

        <div className={contactWrap} ref={contactInputRef}>
          <div className="form-field">
            {USE_CUSTOM_CONTACT ? (
              <>
                <input
                  className="form-input"
                  type="text"
                  name="preferredContactMethod"
                  value={contactSearchTerm}
                  onFocus={() => setShowContactDropdown(true)}
                  onChange={(e) => setContactSearchTerm(e.target.value)}
                  placeholder=" "
                />

                <label className={contactLabel}>
                  What's your preferred method of contact?
                </label>

                {formData.preferredContactMethod && (
                  <h4 className="contact-display">
                    <span className="icon">
                      {contactMethods.find((m) =>
                        formData.preferredContactMethod.startsWith(m.name + ":")
                      )?.icon &&
                        React.createElement(
                          contactMethods.find((m) =>
                            formData.preferredContactMethod.startsWith(
                              m.name + ":"
                            )
                          ).icon,
                          { className: "display-icon" }
                        )}
                    </span>

                    <span className="text">
                      {formData.preferredContactMethod}
                    </span>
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
              </>
            ) : (
              <>
                <select
                  className="form-input"
                  name="preferredContactMethod"
                  value={formData.preferredContactMethod}
                  onChange={(e) =>
                    setFormData((p) => ({
                      ...p,
                      preferredContactMethod: e.target.value,
                    }))
                  }
                >
                  <option value="" disabled>
                    Select a method
                  </option>

                  {contactMethods.map((m) => (
                    <option key={m.name} value={`${m.name}: `}>
                      {m.name}
                    </option>
                  ))}
                </select>

                <label className={contactLabel}>
                  What's your preferred method of contact?
                </label>
              </>
            )}
          </div>
        </div>

        <div
          className={
            useFloating(formData.additionalInfo, isAdditionalInfoFocused)
              .wrapperClass
          }
        >
          <div className="form-field">
            <textarea
              className="form-textarea"
              name="additionalInfo"
              value={formData.additionalInfo}
              onChange={handleChange}
              onFocus={() => {
                setShowCharCount((p) => ({ ...p, additionalInfo: true }));
                setIsAdditionalInfoFocused(true);
              }}
              onBlur={() => {
                setShowCharCount((p) => ({ ...p, additionalInfo: false }));
                setIsAdditionalInfoFocused(false);
              }}
              placeholder=" "
              maxLength={maxChars.additionalInfo}
              required
            />

            <label className="textarea-label">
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

        <button type="submit" className="btn-primary">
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
        <div
          className="modal-overlay"
          onClick={() => setShowPrivacyModal(false)}
        >
          <div
            className="modal-content privacy-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setShowPrivacyModal(false)}
            >
              <IoClose className="close-icon" />
            </button>

            <h2 className="modal-title">Privacy Policy</h2>

            <p className="privacy-text">
              This Privacy Policy describes how we collect, use, and disclose
              your personal information when you use our services. By using our
              services, you consent to the collection, use, and disclosure of
              your personal information as described in this Privacy Policy.
            </p>
          </div>
        </div>
      )}

      {showSuccessModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowSuccessModal(false)}
        >
          <div
            className="modal-content success-modal"
            onClick={(e) => e.stopPropagation()}
          >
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

              <button className="export-button" onClick={exportAsPDFIMG}>
                Export as PDF/JPEG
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
        <div
          className="modal-overlay"
          onClick={() => setShowContactModal(false)}
        >
          <div
            className="modal-content contact-modal"
            onClick={(e) => e.stopPropagation()}
          >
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
                placeholder=" "
                required
              />

              <label className="contact-label">Details</label>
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
                  setContactSearchTerm("");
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
