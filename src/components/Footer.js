import React, { useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  const [btnHover, setBtnHover] = useState(false);

  const socialIcons = [
    { icon: <FaTwitter size={22} />, link: "https://x.com/niyamveda" },
    { icon: <FaFacebookF size={22} />, link: "https://www.facebook.com/Niyamveda" },
    { icon: <FaInstagram size={22} />, link: "https://www.instagram.com/niyamveda/#" },
    { icon: <FaYoutube size={22} />, link: "https://www.youtube.com/@niyamveda" },
    { icon: <FaLinkedinIn size={22} />, link: "https://www.linkedin.com/in/niyamveda-195b03347/" },
  ];

  return (
    <footer
      style={{
        background: "linear-gradient(180deg, #ffffff 0%, #fafafa 100%)",
        fontFamily: "'Poppins', sans-serif",
        paddingTop: "40px",
        paddingBottom: "20px",
        borderTop: "1px solid #ddd",
      }}
    >
      <Container>
        <Row className="gy-4 align-items-start text-center text-md-start">
          {/* Company Info */}
          <Col xs={12} md={4}>
            <h4 style={{ fontSize: "24px", color: "#333", marginBottom: "8px", fontWeight: "bold" }}>
              NIYAMVEDA
            </h4>
            <p style={{ fontSize: "18px", color: "#444", marginBottom: "8px", fontWeight: "bold" }}>
              By Jais Business Support Services Pvt Ltd.
            </p>
            <p style={{ fontSize: "17px", color: "#444", marginBottom: "4px" }}>
              <strong>Head Office:</strong> #3, 1st Floor, Sukrut Apartment, 30, Nandigram Colony, Opp. Gajanan Maharaj Mandir, Chh. Sambhajinagar (Aurangabad) – 431001
            </p>
            <p style={{ fontSize: "17px", color: "#444", marginBottom: "4px" }}>
              <strong>Phone:</strong> +91 240 2951-237 | 8275-237-237
            </p>
            <p style={{ fontSize: "17px", color: "#444", marginBottom: "4px" }}>
              <strong>Whatsapp:</strong> +91 82752 37237
            </p>
            <p style={{ fontSize: "17px", color: "#444", marginBottom: "4px" }}>
              <strong>Email:</strong> info@niyamveda.com
            </p>
          </Col>

          {/* Branch Offices */}
          <Col xs={12} md={3}>
            <h6 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "12px", color: "#333" }}>
              Branch Offices
            </h6>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: "17px", color: "#444" }}>
              <li>Niyamveda, Nashik</li>
              <li>Niyamveda, Pune</li>
              <li>Niyamveda, Mumbai</li>
              <li>Niyamveda, Delhi</li>
            </ul>
          </Col>

          {/* Follow Us */}
          <Col xs={12} md={3}>
            <h6 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "12px", color: "#333" }}>
              Follow Us
            </h6>
            <p style={{ fontSize: "17px", color: "#444", marginBottom: "8px" }}>
              A Leading company in Payroll Management System
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              {socialIcons.map((item, idx) => (
                <SocialIcon key={idx} link={item.link} icon={item.icon} />
              ))}
            </div>
          </Col>

          {/* Connect Section */}
          <Col xs={12} md={2} className="text-center">
            <div style={{ marginBottom: "12px" }}>
              <img
                src="https://niyamveda.com/assets/img/435b8247-49f1-44d5-b1c1-47428f3d2269.jpg"
                alt="contact illustration"
                style={{
                  width: "200px",
                  maxWidth: "100%",
                  borderRadius: "14px",
                  boxShadow: "0 5px 14px rgba(0,0,0,0.15)",
                  transition: "transform 0.3s ease",
                }}
              />
            </div>
            <Button
              style={{
                background: btnHover ? "#e68a3f" : "#f7a35c",
                border: "none",
                padding: "12px 28px",
                fontSize: "18px",
                borderRadius: "30px",
                color: "#fff",
                boxShadow: btnHover
                  ? "0 8px 18px rgba(247, 163, 92, 0.6)"
                  : "0 5px 14px rgba(247,163,92,0.5)",
                transition: "all 0.3s ease",
                display: "inline-block",
                marginTop: "10px",
              }}
              onMouseEnter={() => setBtnHover(true)}
              onMouseLeave={() => setBtnHover(false)}
              onClick={() => (window.location.href = "/contact")}
            >
              Connect with us
            </Button>
          </Col>
        </Row>

        <hr style={{ marginTop: "24px" }} />
        <p style={{ textAlign: "center", marginBottom: "0", fontSize: "18px" }}>
          All Rights Reserved <strong>*Jais Venture*</strong>, Developed By <strong>*Incognito Solutions*</strong>
        </p>
      </Container>
    </footer>
  );
};

// Social Icon component with hover effect
const SocialIcon = ({ link, icon }) => {
  const [hover, setHover] = useState(false);

  const style = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "46px",
    height: "46px",
    borderRadius: "50%",
    backgroundColor: hover ? "#e68a3f" : "black",
    color: "#fff",
    transition: "all 0.3s ease",
    textDecoration: "none",
    transform: hover ? "translateY(-2px)" : "translateY(0)",
    boxShadow: hover
      ? "0 8px 18px rgba(247, 163, 92, 0.6)"
      : "0 5px 14px rgba(247,163,92,0.5)",
  };

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      style={style}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {icon}
    </a>
  );
};

export default Footer;
