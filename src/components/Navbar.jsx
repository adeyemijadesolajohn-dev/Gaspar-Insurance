import React, { useState, useCallback } from "react";
import "../styles/Navbar.scss";
import "@fontsource/poppins";
import { FaUmbrella } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import { IoSearch, IoClose, IoMenu } from "react-icons/io5";

const Navbar = () => {
  // State for toggling the search form's active class
  const [isSearchFormActive, setIsSearchFormActive] = useState(false);
  // State for toggling the mobile menu's active class
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNavbarMobileMenuOpen, setIsNavbarMobileMenuOpen] = useState(false);

  // Function to toggle the search form's state
  const toggleSearchForm = useCallback(() => {
    setIsSearchFormActive((prevState) => !prevState);
    // If the mobile menu is open, close it when the search form is opened
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  }, [isMobileMenuOpen]);

  // Function to toggle the mobile menu's state
  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prevState) => !prevState);
    // If the search form is open, close it when the mobile menu is opened
    if (isSearchFormActive) {
      setIsSearchFormActive(false);
    }
  }, [isSearchFormActive]);

  const toggleNavbarMobileMenu = useCallback(() => {
    setIsNavbarMobileMenuOpen((prevState) => !prevState);
  }, []);

  return (
    <div className="navbar-container">
      <div className="navbar-logo">
        <FaUmbrella className="navbar-logo-icon" />
        <p className="navbar-logo-text">Gaspar</p>
      </div>

      <div className={`navbar ${isNavbarMobileMenuOpen ? "activeLonger" : ""}`}>
        <div className={`navbar-left ${isMobileMenuOpen ? "active" : ""}`}>
          <div className="navbar-item">
            <p className="navbar-link">Solutions</p>
            <div className="navbar-dropdown">
              <IoIosArrowDown className="navbar-chevron-icon" />
            </div>
          </div>

          <div className="navbar-item">
            <p className="navbar-link">Resources</p>
          </div>

          <div className="navbar-item">
            <p className="navbar-link">Company</p>
            <div className="navbar-dropdown">
              <IoIosArrowDown className="navbar-chevron-icon" />
            </div>
          </div>

          <div className="navbar-item">
            <p className="navbar-link">Contact Us</p>
          </div>
        </div>

        <div className="navbar-right">
          <div className="navbar-links">
            <div className="navbar-link">Find an Agent</div>

            <button type="button" className="navbar-button">
              Get a Quote
            </button>
          </div>

          <div className="navbar-search-container">
            <form
              className={`search-form ${
                isSearchFormActive ? "active-search" : ""
              }`}
            >
              {isSearchFormActive && (
                <div
                  className="search-left-icon"
                  role="button"
                  aria-label="Submit search"
                >
                  <IoSearch
                    className="submit-icon"
                    style={{ display: "block" }}
                  />
                </div>
              )}

              <input
                type="text"
                placeholder="Search..."
                className="search-input"
              />

              <div
                className="search-button"
                onClick={toggleSearchForm}
                role="button"
                aria-label={
                  isSearchFormActive ? "Close search bar" : "Open search bar"
                }
              >
                {isSearchFormActive ? (
                  <IoClose
                    className="search-close"
                    style={{ display: "block" }}
                  />
                ) : (
                  <IoSearch
                    className="search-icon"
                    style={{
                      display: "block",
                    }}
                  />
                )}
              </div>
            </form>
          </div>
        </div>

        <div
          className="menu-icon"
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMobileMenuOpen ? (
            <IoClose className="menu-close" />
          ) : (
            <IoMenu className="menu-open" />
          )}
        </div>
      </div>

      <div
        className="menu-icon-mobile"
        onClick={toggleNavbarMobileMenu}
        aria-label={isNavbarMobileMenuOpen ? "Close menu" : "Open menu"}
      >
        {isNavbarMobileMenuOpen ? (
          <IoClose className="menu-close" />
        ) : (
          <IoMenu className="menu-open" />
        )}
      </div>
    </div>
  );
};

export default Navbar;
