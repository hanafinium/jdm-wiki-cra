import React from "react";

const Footer = () => {
  return (
    <footer className="footer" style={{
      backgroundColor: "var(--color-surface)",
      borderTop: "1px solid var(--color-border)",
      padding: "2rem 0",
      marginTop: "4rem",
      textAlign: "center",
      color: "var(--color-text-secondary)",
      fontSize: "0.9rem"
    }}>
      <div className="container">
        <p style={{ margin: "0 0 0.5rem 0" }}>&copy; {new Date().getFullYear()} JDM Wiki. All rights reserved.</p>
        <p style={{ fontSize: "0.8rem", opacity: 0.7, maxWidth: "600px", margin: "0 auto" }}>
          All product names, logos, and brands are property of their respective owners.
          All company, product and service names used in this website are for identification purposes only.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
