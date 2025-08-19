import React from "react";
import "../styles/Page.scss";
import Navbar from "./Navbar.jsx";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Form from "./Form.jsx";

const Page = () => {
  return (
    <div className="page-container">
      <Navbar />
      <Header />
      <Form />
      <Footer />
    </div>
  );
};

export default Page;
